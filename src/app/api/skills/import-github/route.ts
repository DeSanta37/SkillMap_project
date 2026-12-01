import { NextRequest, NextResponse } from "next/server";
import { getBaseProfessionGraph, getOrCreateUser, updateUser } from "@/lib/store";
import { buildGapAnalysis } from "@/lib/gap-analysis";


export async function POST(req: NextRequest) {
  try {
    const { githubUsername } = await req.json();
    if (!githubUsername || typeof githubUsername !== "string") {
      return NextResponse.json({ error: "Укажите никнейм GitHub" }, { status: 400 });
    }

    const cleanUsername = githubUsername.trim();
    if (!cleanUsername) {
      return NextResponse.json({ error: "Укажите никнейм GitHub" }, { status: 400 });
    }

    const ghRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?per_page=50&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "SkillMap-Student-App",
        },
        next: { revalidate: 60 },
      }
    );

    if (!ghRes.ok) {
      return NextResponse.json(
        { error: "Профиль GitHub не найден или временно недоступен" },
        { status: 404 }
      );
    }

    const repos: Array<{ language: string | null; topics?: string[] }> = await ghRes.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      return NextResponse.json(
        { error: "У пользователя нет публичных репозиториев" },
        { status: 404 }
      );
    }
    const detectedTokens = new Set<string>(["git"]);

    for (const repo of repos) {
      if (repo.language) {
        detectedTokens.add(repo.language.toLowerCase());
      }
      if (Array.isArray(repo.topics)) {
        repo.topics.forEach((t) => detectedTokens.add(t.toLowerCase()));
      }
    }

    const userId = req.cookies.get("skillmap_uid")?.value || "demo-student";
    const user = getOrCreateUser(userId);
    const baseGraph = getBaseProfessionGraph(user, user.targetProfession);

    const matchedIds = new Set(user.completedSkillIds);
    const newlyMatchedTitles: string[] = [];

    for (const node of baseGraph.nodes) {
      const isMatch = node.keywords.some((kw) => detectedTokens.has(kw.toLowerCase()));
      if (isMatch && !matchedIds.has(node.id)) {
        matchedIds.add(node.id);
        newlyMatchedTitles.push(node.title);
      }
    }

    const updated = updateUser(user.id, {
      githubUsername: cleanUsername,
      completedSkillIds: Array.from(matchedIds),
    });

    const { adaptedGraph, analysis } = buildGapAnalysis(
      baseGraph,
      updated.completedSkillIds,
      updated.currentLevel,
      updated.preferences
    );

    return NextResponse.json({
      detectedLanguages: Array.from(detectedTokens),
      newlyMatchedTitles,
      user: updated,
      graph: adaptedGraph,
      analysis,
    });
  } catch {
    return NextResponse.json({ error: "Ошибка при обращении к GitHub API" }, { status: 500 });
  }
}

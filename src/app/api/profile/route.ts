import { NextRequest, NextResponse } from "next/server";
import {


  getBaseProfessionGraph,
  getOrCreateUser,
  updateUser,
} from "@/lib/store";
import { buildGapAnalysis } from "@/lib/gap-analysis";

export async function GET(req: NextRequest) {
  const userId = req.cookies.get("skillmap_uid")?.value || "demo-student";
  const user = getOrCreateUser(userId);
  const baseGraph = getBaseProfessionGraph(user, user.targetProfession);
  const { adaptedGraph, analysis } = buildGapAnalysis(
    baseGraph,
    user.completedSkillIds,
    user.currentLevel,
    user.preferences
  );

  return NextResponse.json({
    user,
    graph: adaptedGraph,
    analysis,
  });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = req.cookies.get("skillmap_uid")?.value || "demo-student";
    const user = getOrCreateUser(userId);

    const nextProfessionId = body.targetProfession ?? user.targetProfession;
    const nextLevel = body.currentLevel ?? user.currentLevel;
    const nextPreferences = body.preferences ?? user.preferences;
    const nextName = body.name ?? user.name;
    const nextCompleted = body.resetProgress ? [] : user.completedSkillIds;

    const updated = updateUser(user.id, {
      name: nextName,
      targetProfession: nextProfessionId,
      currentLevel: nextLevel,
      preferences: nextPreferences,
      completedSkillIds: nextCompleted,
    });

    const baseGraph = getBaseProfessionGraph(updated, updated.targetProfession);
    const { adaptedGraph, analysis } = buildGapAnalysis(
      baseGraph,
      updated.completedSkillIds,
      updated.currentLevel,
      updated.preferences
    );

    return NextResponse.json({ user: updated, graph: adaptedGraph, analysis });
  } catch {
    return NextResponse.json({ error: "Ошибка обновления профиля" }, { status: 400 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getBaseProfessionGraph, getOrCreateUser, updateUser } from "@/lib/store";
import { buildGapAnalysis } from "@/lib/gap-analysis";


export async function POST(req: NextRequest) {
  try {
    const { skillId } = await req.json();
    if (!skillId || typeof skillId !== "string") {
      return NextResponse.json({ error: "Укажите skillId" }, { status: 400 });
    }
    const userId = req.cookies.get("skillmap_uid")?.value || "demo-student";
    const user = getOrCreateUser(userId);

    const exists = user.completedSkillIds.includes(skillId);
    const nextCompleted = exists
      ? user.completedSkillIds.filter((id) => id !== skillId)
      : [...user.completedSkillIds, skillId];

    const updated = updateUser(user.id, { completedSkillIds: nextCompleted });
    const baseGraph = getBaseProfessionGraph(updated, updated.targetProfession);
    const { adaptedGraph, analysis } = buildGapAnalysis(
      baseGraph,
      updated.completedSkillIds,
      updated.currentLevel,
      updated.preferences
    );

    return NextResponse.json({ user: updated, graph: adaptedGraph, analysis });
  } catch {
    return NextResponse.json({ error: "Не удалось обновить статус навыка" }, { status: 400 });
  }
}

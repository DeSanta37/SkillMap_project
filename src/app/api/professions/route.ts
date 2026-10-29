import { NextResponse } from "next/server";
import { PROFESSIONS_DATA } from "@/lib/professions-data";

export async function GET() {
  const list = PROFESSIONS_DATA.map(
    ({ id, title, category, description, clarifyingQuestions, nodes }) => ({
      id,
      title,
      category,
      description,
      clarifyingQuestions: clarifyingQuestions || [],
      skillsCount: nodes.length,
    })
  );
  return NextResponse.json({ professions: list });
}

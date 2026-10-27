import { PROFESSIONS_DATA } from "@/lib/professions-data";
import { ProfessionGraph, StudyDepthLevel } from "@/types/skillmap";

export interface DemoUser {
  id: string;
  name: string;
  targetProfession: string;
  currentLevel: StudyDepthLevel;
  preferences: Record<string, string>;
  githubUsername?: string;
  shareSlug: string;
  completedSkillIds: string[];
  customGraphs: Record<string, ProfessionGraph>;
}

const globalStore = globalThis as unknown as {
  demoUsers: Map<string, DemoUser> | undefined;
};

const usersMap =
  globalStore.demoUsers ??
  new Map<string, DemoUser>([
    [
      "demo-student",
      {
        id: "demo-student",
        name: "Студент",
        targetProfession: "ux-ui",
        currentLevel: "beginner",
        preferences: {},
        githubUsername: "",
        shareSlug: "student-track",
        completedSkillIds: [],
        customGraphs: {},
      },
    ],
  ]);

if (!globalStore.demoUsers) {
  globalStore.demoUsers = usersMap;
}

export function getOrCreateUser(userId?: string): DemoUser {
  if (userId && usersMap.has(userId)) {
    return usersMap.get(userId)!;
  }
  return usersMap.get("demo-student")!;
}

export function getUserByShareSlug(slug: string): DemoUser | undefined {
  for (const user of Array.from(usersMap.values())) {
    if (user.shareSlug === slug) return user;
  }
  return usersMap.get("demo-student");
}

export function updateUser(userId: string, patch: Partial<DemoUser>): DemoUser {
  const user = getOrCreateUser(userId);
  const updated = { ...user, ...patch };
  usersMap.set(user.id, updated);
  return updated;
}

export function getBaseProfessionGraph(user: DemoUser, professionId: string): ProfessionGraph {
  if (user.customGraphs[professionId]) {
    return user.customGraphs[professionId];
  }
  return PROFESSIONS_DATA.find((p) => p.id === professionId) ?? PROFESSIONS_DATA[0];
}


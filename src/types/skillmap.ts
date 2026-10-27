export type SkillDifficulty = "beginner" | "intermediate" | "advanced";
export type StudyDepthLevel = "beginner" | "intermediate" | "advanced";
export type SkillStatus = "completed" | "recommended" | "gap";

export type ResourceType =
  | "documentation"
  | "article"
  | "video"
  | "course"
  | "practice";

export interface SkillResource {
  title: string;
  provider: string;
  url: string;
  type: ResourceType;
}

export interface ClarifyingQuestion {
  id: string;
  question: string;
  hint: string;
  allowCustomAnswer?: boolean;
  customPlaceholder?: string;
  options: {
    id: string;
    label: string;
    description: string;
  }[];
}

export interface SkillNodeData {
  id: string;
  title: string;
  summary: string;
  detailedDescription: string;
  topics: string[];
  difficulty: SkillDifficulty;
  stage: number;
  estimatedHours: number;
  category: string;
  resources: SkillResource[];
  keywords: string[];
}

export interface SkillEdgeData {
  id: string;
  source: string;
  target: string;
}

export interface ProfessionGraph {
  id: string;
  title: string;
  category: string;
  description: string;
  clarifyingQuestions?: ClarifyingQuestion[];
  nodes: SkillNodeData[];
  edges: SkillEdgeData[];
}

export interface RoadmapWeek {
  weekNumber: number;
  title: string;
  skills: {
    id: string;
    title: string;
    hours: number;
    difficulty: SkillDifficulty;
    topics: string[];
    resources: SkillResource[];
  }[];
  totalHours: number;
  milestoneProject: string;
}

export interface GapAnalysisReport {
  professionId: string;
  professionTitle: string;
  studyDepth: StudyDepthLevel;
  studyDepthLabel: string;
  specializationSummary?: string;
  readinessPercent: number;
  completedCount: number;
  totalCount: number;
  totalRemainingHours: number;
  estimatedWeeks: number;
  completedSkills: SkillNodeData[];
  recommendedNext: SkillNodeData[];
  missingSkills: SkillNodeData[];
  weeklyPlan: RoadmapWeek[];
}

import {
  GapAnalysisReport,
  ProfessionGraph,
  RoadmapWeek,
  SkillNodeData,
  StudyDepthLevel,
} from "@/types/skillmap";

export const STUDY_DEPTH_META: Record<
  StudyDepthLevel,
  {
    label: string;
    shortTitle: string;
    description: string;
    hoursMultiplier: number;
  }
> = {
  beginner: {
    label: "Полная программа с нуля",
    shortTitle: "Начальный",
    description:
      "Максимально подробный маршрут: включает знакомство с инструментами с нуля (например, интерфейс Figma или основы Git), базовую теорию, основной стек и продакшн-практику.",
    hoursMultiplier: 1.15,
  },
  intermediate: {
    label: "Основной и продвинутый стек",
    shortTitle: "Базовый",
    description:
      "Пропускаем самые вводные основы для новичков и фокусируемся на ключевых инструментах, фреймворках, исследованиях и архитектуре.",
    hoursMultiplier: 1.0,
  },
  advanced: {
    label: "Углубленная специализация",
    shortTitle: "Продвинутый",
    description:
      "Концентрированный трек по сложным темам: дизайн-системы, оптимизация производительности, тестирование и продакшн.",
    hoursMultiplier: 0.9,
  },
};

export function getAdaptedProfessionGraph(
  baseGraph: ProfessionGraph,
  studyDepth: StudyDepthLevel,
  preferences: Record<string, string> = {}
): { graph: ProfessionGraph; specializationSummary?: string } {
  const meta = STUDY_DEPTH_META[studyDepth];

  let filteredNodes = baseGraph.nodes;

  if (studyDepth === "intermediate") {
    const coreNodes = baseGraph.nodes.filter((n) => n.stage >= 2);
    filteredNodes = coreNodes.length >= 3 ? coreNodes : baseGraph.nodes;
  } else if (studyDepth === "advanced") {
    const maxStage = Math.max(...baseGraph.nodes.map((n) => n.stage));
    const advNodes = baseGraph.nodes.filter(
      (n) => n.difficulty === "advanced" || n.stage >= maxStage - 1
    );
    filteredNodes = advNodes.length >= 2 ? advNodes : baseGraph.nodes.slice(-3);
  }

  const uniqueStages = Array.from(new Set(filteredNodes.map((n) => n.stage))).sort((a, b) => a - b);
  const stageMap = new Map<number, number>();
  uniqueStages.forEach((oldSt, idx) => stageMap.set(oldSt, idx + 1));

  const chosenLabels: string[] = [];
  if (baseGraph.clarifyingQuestions) {
    for (const q of baseGraph.clarifyingQuestions) {
      const val = preferences[q.id];
      if (val) {
        const opt = q.options.find((o) => o.id === val);
        chosenLabels.push(opt ? opt.label : val);
      }
    }
  } else {
    for (const val of Object.values(preferences)) {
      if (val && !val.startsWith("opt_")) {
        chosenLabels.push(val);
      }
    }
  }

  const adaptedNodes: SkillNodeData[] = filteredNodes.map((node) => {
    let customTitle = node.title;
    let customTopics = [...node.topics];

    if (baseGraph.id === "gamedev" && preferences.engine) {
      if (node.id === "gd-lang") {
        if (preferences.engine === "unity") customTitle = "Язык C# и ООП для Unity";
        else if (preferences.engine === "unreal") customTitle = "Язык C++ и Blueprints для Unreal Engine";
        else if (preferences.engine === "godot") customTitle = "Язык GDScript и C# для Godot";
        else if (preferences.engine === "web_games") customTitle = "TypeScript и архитектура веб-игр";
      }
      if (node.id === "gd-engine") {
        if (preferences.engine === "unity") customTitle = "Архитектура движка Unity (Сцены и Prefabs)";
        else if (preferences.engine === "unreal") customTitle = "Архитектура Unreal Engine 5 (Actors и уровни)";
        else if (preferences.engine === "godot") customTitle = "Дерево сцен и узлов (Nodes) в Godot Engine";
      }
    }

    if (baseGraph.id === "backend" && preferences.be_lang && node.id === "be-lang") {
      if (preferences.be_lang === "node") customTitle = "Node.js, TypeScript и асинхронность";
      else if (preferences.be_lang === "python") customTitle = "Python (FastAPI / Django) и асинхронность";
      else if (preferences.be_lang === "go") customTitle = "Язык Go (Golang) и конкурентность";
      else if (preferences.be_lang === "csharp") customTitle = "C# (.NET Core) и асинхронное программирование";
    }

    if (studyDepth === "intermediate") {
      customTopics = customTopics.slice(0, 3);
    } else if (studyDepth === "advanced") {
      customTopics = customTopics.slice(-2);
    }

    return {
      ...node,
      title: customTitle,
      stage: stageMap.get(node.stage) ?? 1,
      estimatedHours: Math.max(8, Math.round(node.estimatedHours * meta.hoursMultiplier)),
      topics: customTopics,
    };
  });

  const allowedIds = new Set(adaptedNodes.map((n) => n.id));
  const directEdges = baseGraph.edges.filter(
    (e) => allowedIds.has(e.source) && allowedIds.has(e.target)
  );

  const stageGroups = new Map<number, SkillNodeData[]>();
  for (const n of adaptedNodes) {
    const arr = stageGroups.get(n.stage) || [];
    arr.push(n);
    stageGroups.set(n.stage, arr);
  }

  const finalEdges = [...directEdges];
  const existingPairs = new Set(finalEdges.map((e) => `${e.source}->${e.target}`));

  for (const node of adaptedNodes) {
    if (node.stage > 1) {
      const hasIncoming = finalEdges.some((e) => e.target === node.id);
      if (!hasIncoming) {
        const prevStageNodes = stageGroups.get(node.stage - 1) || [];
        for (const prev of prevStageNodes) {
          const key = `${prev.id}->${node.id}`;
          if (!existingPairs.has(key)) {
            existingPairs.add(key);
            finalEdges.push({
              id: `auto-${prev.id}-${node.id}`,
              source: prev.id,
              target: node.id,
            });
          }
        }
      }
    }
  }

  return {
    graph: {
      ...baseGraph,
      nodes: adaptedNodes,
      edges: finalEdges,
    },
    specializationSummary: chosenLabels.length > 0 ? chosenLabels.slice(0, 2).join(" • ") : undefined,
  };
}

export function buildGapAnalysis(
  baseProfession: ProfessionGraph,
  completedSkillIds: string[],
  studyDepth: StudyDepthLevel = "beginner",
  preferences: Record<string, string> = {},
  weeklyHoursBudget = 12
): { adaptedGraph: ProfessionGraph; analysis: GapAnalysisReport } {
  const { graph: adaptedGraph, specializationSummary } = getAdaptedProfessionGraph(
    baseProfession,
    studyDepth,
    preferences
  );

  const completedSet = new Set(completedSkillIds);
  const completedSkills: SkillNodeData[] = [];
  const missingSkills: SkillNodeData[] = [];

  for (const node of adaptedGraph.nodes) {
    if (completedSet.has(node.id)) {
      completedSkills.push(node);
    } else {
      missingSkills.push(node);
    }
  }

  const recommendedNext = missingSkills.filter((node) => {
    const incomingEdges = adaptedGraph.edges.filter((e) => e.target === node.id);
    if (incomingEdges.length === 0) return true;
    return incomingEdges.every((e) => completedSet.has(e.source));
  });

  const sortedMissing = [...missingSkills].sort((a, b) => a.stage - b.stage);

  const weeklyPlan: RoadmapWeek[] = [];
  let currentWeek = 1;
  let currentWeekHours = 0;
  let currentWeekSkills: RoadmapWeek["skills"] = [];

  for (const skill of sortedMissing) {
    if (currentWeekHours > 0 && currentWeekHours + skill.estimatedHours > weeklyHoursBudget * 1.45) {
      weeklyPlan.push({
        weekNumber: currentWeek,
        title: `Неделя ${currentWeek}: освоение модуля «${currentWeekSkills[0].title}»`,
        skills: currentWeekSkills,
        totalHours: currentWeekHours,
        milestoneProject: `Практическое задание: реализация учебного проекта по теме «${currentWeekSkills
          .map((s) => s.title)
          .join(" + ")}»`,
      });
      currentWeek++;
      currentWeekHours = 0;
      currentWeekSkills = [];
    }

    currentWeekSkills.push({
      id: skill.id,
      title: skill.title,
      hours: skill.estimatedHours,
      difficulty: skill.difficulty,
      topics: skill.topics,
      resources: skill.resources,
    });
    currentWeekHours += skill.estimatedHours;
  }

  if (currentWeekSkills.length > 0) {
    weeklyPlan.push({
      weekNumber: currentWeek,
      title: `Неделя ${currentWeek}: итоговая практика и закрепление`,
      skills: currentWeekSkills,
      totalHours: currentWeekHours,
      milestoneProject: `Финальный проект для портфолио по направлению «${adaptedGraph.title}»`,
    });
  }

  const totalCount = adaptedGraph.nodes.length;
  const completedCount = completedSkills.length;
  const readinessPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const totalRemainingHours = missingSkills.reduce((acc, s) => acc + s.estimatedHours, 0);

  return {
    adaptedGraph,
    analysis: {
      professionId: adaptedGraph.id,
      professionTitle: adaptedGraph.title,
      studyDepth,
      studyDepthLabel: STUDY_DEPTH_META[studyDepth].label,
      specializationSummary,
      readinessPercent,
      completedCount,
      totalCount,
      totalRemainingHours,
      estimatedWeeks: Math.max(weeklyPlan.length, 1),
      completedSkills,
      recommendedNext,
      missingSkills: sortedMissing,
      weeklyPlan,
    },
  };
}

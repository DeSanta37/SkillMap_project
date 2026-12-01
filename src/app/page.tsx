"use client";

import React, { useEffect, useState } from "react";
import {

  Compass,
  Github,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Award,
  List,
  Network,
  Loader2,
  ExternalLink,
  SlidersHorizontal,
  Layers,
} from "lucide-react";
import SkillGraphCanvas from "@/components/SkillGraphCanvas";
import SkillDrawer from "@/components/SkillDrawer";
import OnboardingWizard from "@/components/OnboardingWizard";
import {
  ClarifyingQuestion,
  GapAnalysisReport,
  ProfessionGraph,
  SkillNodeData,
  StudyDepthLevel,
} from "@/types/skillmap";
import { STUDY_DEPTH_META } from "@/lib/gap-analysis";

interface ProfessionOption {
  id: string;
  title: string;
  category: string;
  description: string;
  clarifyingQuestions: ClarifyingQuestion[];
  skillsCount: number;
}

export default function SkillMapApp() {
  const [professions, setProfessions] = useState<ProfessionOption[]>([]);
  const [graph, setGraph] = useState<ProfessionGraph | null>(null);
  const [analysis, setAnalysis] = useState<GapAnalysisReport | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<SkillNodeData | null>(null);

  const [selectedProfId, setSelectedProfId] = useState("gamedev");
  const [selectedLevel, setSelectedLevel] = useState<StudyDepthLevel>("beginner");
  const [preferences, setPreferences] = useState<Record<string, string>>({});
  const [githubNick, setGithubNick] = useState("");

  const [showOnboarding, setShowOnboarding] = useState(true);
  const [activeTab, setActiveTab] = useState<"graph" | "roadmap" | "gap">("graph");
  const [loading, setLoading] = useState(true);
  const [ghLoading, setGhLoading] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const [pRes, uRes] = await Promise.all([
          fetch("/api/professions"),
          fetch("/api/profile"),
        ]);
        const pData = await pRes.json();
        const uData = await uRes.json();

        setProfessions(pData.professions || []);
        setGraph(uData.graph);
        setAnalysis(uData.analysis);
        setCompletedIds(uData.user?.completedSkillIds || []);
        setSelectedProfId(uData.user?.targetProfession || "gamedev");
        setSelectedLevel(uData.user?.currentLevel || "beginner");
        setPreferences(uData.user?.preferences || {});
        setGithubNick(uData.user?.githubUsername || "");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  async function handleWizardComplete(payload: {
    professionId: string;
    customRole?: string;
    level: StudyDepthLevel;
    preferences: Record<string, string>;
    githubUsername: string;
  }) {
    setStatusBanner(null);
    setPreferences(payload.preferences);

    if (payload.customRole) {
      const aiRes = await fetch("/api/ai/generate-map", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customRole: payload.customRole,
          level: payload.level,
          preferences: payload.preferences,
        }),
      });
      const aiData = await aiRes.json();
      if (aiData.graph) {
        setGraph(aiData.graph);
        setAnalysis(aiData.analysis);
        setSelectedProfId(aiData.graph.id);
        setSelectedLevel(payload.level);
        setCompletedIds(aiData.user.completedSkillIds || []);
      }
    } else {
      const profRes = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetProfession: payload.professionId,
          currentLevel: payload.level,
          preferences: payload.preferences,
        }),
      });
      const profData = await profRes.json();
      if (profData.graph) {
        setGraph(profData.graph);
        setAnalysis(profData.analysis);
        setSelectedProfId(payload.professionId);
        setSelectedLevel(payload.level);
        setCompletedIds(profData.user.completedSkillIds || []);
      }
    }

    if (payload.githubUsername) {
      setGithubNick(payload.githubUsername);
      const ghRes = await fetch("/api/skills/import-github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ githubUsername: payload.githubUsername }),
      });
      const ghData = await ghRes.json();
      if (ghRes.ok && ghData.analysis) {
        setGraph(ghData.graph);
        setAnalysis(ghData.analysis);
        setCompletedIds(ghData.user.completedSkillIds || []);
        const added = ghData.newlyMatchedTitles?.length || 0;
        if (added > 0) {
          setStatusBanner(
            `Профиль GitHub (@${payload.githubUsername}) проанализирован: подтверждено навыков — ${added}.`
          );
        }
      }
    }

    // Закрытие экрана опроса произойдет после завершения анимации "Всё готово!" внутри OnboardingWizard
  }

  async function handleChangeDepth(newLevel: StudyDepthLevel) {
    setSelectedLevel(newLevel);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetProfession: selectedProfId,
        currentLevel: newLevel,
        preferences,
      }),
    });
    const data = await res.json();
    if (data.graph) {
      setGraph(data.graph);
      setAnalysis(data.analysis);
      setCompletedIds(data.user.completedSkillIds);
    }
  }

  async function handleToggleSkill(skillId: string) {
    const res = await fetch("/api/skills/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skillId }),
    });
    const data = await res.json();
    if (data.analysis) {
      setAnalysis(data.analysis);
      setCompletedIds(data.user.completedSkillIds);
    }
  }

  async function handleGithubSync(e: React.FormEvent) {
    e.preventDefault();
    if (!githubNick.trim()) return;
    setGhLoading(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/skills/import-github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ githubUsername: githubNick }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusBanner(data.error || "Не удалось получить данные из GitHub");
      } else {
        setGraph(data.graph);
        setAnalysis(data.analysis);
        setCompletedIds(data.user.completedSkillIds);
        const added = data.newlyMatchedTitles?.length || 0;
        setStatusBanner(
          added > 0
            ? `Синхронизация с GitHub завершена: отмечено навыков — ${added} (${data.newlyMatchedTitles.join(", ")}).`
            : `Профиль @${githubNick} проверен: новых совпадений не найдено.`
        );
      }
    } finally {
      setGhLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-blue-600 font-semibold">
          <Loader2 className="w-6 h-6 animate-spin" />
          Загружаем SkillMap...
        </div>
      </div>
    );
  }

  if (showOnboarding) {
    return (
      <OnboardingWizard
        professions={professions}
        initialProfessionId={selectedProfId}
        initialLevel={selectedLevel}
        initialPreferences={preferences}
        initialGithub={githubNick}
        onComplete={handleWizardComplete}
        onFinishTransition={() => setShowOnboarding(false)}
      />
    );
  }

  if (!graph || !analysis) return null;

  const recommendedIds = analysis.recommendedNext.map((s) => s.id);
  const depthLevels: StudyDepthLevel[] = ["beginner", "intermediate", "advanced"];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">SkillMap </span>
              <span className="hidden md:inline-block ml-2.5 text-xs text-slate-500 font-medium">
                {graph.title}
                {analysis.specializationSummary ? ` • ${analysis.specializationSummary}` : ""}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => setShowOnboarding(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <span>Изменить цель</span>
            </button>

          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 flex-1">
        {statusBanner && (
          <div className="bg-blue-50 border border-blue-200 text-blue-900 px-4 py-3 rounded-xl text-sm flex items-center justify-between no-print animate-fade-in">
            <span>{statusBanner}</span>
            <button
              onClick={() => setStatusBanner(null)}
              className="text-xs font-semibold underline ml-4 shrink-0"
            >
              Закрыть
            </button>
          </div>
        )}

        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm no-print">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Глубина программы обучения</span>
              </div>
              <div className="inline-flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                {depthLevels.map((lvl) => {
                  const active = selectedLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleChangeDepth(lvl)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                        active
                          ? "bg-white text-blue-700 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {STUDY_DEPTH_META[lvl].shortTitle}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 max-w-xl">
                {STUDY_DEPTH_META[selectedLevel].description}
              </p>
            </div>

            <form onSubmit={handleGithubSync} className="w-full lg:w-auto">
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">
                Импорт навыков из GitHub
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1 lg:w-60">
                  <Github className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Ник на GitHub, например: gaearon"
                    value={githubNick}
                    onChange={(e) => setGithubNick(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={ghLoading}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-50 shrink-0 transition-colors"
                >
                  {ghLoading ? "Проверка..." : "Синхронизировать"}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Прогресс по программе</span>
              <Award className="w-4 h-4 text-blue-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">{analysis.readinessPercent}%</span>
              <span className="text-xs text-slate-500">
                ({analysis.completedCount} из {analysis.totalCount} модулей)
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${analysis.readinessPercent}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Выбранная траектория</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-base font-bold text-slate-900">{graph.title}</p>
            <p className="text-xs text-slate-500 mt-1 truncate">
              {analysis.specializationSummary || analysis.studyDepthLabel}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Осталось изучить</span>
              <AlertCircle className="w-4 h-4 text-amber-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">{analysis.missingSkills.length}</span>
              <span className="text-xs text-slate-500">компетенций</span>
            </div>
            <p className="text-xs text-blue-600 font-medium mt-1 truncate">
              Рекомендуемый шаг: {analysis.recommendedNext[0]?.title || "Все темы освоены"}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Ориентировочный срок</span>
              <Calendar className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">{analysis.estimatedWeeks}</span>
              <span className="text-xs text-slate-500">нед. (~{analysis.totalRemainingHours} ч.)</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Ориентир при темпе около 12 часов в неделю</p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
            <button
              onClick={() => setActiveTab("graph")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "graph" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Network className="w-4 h-4" />
              Карта компетенций ({graph.nodes.length})
            </button>
            <button
              onClick={() => setActiveTab("roadmap")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "roadmap" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calendar className="w-4 h-4" />
              План по неделям ({analysis.weeklyPlan.length} нед.)
            </button>
            <button
              onClick={() => setActiveTab("gap")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "gap" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <List className="w-4 h-4" />
              Анализ пробелов
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Освоено
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> Доступно сейчас
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Следующие этапы
            </span>
          </div>
        </div>

        {activeTab === "graph" && (
          <section className="space-y-3 animate-fade-in">
            <p className="text-sm text-slate-600">
              Наведите курсор на карточку, чтобы подсветить связи, или нажмите на модуль, чтобы открыть подробное описание, статьи и видеоуроки.
            </p>
            <SkillGraphCanvas
              graph={graph}
              completedIds={completedIds}
              recommendedIds={recommendedIds}
              onSelectSkill={(s) => setSelectedSkill(s)}
              onToggleSkill={handleToggleSkill}
            />
          </section>
        )}

        {activeTab === "roadmap" && (
          <section className="space-y-4 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">
                Пошаговый план изучения: {graph.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Расписание сформировано под выбранную глубину программы ({analysis.studyDepthLabel.toLowerCase()}).
              </p>

              {analysis.weeklyPlan.length === 0 ? (
                <div className="mt-6 p-6 rounded-xl bg-emerald-50 text-emerald-900 text-center font-medium">
                  Все модули текущей программы уже отмечены как освоенные. Вы можете переключиться на более глубокий уровень или выбрать новое направление.
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {analysis.weeklyPlan.map((week) => (
                    <div
                      key={week.weekNumber}
                      className="rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-blue-300 transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <h3 className="font-bold text-slate-900">{week.title}</h3>
                        <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                          ~{week.totalHours} часов
                        </span>
                      </div>

                      <div className="mt-3.5 space-y-3">
                        {week.skills.map((sk) => (
                          <div key={sk.id} className="bg-slate-50 p-3.5 rounded-xl space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-bold text-slate-900">{sk.title}</p>
                              <span className="text-xs text-slate-500 shrink-0">~{sk.hours} ч.</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {sk.resources.map((r, idx) => (
                                <a
                                  key={idx}
                                  href={r.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 bg-white border border-slate-200 px-2.5 py-1 rounded-lg hover:border-blue-400"
                                >
                                  {r.title} <ExternalLink className="w-3 h-3" />
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <p className="mt-3.5 text-xs font-medium text-emerald-800 bg-emerald-50 px-3.5 py-2.5 rounded-xl">
                        {week.milestoneProject}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === "gap" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-bold text-base text-emerald-700 flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5" />
                Освоенные компетенции ({analysis.completedSkills.length})
              </h3>
              {analysis.completedSkills.length === 0 ? (
                <p className="text-sm text-slate-500 leading-relaxed">
                  Пока нет отмеченных навыков. Отмечайте изученные модули в карточках графа по мере прохождения или импортируйте стек из GitHub.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {analysis.completedSkills.map((s) => (
                    <li
                      key={s.id}
                      onClick={() => setSelectedSkill(s)}
                      className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between cursor-pointer hover:bg-emerald-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-slate-900">{s.title}</span>
                      <span className="text-xs text-emerald-700 font-semibold">Освоено</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-bold text-base text-amber-700 flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5" />
                Требуется изучить ({analysis.missingSkills.length})
              </h3>
              <ul className="space-y-2.5">
                {analysis.missingSkills.map((s) => (
                  <li
                    key={s.id}
                    onClick={() => setSelectedSkill(s)}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between cursor-pointer hover:border-blue-300 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{s.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Оценка времени: ~{s.estimatedHours} ч.</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleSkill(s.id);
                      }}
                      className="text-xs font-semibold text-blue-600 hover:underline shrink-0 ml-3"
                    >
                      Отметить
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <SkillDrawer
        skill={selectedSkill}
        isCompleted={selectedSkill ? completedIds.includes(selectedSkill.id) : false}
        onClose={() => setSelectedSkill(null)}
        onToggle={handleToggleSkill}
      />
    </div>
  );
}


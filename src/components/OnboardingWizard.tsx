"use client";

import React, { useState } from "react";
import {

  Compass,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Layers,
  Github,
  CheckCircle2,
  Map,
  Target,
  BookOpen,
  Sliders,
  Loader2,
  PenLine,
} from "lucide-react";
import { ClarifyingQuestion, StudyDepthLevel } from "@/types/skillmap";
import { STUDY_DEPTH_META } from "@/lib/gap-analysis";

interface ProfessionOption {
  id: string;
  title: string;
  category: string;
  description: string;
  clarifyingQuestions: ClarifyingQuestion[];
  skillsCount: number;
}

interface OnboardingWizardProps {
  professions: ProfessionOption[];
  initialProfessionId: string;
  initialLevel: StudyDepthLevel;
  initialPreferences: Record<string, string>;
  initialGithub: string;
  onComplete: (payload: {
    professionId: string;
    customRole?: string;
    level: StudyDepthLevel;
    preferences: Record<string, string>;
    githubUsername: string;
  }) => Promise<void>;
  onFinishTransition: () => void;
}

export default function OnboardingWizard({
  professions,
  initialProfessionId,
  initialLevel,
  initialPreferences,
  initialGithub,
  onComplete,
  onFinishTransition,
}: OnboardingWizardProps) {
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [selectedProf, setSelectedProf] = useState(initialProfessionId || "ux-ui");
  const [customRole, setCustomRole] = useState("");
  const [useCustomRole, setUseCustomRole] = useState(false);

  const [fetchedQuestions, setFetchedQuestions] = useState<ClarifyingQuestion[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const [preferences, setPreferences] = useState<Record<string, string>>(initialPreferences || {});
  const [customAnswers, setCustomAnswers] = useState<Record<string, string>>({});

  const [selectedLevel, setSelectedLevel] = useState<StudyDepthLevel>(initialLevel || "beginner");
  const [githubNick, setGithubNick] = useState(initialGithub || "");

  const [buildPhase, setBuildPhase] = useState<"idle" | "generating" | "ready">("idle");
  const [loadingStageText, setLoadingStageText] = useState("Анализируем выбранную цель и ответы...");

  const currentProfessionObj = professions.find((p) => p.id === selectedProf);
  const builtInQuestions =
    !useCustomRole &&
    currentProfessionObj &&
    Array.isArray(currentProfessionObj.clarifyingQuestions) &&
    currentProfessionObj.clarifyingQuestions.length > 0
      ? currentProfessionObj.clarifyingQuestions
      : null;

  const activeQuestions: ClarifyingQuestion[] = builtInQuestions || fetchedQuestions;

  async function goNextFromStep1() {
    // 1. Если у выбранной встроенной профессии уже есть готовые вопросы — сразу открываем Шаг 2
    if (builtInQuestions && builtInQuestions.length > 0) {
      setStep(2);
      return;
    }

    // 2. Иначе запрашиваем уточняющие вопросы через API (для произвольного запроса или профессий без заготовок)
    const topicTitle =
      useCustomRole && customRole.trim()
        ? customRole.trim()
        : currentProfessionObj?.title || "IT-разработка";

    setLoadingQuestions(true);
    try {
      const res = await fetch("/api/ai/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topicTitle }),
      });
      const data = await res.json();
      if (Array.isArray(data.questions) && data.questions.length > 0) {
        setFetchedQuestions(data.questions);
        setStep(2);
        return;
      }
    } finally {
      setLoadingQuestions(false);
    }

    setStep(3);
  }

  async function handleFinish() {
    setBuildPhase("generating");
    setLoadingStageText("GigaChat формирует структуру компетенций и связи...");

    const t1 = setTimeout(() => {
      setLoadingStageText("Подбираем документацию, статьи и видеоуроки по модулям...");
    }, 1800);

    const t2 = setTimeout(() => {
      setLoadingStageText("Рассчитываем пошаговый план изучения по неделям...");
    }, 3800);

    try {
      const mergedPreferences: Record<string, string> = { ...preferences };
      for (const [qId, customText] of Object.entries(customAnswers)) {
        if (customText.trim()) {
          mergedPreferences[qId] = customText.trim();
        }
      }

      // Минимум 1.6 секунды показываем анимацию сборки, даже если ответ из кэша пришел за 50мс
      await Promise.all([
        onComplete({
          professionId: selectedProf,
          customRole: useCustomRole && customRole.trim() ? customRole.trim() : undefined,
          level: selectedLevel,
          preferences: mergedPreferences,
          githubUsername: githubNick.trim(),
        }),
        new Promise((r) => setTimeout(r, 1600)),
      ]);

      clearTimeout(t1);
      clearTimeout(t2);

      // Показываем экран "Всё готово!" с анимацией галочки
      setBuildPhase("ready");
      await new Promise((r) => setTimeout(r, 1350));
      onFinishTransition();
    } catch {
      clearTimeout(t1);
      clearTimeout(t2);
      setBuildPhase("idle");
    }
  }

  // Экран загрузки и финальная анимация "Всё готово!"
  if (buildPhase !== "idle") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/60 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xl text-center">
          {buildPhase === "generating" ? (
            <div className="space-y-6 animate-fade-in">
              <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white mx-auto flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-10 h-10 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Собираем вашу карту навыков
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed min-h-[40px]">
                  {loadingStageText}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 py-2.5 px-4 rounded-xl">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Формирование персонального маршрута...</span>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-pop-scale">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center ring-8 ring-emerald-50">
                <CheckCircle2 className="w-11 h-11" />
              </div>

              <div className="space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Маршрут сформирован
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Всё готово!
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Интерактивный граф компетенций, подборка материалов и план обучения по неделям успешно построены.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Экран 0: Стартовый ознакомительный экран
  if (step === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/40 flex flex-col justify-between">
        <header className="max-w-6xl w-full mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
              <Compass className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">SkillMap</span>
          </div>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            Навигатор компетенций в ИТ
          </span>
        </header>

        <main className="max-w-5xl w-full mx-auto px-6 py-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Персональный маршрут развития без информационного шума
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Построй понятную карту навыков для своей цели в ИТ
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Вместо хаотичного поиска курсов ты получишь интерактивный граф компетенций, оценку пробелов и пошаговый план изучения по неделям с документацией, статьями и видеоуроками.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setStep(1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all"
              >
                Начать настройку карты
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow animate-float-a">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1.5">
                1. Выбор цели и специализации
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Уточняешь направление, стек или игровой движок, а также глубину программы: от полного разбора фундамента до сложной архитектуры.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow animate-float-b">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Map className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1.5">
                2. Интерактивный граф связей
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Видишь логический порядок изучения модулей и зависимости между ними, чтобы двигаться последовательно от базы к продакшену.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-shadow animate-float-c">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1.5">
                3. Проверенные материалы
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Внутри каждого узла — подробный разбор подтем и подборка официальной документации, профильных статей и видеоразборов.
              </p>
            </div>
          </div>
        </main>

        <footer className="max-w-6xl w-full mx-auto px-6 py-6 text-center text-xs text-slate-400">
          SkillMap • Интерактивная система навигации по компетенциям
        </footer>
      </div>
    );
  }

  const totalSteps = 4;
  const depthOptions: StudyDepthLevel[] = ["beginner", "intermediate", "advanced"];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => setStep(0)}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-bold text-base"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            SkillMap
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500">
              Шаг {step} из {totalSteps}
            </span>
            <div className="w-28 sm:w-40 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto px-6 py-8 sm:py-12 flex-1">
        {/* ШАГ 1: Выбор карьерной цели */}
        {step === 1 && (
          <div key="step-1" className="space-y-6 animate-fade-in-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Шаг 1 • Направление
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Выберите карьерную цель
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Выберите специальность из списка или введите свой запрос — нейросеть подготовит уточняющие вопросы и построит индивидуальный граф компетенций.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {professions.map((prof) => {
                const isSelected = !useCustomRole && selectedProf === prof.id;
                return (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => {
                      setUseCustomRole(false);
                      setSelectedProf(prof.id);
                    }}
                    className={`text-left p-4 rounded-2xl border-2 transition-all ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/40 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        {prof.category}
                      </span>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />}
                    </div>
                    <h3 className="font-bold text-base text-slate-900 mt-1">
                      {prof.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {prof.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Или введите любое своё направление для генерации через GigaChat:
              </label>
              <input
                type="text"
                value={customRole}
                onFocus={() => setUseCustomRole(true)}
                onChange={(e) => {
                  setUseCustomRole(true);
                  setCustomRole(e.target.value);
                }}
                placeholder="Например: ИИ-разработка, Кибербезопасность или Системный аналитик"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/60"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                disabled={loadingQuestions || (useCustomRole && !customRole.trim())}
                onClick={goNextFromStep1}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-md shadow-blue-600/20 disabled:opacity-60"
              >
                {loadingQuestions ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Подбираем уточняющие вопросы...
                  </>
                ) : (
                  <>
                    Далее <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ШАГ 2: Уточняющие вопросы */}
        {step === 2 && (
          <div key="step-2" className="space-y-6 animate-fade-in-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Шаг 2 • Уточнение вектора развития
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Уточните детали ({useCustomRole ? customRole.trim() : currentProfessionObj?.title})
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Выберите подходящие варианты или впишите свой ответ в свободной форме — мы учтем это при сборке модулей и подборе материалов.
              </p>
            </div>

            <div className="space-y-6">
              {activeQuestions.map((q) => (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4"
                >
                  <div>
                    <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-blue-600 shrink-0" />
                      {q.question}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{q.hint}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((opt) => {
                      const active = !customAnswers[q.id]?.trim() && preferences[q.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setCustomAnswers((prev) => ({ ...prev, [q.id]: "" }));
                            setPreferences((prev) => ({ ...prev, [q.id]: opt.id }));
                          }}
                          className={`text-left p-3.5 rounded-xl border-2 transition-all ${
                            active
                              ? "border-blue-600 bg-blue-50/40"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm text-slate-900">
                              {opt.label}
                            </span>
                            {active && (
                              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                            {opt.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="relative">
                      <PenLine className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={customAnswers[q.id] || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomAnswers((prev) => ({ ...prev, [q.id]: val }));
                          if (val.trim()) {
                            setPreferences((prev) => ({ ...prev, [q.id]: val.trim() }));
                          }
                        }}
                        placeholder={q.customPlaceholder || "Или напишите свой вариант ответа..."}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3.5 py-2 text-xs sm:text-sm focus:bg-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/60"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-md shadow-blue-600/20"
              >
                Далее: глубина программы <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ШАГ 3: Выбор глубины программы */}
        {step === 3 && (
          <div key="step-3" className="space-y-6 animate-fade-in-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Шаг 3 • Глубина программы
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Насколько подробно строить план изучения?
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                От этого зависит состав тем на карте: чем ниже стартовый уровень, тем больше фундаментальных модулей, базовой теории и инструментов с самого нуля войдет в ваш маршрут.
              </p>
            </div>

            <div className="space-y-3.5">
              {depthOptions.map((lvl) => {
                const meta = STUDY_DEPTH_META[lvl];
                const isSelected = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-start justify-between gap-4 ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/40 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <Layers
                          className={`w-5 h-5 ${
                            isSelected ? "text-blue-600" : "text-slate-400"
                          }`}
                        />
                        <span className="font-bold text-lg text-slate-900">
                          {meta.shortTitle}
                        </span>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {meta.label}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed pl-7">
                        {meta.description}
                      </p>
                    </div>
                    <div className="pt-1">
                      <CheckCircle2
                        className={`w-6 h-6 transition-colors ${
                          isSelected ? "text-blue-600" : "text-slate-200"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/60"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-md shadow-blue-600/20"
              >
                Далее: синхронизация GitHub <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ШАГ 4: Импорт навыков из GitHub */}
        {step === 4 && (
          <div key="step-4" className="space-y-6 animate-fade-in-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Шаг 4 • Подтверждение практики (опционально)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Импорт навыков из GitHub
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Если у вас уже есть открытые репозитории на GitHub, укажите никнейм — система проверит используемые языки программирования и отметит подтвержденные навыки. Если профиля пока нет, просто нажмите «Построить карту».
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <label className="block text-sm font-semibold text-slate-800">
                Никнейм пользователя на GitHub
              </label>
              <div className="relative">
                <Github className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={githubNick}
                  onChange={(e) => setGithubNick(e.target.value)}
                  placeholder="Например: gaearon или torvalds"
                  className="w-full rounded-xl border border-slate-300 pl-11 pr-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
              <p className="text-xs text-slate-500">
                Используется только открытый GitHub API для чтения языков публичных репозиториев.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-200/60"
              >
                <ArrowLeft className="w-4 h-4" /> Назад
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all"
              >
                Построить мою карту
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

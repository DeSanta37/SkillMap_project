"use client";

import React from "react";
import {
  X,
  CheckCircle2,
  Clock,
  ExternalLink,
  BookOpen,
  Layers,
  CheckSquare,
  FileText,
  PlayCircle,
  Newspaper,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { ResourceType, SkillNodeData } from "@/types/skillmap";

interface SkillDrawerProps {
  skill: SkillNodeData | null;
  isCompleted: boolean;
  onClose: () => void;
  onToggle: (skillId: string) => void;
}

export default function SkillDrawer({
  skill,
  isCompleted,
  onClose,
  onToggle,
}: SkillDrawerProps) {
  if (!skill) return null;

  const typeMeta: Record<
    ResourceType,
    { label: string; badgeClass: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    documentation: {
      label: "Официальная документация",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
      Icon: BookOpen,
    },
    article: {
      label: "Статья и разбор",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
      Icon: Newspaper,
    },
    video: {
      label: "Видео / YouTube",
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      Icon: PlayCircle,
    },
    course: {
      label: "Учебный курс",
      badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
      Icon: GraduationCap,
    },
    practice: {
      label: "Тренажер / практика",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      Icon: Terminal,
    },
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-slide-in-right"
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                {skill.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                ~{skill.estimatedHours} ч.
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Закрыть карточку"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-900 leading-tight">
              {skill.title}
            </h3>
            <p className="text-sm font-medium text-slate-500 mt-1.5">
              {skill.summary}
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              Подробно о компетенции
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {skill.detailedDescription}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              Ключевые темы внутри модуля
            </h4>
            <ul className="space-y-2">
              {skill.topics.map((topic, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-white border border-slate-100 rounded-xl p-3"
                >
                  <CheckSquare className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Материалы для изучения (документация, статьи, видео)
            </h4>
            <div className="space-y-2.5">
              {skill.resources.map((res, i) => {
                const meta = typeMeta[res.type] || typeMeta.article;
                const IconComp = meta.Icon;
                return (
                  <a
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-all group"
                  >
                    <div className="pr-3 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${meta.badgeClass}`}
                        >
                          <IconComp className="w-3 h-3" />
                          {meta.label}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {res.provider}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {res.title}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-200 bg-slate-50/80 sticky bottom-0">
          <button
            onClick={() => onToggle(skill.id)}
            className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              isCompleted
                ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20"
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            {isCompleted ? "Компетенция освоена (снять отметку)" : "Отметить компетенцию как освоенную"}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Circle,
  ArrowUpRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { ProfessionGraph, SkillNodeData, SkillStatus } from "@/types/skillmap";

interface SkillGraphCanvasProps {
  graph: ProfessionGraph;
  completedIds: string[];
  recommendedIds: string[];
  onSelectSkill: (skill: SkillNodeData) => void;
  onToggleSkill: (skillId: string) => void;
}

const CARD_WIDTH = 290;
const CARD_HEIGHT = 176;
const HORIZONTAL_GAP = 48;
const VERTICAL_GAP = 86;
const PADDING_X = 48;
const PADDING_Y = 44;

export default function SkillGraphCanvas({
  graph,
  completedIds,
  recommendedIds,
  onSelectSkill,
  onToggleSkill,
}: SkillGraphCanvasProps) {
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const recommendedSet = useMemo(() => new Set(recommendedIds), [recommendedIds]);

  const layout = useMemo(() => {
    const stagesMap = new Map<number, SkillNodeData[]>();
    for (const node of graph.nodes) {
      const st = node.stage || 1;
      const list = stagesMap.get(st) || [];
      list.push(node);
      stagesMap.set(st, list);
    }

    const sortedStages = Array.from(stagesMap.keys()).sort((a, b) => a - b);
    const maxCols = Math.max(
      1,
      ...Array.from(stagesMap.values()).map((arr) => arr.length)
    );

    const canvasWidth = Math.max(
      760,
      PADDING_X * 2 + maxCols * CARD_WIDTH + (maxCols - 1) * HORIZONTAL_GAP
    );
    const canvasHeight =
      PADDING_Y * 2 +
      sortedStages.length * CARD_HEIGHT +
      Math.max(0, sortedStages.length - 1) * VERTICAL_GAP;

    const positions = new Map<string, { x: number; y: number }>();

    sortedStages.forEach((stageNum, rowIdx) => {
      const rowNodes = stagesMap.get(stageNum) || [];
      const rowTotalWidth =
        rowNodes.length * CARD_WIDTH + (rowNodes.length - 1) * HORIZONTAL_GAP;
      const startX = (canvasWidth - rowTotalWidth) / 2;
      const y = PADDING_Y + rowIdx * (CARD_HEIGHT + VERTICAL_GAP);

      rowNodes.forEach((node, colIdx) => {
        const x = startX + colIdx * (CARD_WIDTH + HORIZONTAL_GAP);
        positions.set(node.id, { x, y });
      });
    });

    return { positions, canvasWidth, canvasHeight, sortedStages };
  }, [graph.nodes]);

  const connectedSet = useMemo(() => {
    if (!hoveredId) return null;
    const set = new Set<string>([hoveredId]);
    for (const edge of graph.edges) {
      if (edge.source === hoveredId) set.add(edge.target);
      if (edge.target === hoveredId) set.add(edge.source);
    }
    return set;
  }, [hoveredId, graph.edges]);

  const stageNames: Record<number, string> = {
    1: "Этап 1 • Фундамент",
    2: "Этап 2 • Ядро профессии",
    3: "Этап 3 • Практика и стек",
    4: "Этап 4 • Продакшн и архитектура",
  };

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-slate-100/70 shadow-inner overflow-hidden">
      <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-1 shadow-sm no-print">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.1).toFixed(2)))}
          title="Уменьшить масштаб"
          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-xs font-semibold text-slate-700 w-11 text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
          title="Увеличить масштаб"
          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(1)}
          title="Сбросить масштаб"
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors border-l border-slate-100"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div
        className="w-full overflow-x-auto overflow-y-auto max-h-[700px]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div
          className="relative mx-auto transition-all duration-150"
          style={{
            width: layout.canvasWidth * zoom,
            height: layout.canvasHeight * zoom,
          }}
        >
          <div
            style={{
              width: layout.canvasWidth,
              height: layout.canvasHeight,
              transform: `scale(${zoom})`,
              transformOrigin: "top left",
            }}
            className="relative"
          >
            {layout.sortedStages.map((stNum, idx) => {
              const y = PADDING_Y + idx * (CARD_HEIGHT + VERTICAL_GAP) - 24;
              return (
                <div
                  key={stNum}
                  style={{ top: y, left: 20 }}
                  className="absolute text-[11px] font-bold uppercase tracking-wider text-slate-400 select-none"
                >
                  {stageNames[stNum] || `Этап ${stNum}`}
                </div>
              );
            })}

            <svg
              width={layout.canvasWidth}
              height={layout.canvasHeight}
              className="absolute inset-0 pointer-events-none"
            >
              <defs>
                <marker id="arrow-default" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill="#94a3b8" />
                </marker>
                <marker id="arrow-done" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill="#10b981" />
                </marker>
                <marker id="arrow-active" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill="#2563eb" />
                </marker>
              </defs>

              {graph.edges.map((edge) => {
                const from = layout.positions.get(edge.source);
                const to = layout.positions.get(edge.target);
                if (!from || !to) return null;

                const x1 = from.x + CARD_WIDTH / 2;
                const y1 = from.y + CARD_HEIGHT;
                const x2 = to.x + CARD_WIDTH / 2;
                const y2 = to.y - 4;
                const midY = (y1 + y2) / 2;

                const isDone = completedSet.has(edge.source);
                const isHoveredEdge = hoveredId && (edge.source === hoveredId || edge.target === hoveredId);
                const isDimmed = hoveredId && !isHoveredEdge;

                return (
                  <path
                    key={edge.id}
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isHoveredEdge ? "#2563eb" : isDone ? "#10b981" : "#94a3b8"}
                    strokeWidth={isHoveredEdge ? 2.8 : 2}
                    strokeOpacity={isDimmed ? 0.2 : 0.9}
                    markerEnd={
                      isHoveredEdge
                        ? "url(#arrow-active)"
                        : isDone
                        ? "url(#arrow-done)"
                        : "url(#arrow-default)"
                    }
                    className="transition-all duration-200"
                  />
                );
              })}
            </svg>

            {graph.nodes.map((skill) => {
              const pos = layout.positions.get(skill.id);
              if (!pos) return null;

              let status: SkillStatus = "gap";
              if (completedSet.has(skill.id)) status = "completed";
              else if (recommendedSet.has(skill.id)) status = "recommended";

              const isDimmed = connectedSet && !connectedSet.has(skill.id);

              const statusStyles = {
                completed: "border-emerald-500 bg-emerald-50/95 shadow-emerald-100",
                recommended: "border-blue-500 bg-white ring-4 ring-blue-500/10 shadow-blue-100",
                gap: "border-slate-200 bg-white hover:border-blue-400",
              }[status];

              const badgeStyles = {
                beginner: "bg-emerald-50 text-emerald-700 border border-emerald-200",
                intermediate: "bg-amber-50 text-amber-700 border border-amber-200",
                advanced: "bg-indigo-50 text-indigo-700 border border-indigo-200",
              }[skill.difficulty];

              const difficultyLabel = {
                beginner: "Фундамент",
                intermediate: "Основной стек",
                advanced: "Углубленный",
              }[skill.difficulty];

              return (
                <div
                  key={skill.id}
                  onMouseEnter={() => setHoveredId(skill.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectSkill(skill)}
                  style={{
                    left: pos.x,
                    top: pos.y,
                    width: CARD_WIDTH,
                    height: CARD_HEIGHT,
                  }}
                  className={`absolute rounded-2xl border-2 p-4 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group ${statusStyles} ${
                    isDimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${badgeStyles}`}>
                        {difficultyLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSkill(skill.id);
                        }}
                        title={status === "completed" ? "Снять отметку об изучении" : "Отметить как изученное"}
                        className="p-1 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                      >
                        {status === "completed" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : status === "recommended" ? (
                          <Sparkles className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
                      {skill.title}
                    </h4>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-2.5 leading-relaxed">
                      {skill.summary}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <span className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> ~{skill.estimatedHours} ч.
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                        Открыть модуль <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

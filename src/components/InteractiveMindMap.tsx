"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, MousePointerClick, Sparkles, X } from "lucide-react";
import type { MindMapData, MindMapNode, NodeColor } from "@/types/notebook";

interface InteractiveMindMapProps {
  data: MindMapData;
  darkMode: boolean;
}

const COLOR_STYLES: Record<
  NodeColor,
  {
    lightFill: string;
    lightStroke: string;
    lightText: string;
    darkFill: string;
    darkStroke: string;
    darkText: string;
    badgeBg: string;
  }
> = {
  yellow: {
    lightFill: "#fef08a",
    lightStroke: "#a16207",
    lightText: "#422006",
    darkFill: "#423310",
    darkStroke: "#facc15",
    darkText: "#fef08a",
    badgeBg: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35",
  },
  blue: {
    lightFill: "#dbeafe",
    lightStroke: "#1d4ed8",
    lightText: "#1e3a8a",
    darkFill: "#172554",
    darkStroke: "#60a5fa",
    darkText: "#dbeafe",
    badgeBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/35",
  },
  green: {
    lightFill: "#dcfce7",
    lightStroke: "#047857",
    lightText: "#064e3b",
    darkFill: "#064e3b",
    darkStroke: "#34d399",
    darkText: "#d1fae5",
    badgeBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
  },
  rose: {
    lightFill: "#ffe4e6",
    lightStroke: "#be123c",
    lightText: "#881337",
    darkFill: "#4c0519",
    darkStroke: "#fb7185",
    darkText: "#ffe4e6",
    badgeBg: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35",
  },
  purple: {
    lightFill: "#ede9fe",
    lightStroke: "#6d28d9",
    lightText: "#4c1d95",
    darkFill: "#2e1065",
    darkStroke: "#c084fc",
    darkText: "#ede9fe",
    badgeBg: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/35",
  },
  orange: {
    lightFill: "#ffedd5",
    lightStroke: "#c2410c",
    lightText: "#7c2d12",
    darkFill: "#431407",
    darkStroke: "#fb923c",
    darkText: "#ffedd5",
    badgeBg: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/35",
  },
  slate: {
    lightFill: "#f1f5f9",
    lightStroke: "#334155",
    lightText: "#0f172a",
    darkFill: "#1e293b",
    darkStroke: "#94a3b8",
    darkText: "#f1f5f9",
    badgeBg: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/35",
  },
};

function getAnchorPoint(from: MindMapNode, to: MindMapNode) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  const halfW = from.w / 2 + 4;
  const halfH = from.h / 2 + 4;

  if (absX === 0 && absY === 0) return { x: from.x, y: from.y };

  // Intersect ray with bounding rectangle
  const scaleX = absX > 0 ? halfW / absX : Infinity;
  const scaleY = absY > 0 ? halfH / absY : Infinity;
  const scale = Math.min(scaleX, scaleY);

  return {
    x: from.x + dx * scale,
    y: from.y + dy * scale,
  };
}

export default function InteractiveMindMap({
  data,
  darkMode,
}: InteractiveMindMapProps) {
  const [selectedId, setSelectedId] = useState<string>(data.nodes[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const nodeMap = useMemo(() => {
    const map = new Map<string, MindMapNode>();
    data.nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [data.nodes]);

  const selectedNode = nodeMap.get(selectedId) ?? data.nodes[0];

  const handleCopyYaml = async (yaml: string) => {
    try {
      await navigator.clipboard.writeText(yaml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const strokeInk = darkMode ? "#cbd5e1" : "#1e293b";
  const canvasBg = darkMode ? "#0f141e" : "#ffffff";
  const gridColor = darkMode ? "#1c2434" : "#f1f5f9";
  const markerId = `arrow-${data.title.replace(/\s+/g, "-").slice(0, 18)}-${darkMode ? "d" : "l"}`;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-lg font-bold flex items-center gap-2 text-[var(--ink-primary)]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/25 border border-amber-500/40 text-sm">
              🗺️
            </span>
            {data.title}
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{data.subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border border-[var(--paper-surface-border)] bg-[var(--paper-surface)] text-[var(--ink-secondary)]">
          <MousePointerClick className="w-3.5 h-3.5 text-[var(--ink-blue)]" />
          اضغط على أي عنصر في الخريطة لشرحه والكود
        </span>
      </div>

      {/* Excalidraw Whiteboard SVG Canvas */}
      <div
        className="sketch-box overflow-hidden transition-colors"
        style={{
          backgroundColor: canvasBg,
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      >
        <div className="w-full overflow-x-auto p-2 sm:p-4">
          <svg
            viewBox={`0 0 820 ${data.height}`}
            className="w-full min-w-[640px] h-auto select-none"
            role="img"
            aria-label={data.title}
          >
            <defs>
              <marker
                id={markerId}
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="8"
                markerHeight="8"
                orient="auto-start-reverse"
              >
                <path
                  d="M 1 2 L 10 6 L 1 10"
                  fill="none"
                  stroke={strokeInk}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </marker>
            </defs>

            {/* Edges / Hand-drawn curved arrows */}
            {data.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const start = getAnchorPoint(from, to);
              const end = getAnchorPoint(to, from);
              const midX = (start.x + end.x) / 2;
              const midY = (start.y + end.y) / 2;
              const offset = edge.curveOffset ?? 0;

              // Perpendicular normal for organic curve
              const dx = end.x - start.x;
              const dy = end.y - start.y;
              const len = Math.hypot(dx, dy) || 1;
              const nx = (-dy / len) * offset;
              const ny = (dx / len) * offset;

              const cx = midX + nx;
              const cy = midY + ny;
              const isHighlighted =
                selectedId === edge.from || selectedId === edge.to;

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={`M ${start.x} ${start.y} Q ${cx} ${cy} ${end.x} ${end.y}`}
                    fill="none"
                    stroke={
                      isHighlighted
                        ? darkMode
                          ? "#60a5fa"
                          : "#1d4ed8"
                        : strokeInk
                    }
                    strokeWidth={isHighlighted ? 2.6 : 1.9}
                    strokeDasharray={edge.dashed ? "6 5" : undefined}
                    strokeLinecap="round"
                    markerEnd={`url(#${markerId})`}
                    markerStart={
                      edge.bidirectional ? `url(#${markerId})` : undefined
                    }
                    className="transition-all duration-200"
                  />
                  {edge.label && (
                    <g transform={`translate(${(start.x + 2 * cx + end.x) / 4}, ${(start.y + 2 * cy + end.y) / 4})`}>
                      <rect
                        x={-(edge.label.length * 4 + 10)}
                        y={-11}
                        width={edge.label.length * 8 + 20}
                        height={20}
                        rx={8}
                        fill={darkMode ? "#161d2b" : "#ffffff"}
                        stroke={isHighlighted ? (darkMode ? "#60a5fa" : "#1d4ed8") : gridColor}
                        strokeWidth="1.2"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="700"
                        fill={darkMode ? "#e2e8f0" : "#334155"}
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Clickable Nodes */}
            {data.nodes.map((node) => {
              const palette = COLOR_STYLES[node.color];
              const fill = darkMode ? palette.darkFill : palette.lightFill;
              const stroke = darkMode ? palette.darkStroke : palette.lightStroke;
              const textFill = darkMode ? palette.darkText : palette.lightText;
              const isSelected = selectedId === node.id;
              const x = node.x - node.w / 2;
              const y = node.y - node.h / 2;

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  {/* Selection halo */}
                  {isSelected && (
                    <rect
                      x={x - 5}
                      y={y - 5}
                      width={node.w + 10}
                      height={node.h + 10}
                      rx={node.shape === "pill" || node.shape === "ellipse" ? 999 : 16}
                      fill="none"
                      stroke={darkMode ? "#facc15" : "#1d4ed8"}
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                  )}

                  {/* Hand-drawn offset shadow */}
                  {node.shape === "ellipse" ? (
                    <ellipse
                      cx={node.x + 3}
                      cy={node.y + 4}
                      rx={node.w / 2}
                      ry={node.h / 2}
                      fill={darkMode ? "rgba(0,0,0,0.45)" : "rgba(30,41,59,0.14)"}
                    />
                  ) : node.shape === "diamond" ? (
                    <polygon
                      points={`${node.x + 3},${y + 4} ${x + node.w + 3},${node.y + 4} ${node.x + 3},${y + node.h + 4} ${x + 3},${node.y + 4}`}
                      fill={darkMode ? "rgba(0,0,0,0.45)" : "rgba(30,41,59,0.14)"}
                    />
                  ) : (
                    <rect
                      x={x + 3}
                      y={y + 4}
                      width={node.w}
                      height={node.h}
                      rx={node.shape === "pill" ? node.h / 2 : 12}
                      fill={darkMode ? "rgba(0,0,0,0.45)" : "rgba(30,41,59,0.14)"}
                    />
                  )}

                  {/* Main Shape */}
                  {node.shape === "ellipse" ? (
                    <ellipse
                      cx={node.x}
                      cy={node.y}
                      rx={node.w / 2}
                      ry={node.h / 2}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 3 : 2.2}
                      className="transition-all duration-150"
                    />
                  ) : node.shape === "diamond" ? (
                    <polygon
                      points={`${node.x},${y} ${x + node.w},${node.y} ${node.x},${y + node.h} ${x},${node.y}`}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 3 : 2.2}
                      strokeLinejoin="round"
                      className="transition-all duration-150"
                    />
                  ) : (
                    <rect
                      x={x}
                      y={y}
                      width={node.w}
                      height={node.h}
                      rx={node.shape === "pill" ? node.h / 2 : 12}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 3 : 2.2}
                      className="transition-all duration-150"
                    />
                  )}

                  {/* Subtle double-stroke Excalidraw feel */}
                  {node.shape !== "diamond" && node.shape !== "ellipse" && (
                    <rect
                      x={x + 1.5}
                      y={y + 1.5}
                      width={node.w - 3}
                      height={node.h - 3}
                      rx={node.shape === "pill" ? node.h / 2 : 10}
                      fill="none"
                      stroke={stroke}
                      strokeWidth="0.6"
                      opacity="0.35"
                    />
                  )}

                  {/* Primary Label */}
                  <text
                    x={node.x}
                    y={node.sublabel ? node.y - 4 : node.y + 5}
                    textAnchor="middle"
                    fill={textFill}
                    fontSize="14.5"
                    fontWeight="800"
                    style={{
                      fontFamily: node.isLtr
                        ? "var(--font-hand-en)"
                        : "var(--font-body)",
                    }}
                  >
                    {node.label}
                  </text>

                  {/* Optional Sublabel */}
                  {node.sublabel && (
                    <text
                      x={node.x}
                      y={node.y + 15}
                      textAnchor="middle"
                      fill={textFill}
                      fontSize="11.5"
                      fontWeight="600"
                      opacity="0.82"
                    >
                      {node.sublabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Quick Node Chips Bar (Great on mobile & quick jumping) */}
        <div
          className="px-3 py-2 border-t flex flex-wrap items-center gap-1.5"
          style={{
            borderColor: darkMode ? "#1f2937" : "#e2e8f0",
            backgroundColor: darkMode ? "#131926" : "#f8fafc",
          }}
        >
          <span className="text-[11px] font-semibold text-[var(--ink-muted)] ml-1">
            العناصر:
          </span>
          {data.nodes.map((node) => {
            const active = selectedId === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className={`text-xs px-2.5 py-1 rounded-full border transition cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white border-blue-600 font-bold shadow-sm"
                    : "border-[var(--paper-surface-border)] bg-[var(--paper-surface)] text-[var(--ink-secondary)] hover:border-blue-400"
                }`}
              >
                <span className={node.isLtr ? "ltr font-hand-en" : ""}>
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Node Inspector Card */}
      {selectedNode && (
        <div className="notebook-card rounded-2xl p-4 sm:p-5 space-y-3 border-r-4 border-r-[var(--ink-blue)] transition-all">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--ink-blue)] shrink-0" />
              <h4 className="font-heading text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                <span className={selectedNode.isLtr ? "ltr" : ""}>
                  {selectedNode.label}
                </span>
              </h4>
              {selectedNode.sublabel && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/12 text-[var(--ink-blue)] font-semibold">
                  {selectedNode.sublabel}
                </span>
              )}
            </div>
            <button
              onClick={() => setSelectedId("")}
              title="إغلاق التفاصيل"
              className="p-1 rounded-lg text-[var(--ink-muted)] hover:bg-slate-500/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm leading-7 text-[var(--ink-secondary)]">
            {selectedNode.details}
          </p>

          {selectedNode.extraTip && (
            <div className="text-xs leading-6 px-3.5 py-2.5 rounded-xl bg-amber-400/15 border border-amber-500/35 text-[var(--ink-primary)]">
              <strong>💡 ملحوظة عملية:</strong> {selectedNode.extraTip}
            </div>
          )}

          {selectedNode.yaml && (
            <div
              className="rounded-xl overflow-hidden border"
              style={{
                backgroundColor: "var(--code-bg)",
                borderColor: "var(--code-border)",
              }}
            >
              <div
                className="px-3.5 py-1.5 flex items-center justify-between text-xs font-code text-slate-300 border-b"
                style={{
                  backgroundColor: "var(--code-header)",
                  borderColor: "var(--code-border)",
                }}
              >
                <span className="ltr text-emerald-400">YAML Example</span>
                <button
                  onClick={() => handleCopyYaml(selectedNode.yaml!)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-xs transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      تم النسخ
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      نسخ
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 text-xs sm:text-[13px] font-code leading-6 text-slate-100 overflow-x-auto ltr">
                <code>{selectedNode.yaml}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

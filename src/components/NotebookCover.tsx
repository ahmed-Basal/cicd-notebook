"use client";

import React from "react";
import { ArrowLeft, BookOpen, Compass, Layers, Target } from "lucide-react";
import type { ChapterPage } from "@/types/notebook";

interface NotebookCoverProps {
  chapters: ChapterPage[];
  darkMode: boolean;
  onSelectPage: (pageIndex: number) => void;
}

export default function NotebookCover({
  chapters,
  darkMode,
  onSelectPage,
}: NotebookCoverProps) {
  const strokeInk = darkMode ? "#cbd5e1" : "#1e293b";

  return (
    <div className="space-y-8 py-2">
      {/* Cover Badge & Hand-drawn Title */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full sketch-pill bg-amber-400/20 text-xs font-bold text-[var(--ink-primary)]">
          <span>📓</span>
          <span>كشكول المذاكرة التفاعلي • GoodNotes + Excalidraw</span>
        </div>

        <div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            ملخص{" "}
            <span className="text-[var(--ink-red)] ltr font-hand-en">
              CI / CD
            </span>{" "}
            &amp;{" "}
            <span className="text-[var(--ink-blue)] ltr font-hand-en">
              GitHub Actions
            </span>
          </h1>
          <svg
            className="mx-auto mt-2 max-w-full"
            width="280"
            height="14"
            viewBox="0 0 280 14"
            fill="none"
          >
            <path
              d="M5 10 C 60 2, 115 13, 175 6 C 215 2, 250 11, 275 5"
              stroke={darkMode ? "#fb7185" : "#be123c"}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="max-w-2xl mx-auto text-sm sm:text-base leading-8 text-[var(--ink-secondary)]">
          كل الـ <strong>11 ورقة</strong> بتوعك متجمعين ومترتبين في{" "}
          <span className="hl-yellow font-bold">8 فصول تفاعلية</span> من غير ما
          ننقص كلمة واحدة — ومعاهم خرائط ذهنية ديجيتال قابلة للضغط، أمثلة{" "}
          <span className="hl-sky font-bold ltr">Frontend &amp; Backend</span>،
          وأسئلة <span className="hl-rose font-bold ltr">Interview</span>!
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onSelectPage(1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            افتح الكراسة (صفحة 1: CI/CD)
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            icon: <BookOpen className="w-4 h-4 text-blue-500" />,
            num: `${chapters.length} فصول`,
            label: "من الـ 11 ورقة كاملة",
          },
          {
            icon: <Compass className="w-4 h-4 text-emerald-500" />,
            num: "9 خرائط SVG",
            label: "تفاعلية بستايل Excalidraw",
          },
          {
            icon: <Layers className="w-4 h-4 text-purple-500" />,
            num: "16 مثال عملي",
            label: "Frontend vs Backend",
          },
          {
            icon: <Target className="w-4 h-4 text-rose-500" />,
            num: "24 سؤال",
            label: "Interview بإجابات نموذجية",
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="notebook-card rounded-2xl p-3.5 text-center space-y-1"
          >
            <div className="inline-flex p-2 rounded-xl bg-slate-500/10">
              {stat.icon}
            </div>
            <div className="font-heading text-lg font-extrabold text-[var(--ink-primary)]">
              {stat.num}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Big-Picture Clickable Roadmap SVG */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[var(--ink-primary)]">
            🗺️ خريطة الكراسة الكاملة (اضغط على أي فصل تدخل صفحته فوراً)
          </h2>
          <span className="text-xs text-[var(--ink-muted)]">ترتيب المذاكرة</span>
        </div>

        <div
          className="sketch-box p-4 overflow-x-auto"
          style={{
            backgroundColor: darkMode ? "#0f141e" : "#ffffff",
            backgroundImage: `linear-gradient(to right, ${
              darkMode ? "#1c2434" : "#f1f5f9"
            } 1px, transparent 1px), linear-gradient(to bottom, ${
              darkMode ? "#1c2434" : "#f1f5f9"
            } 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        >
          <svg
            viewBox="0 0 820 265"
            className="w-full min-w-[650px] h-auto select-none"
          >
            {/* Row 1 flow line: 1 -> 2 -> 3 -> 4 */}
            <path
              d="M 105 62 L 715 62 Q 775 62, 775 130 Q 775 198, 715 198 L 105 198"
              fill="none"
              stroke={strokeInk}
              strokeWidth="2.4"
              strokeDasharray="7 6"
              opacity="0.55"
            />

            {chapters.map((ch, idx) => {
              const isRow1 = idx < 4;
              // RTL visual flow: Row 1 right->left (ch1..ch4), Row 2 left->right or right->left
              // Let's lay out Ch1..Ch4 from Right to Left (snake down to Ch5..Ch8 Left to Right!)
              const xPositionsRow1 = [695, 505, 315, 125];
              const xPositionsRow2 = [125, 315, 505, 695];
              const cx = isRow1 ? xPositionsRow1[idx] : xPositionsRow2[idx - 4];
              const cy = isRow1 ? 62 : 198;
              const w = 160;
              const h = 76;

              return (
                <g
                  key={ch.id}
                  onClick={() => onSelectPage(ch.pageNumber)}
                  className="cursor-pointer group"
                >
                  <rect
                    x={cx - w / 2 + 4}
                    y={cy - h / 2 + 4}
                    width={w}
                    height={h}
                    rx={14}
                    fill={darkMode ? "rgba(0,0,0,0.5)" : "rgba(30,41,59,0.14)"}
                  />
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2}
                    width={w}
                    height={h}
                    rx={14}
                    fill={darkMode ? "#171f2e" : "#fffdf8"}
                    stroke={ch.tabColor}
                    strokeWidth="2.6"
                  />
                  {/* Colored header ribbon */}
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2}
                    width={w}
                    height={24}
                    rx={12}
                    fill={ch.tabColor}
                  />
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2 + 12}
                    width={w}
                    height={12}
                    fill={ch.tabColor}
                  />
                  <text
                    x={cx}
                    y={cy - h / 2 + 16}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {ch.tabLabel}
                  </text>
                  <text
                    x={cx}
                    y={cy + 8}
                    textAnchor="middle"
                    fill={darkMode ? "#e2e8f0" : "#1e293b"}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {ch.sheetRef}
                  </text>
                  <text
                    x={cx}
                    y={cy + 26}
                    textAnchor="middle"
                    fill={darkMode ? "#94a3b8" : "#64748b"}
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    اضغط للفتح ←
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Expandable future-proof note */}
      <div className="sticky-note rounded-2xl p-4 text-xs sm:text-sm leading-7 text-[var(--ink-primary)]">
        <strong>📝 جاهز لباقي ورقك:</strong> الكراسة مصممة بفصول منفصلة ومرتبة —
        أول ما تبعتلي باقي الورق هنضيف صفحة 9 و 10 و 11 بفواصلها الملونة على
        الجنب في ثواني! وتقدر تقلّب الصفحات بالأسهم على الكيبورد (⬅️ ➡️) أو من
        الفواصل الملونة على الجنب.
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown, Eye, EyeOff, Target } from "lucide-react";
import type { InterviewQuestion } from "@/types/notebook";

interface InterviewSectionProps {
  questions: InterviewQuestion[];
}

export default function InterviewSection({ questions }: InterviewSectionProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allOpen = openIndexes.length === questions.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenIndexes([]);
    } else {
      setOpenIndexes(questions.map((_, i) => i));
    }
  };

  const levelColor = (level: InterviewQuestion["level"]) => {
    if (level === "Junior") {
      return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35";
    }
    if (level === "Mid") {
      return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35";
    }
    return "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/35";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/15 border border-rose-500/35 text-sm">
              <Target className="w-4 h-4 text-[var(--ink-red)]" />
            </span>
            أسئلة Interview متوقعة على الفصل ده
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            جرّب تجاوب في دماغك الأول وبعدين اضغط على السؤال تشوف الإجابة النموذجية والكلمات المفتاحية
          </p>
        </div>

        <button
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl notebook-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
        >
          {allOpen ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              إخفاء كل الإجابات
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              إظهار كل الإجابات
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        {questions.map((item, idx) => {
          const isOpen = openIndexes.includes(idx);
          return (
            <div
              key={idx}
              className="notebook-card rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleIndex(idx)}
                className="w-full text-right p-4 flex items-start justify-between gap-3 hover:bg-slate-500/5 transition cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ltr ${levelColor(
                        item.level
                      )}`}
                    >
                      {item.level}
                    </span>
                    <span className="text-xs font-bold text-[var(--ink-muted)]">
                      سؤال {idx + 1}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-bold leading-7 text-[var(--ink-primary)]">
                    {item.question}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 mt-1 ${
                    isOpen ? "rotate-180 text-[var(--ink-blue)]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-[var(--paper-surface-border)] space-y-3 bg-slate-500/[0.03]">
                  <p className="text-sm leading-7 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-green)]">الإجابة النموذجية: </strong>
                    {item.shortAnswer}
                  </p>
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-[var(--ink-muted)]">
                      نقاط تقولها في الإنترفيو ترفع تقييمك:
                    </div>
                    <ul className="space-y-1">
                      {item.keyPoints.map((kp, kIdx) => (
                        <li
                          key={kIdx}
                          className="text-xs sm:text-[13px] leading-6 flex items-start gap-2 text-[var(--ink-primary)]"
                        >
                          <span className="text-[var(--ink-red)] font-bold">✓</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

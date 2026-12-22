"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Home,
  Lightbulb,
  Moon,
  PenTool,
  Sun,
  Type,
} from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import type { FontMode } from "@/types/notebook";
import InteractiveMindMap from "./InteractiveMindMap";
import InterviewSection from "./InterviewSection";
import NotebookCover from "./NotebookCover";
import StackComparison from "./StackComparison";

const FONT_MODES: { id: FontMode; label: string; hint: string }[] = [
  { id: "notebook", label: "خط كراسة", hint: "IBM + Marhey" },
  { id: "clean", label: "نضيف Cairo", hint: "Cairo موحّد" },
  { id: "hand", label: "خط يد", hint: "Marhey + Patrick" },
];

export default function NotebookApp() {
  // 0 = Cover page, 1..CHAPTERS.length = Chapter pages
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev">("next");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [fontMode, setFontMode] = useState<FontMode>("notebook");

  const totalPages = CHAPTERS.length; // 8 chapters (+ page 0 cover)
  const currentChapter = pageIndex > 0 ? CHAPTERS[pageIndex - 1] : null;

  const goToPage = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalPages, target));
      if (clamped === pageIndex) return;
      setFlipDirection(clamped > pageIndex ? "next" : "prev");
      setPageIndex(clamped);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pageIndex, totalPages]
  );

  // Sync dark mode & font mode classes on document root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark-notebook", darkMode);
    root.classList.toggle("dark", darkMode);
    root.classList.remove("font-mode-notebook", "font-mode-clean", "font-mode-hand");
    root.classList.add(`font-mode-${fontMode}`);
  }, [darkMode, fontMode]);

  // Keyboard navigation (RTL: ArrowLeft -> Next page, ArrowRight -> Prev page)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        goToPage(pageIndex + 1);
      } else if (e.key === "ArrowRight") {
        goToPage(pageIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToPage, pageIndex]);

  const highlightClass = (hl?: "yellow" | "mint" | "rose" | "sky") => {
    if (hl === "mint") return "hl-mint";
    if (hl === "rose") return "hl-rose";
    if (hl === "sky") return "hl-sky";
    return "hl-yellow";
  };

  return (
    <div className="min-h-screen pb-14 pt-3 sm:pt-5 px-2 sm:px-5 lg:px-8">
      {/* Top Floating Control Bar */}
      <header className="max-w-6xl mx-auto mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl notebook-card shadow-sm sticky top-2 z-30">
        {/* Brand + Page Counter */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => goToPage(0)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600/12 text-[var(--ink-blue)] font-heading font-bold text-sm hover:bg-blue-600/20 transition cursor-pointer"
          >
            <BookMarked className="w-4 h-4" />
            <span>كشكول CI/CD</span>
          </button>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-500/10 text-[var(--ink-secondary)]">
            {pageIndex === 0
              ? "الغلاف والفهرس"
              : `صفحة ${pageIndex} من ${totalPages}`}
          </span>
        </div>

        {/* Live Font Switcher + Dark Notebook Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-500/10">
            <Type className="w-3.5 h-3.5 text-[var(--ink-muted)] mr-1 hidden sm:inline" />
            {FONT_MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setFontMode(m.id)}
                title={m.hint}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  fontMode === m.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-500/10 hover:bg-slate-500/20 text-xs font-bold text-[var(--ink-primary)] transition cursor-pointer"
            title="تبديل وضع الكراسة"
          >
            {darkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">ورق كريمي</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">كراسة داكنة</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Colored Divider Tabs Strip */}
      <nav
        aria-label="فواصل الكشكول"
        className="max-w-6xl mx-auto mb-3 lg:hidden overflow-x-auto pb-1.5"
      >
        <div className="flex items-center gap-1.5 min-w-max">
          <button
            onClick={() => goToPage(0)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              pageIndex === 0
                ? "bg-slate-800 text-white border-slate-800 shadow-sm"
                : "notebook-card text-[var(--ink-secondary)]"
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            الغلاف
          </button>
          {CHAPTERS.map((ch) => {
            const active = pageIndex === ch.pageNumber;
            return (
              <button
                key={ch.id}
                onClick={() => goToPage(ch.pageNumber)}
                style={{
                  backgroundColor: active ? ch.tabColor : undefined,
                  borderColor: ch.tabColor,
                  color: active ? ch.tabTextColor : undefined,
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition cursor-pointer ${
                  active
                    ? "shadow-md scale-[1.02]"
                    : "notebook-card text-[var(--ink-primary)]"
                }`}
              >
                {ch.tabLabel}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Physical Notebook Wrapper */}
      <div className="max-w-6xl mx-auto flex items-start justify-center relative">
        {/* Right Spine: Realistic Spiral Rings (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col justify-around py-12 -ml-3 z-20 self-stretch pointer-events-none"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="spiral-ring" />
          ))}
        </div>

        {/* Main Notebook Sheet */}
        <main
          key={`${pageIndex}-${flipDirection}`}
          className={`notebook-paper flex-1 min-w-0 rounded-3xl relative overflow-hidden ${
            flipDirection === "next" ? "animate-page-next" : "animate-page-prev"
          }`}
        >
          {/* Classic subtle red vertical margin line (Right side for RTL) */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-0 bottom-0 right-10 w-[1.5px] pointer-events-none"
            style={{ backgroundColor: "var(--margin-line)" }}
          />

          {/* Top Paper Progress Ribbon */}
          <div className="h-1.5 w-full bg-slate-500/10">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${(pageIndex / totalPages) * 100}%`,
                backgroundColor: currentChapter?.tabColor ?? "#2563eb",
              }}
            />
          </div>

          {/* Page Content Padding */}
          <div className="p-5 sm:p-8 sm:pr-16 space-y-9">
            {pageIndex === 0 || !currentChapter ? (
              <NotebookCover
                chapters={CHAPTERS}
                darkMode={darkMode}
                onSelectPage={goToPage}
              />
            ) : (
              <>
                {/* ================================================== */}
                {/* CHAPTER HEADER                                     */}
                {/* ================================================== */}
                <div className="space-y-4 border-b-2 border-dashed border-[var(--paper-surface-border)] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-extrabold shadow-sm"
                        style={{
                          backgroundColor: currentChapter.tabColor,
                          color: currentChapter.tabTextColor,
                        }}
                      >
                        صفحة {currentChapter.pageNumber} •{" "}
                        {currentChapter.sheetRef}
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full notebook-card text-[var(--ink-secondary)]">
                        {currentChapter.badge}
                      </span>
                    </div>

                    <span className="text-xs font-code text-[var(--ink-muted)] ltr">
                      Chapter 0{currentChapter.pageNumber} / 0{totalPages}
                    </span>
                  </div>

                  <div>
                    <h1 className="font-heading text-2xl sm:text-3xl font-extrabold leading-snug text-[var(--ink-primary)]">
                      {currentChapter.title}
                    </h1>
                    <svg
                      className="mt-1.5"
                      width="190"
                      height="11"
                      viewBox="0 0 190 11"
                      fill="none"
                    >
                      <path
                        d="M3 8 C 40 2, 75 11, 120 5 C 150 2, 170 9, 187 4"
                        stroke={currentChapter.tabColor}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-sm sm:text-[15px] leading-7 text-[var(--ink-secondary)] mt-2">
                      {currentChapter.subtitle}
                    </p>
                  </div>

                  {/* Pen Highlight Summary Quote */}
                  <div className="notebook-card rounded-2xl p-4 border-r-4 border-r-amber-500 flex items-start gap-3">
                    <PenTool className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
                    <p className="text-sm sm:text-[15px] font-semibold leading-7 text-[var(--ink-primary)]">
                      <span className="hl-yellow">
                        «{currentChapter.penHighlightQuote}»
                      </span>
                    </p>
                  </div>
                </div>

                {/* ================================================== */}
                {/* SECTION 1: 100% OF USER'S HANDWRITTEN NOTES        */}
                {/* ================================================== */}
                <section className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading text-xl font-bold text-[var(--ink-blue)] flex items-center gap-2">
                      <span>✍️</span>
                      <span>نوتسك من الورق (كاملة من غير أي نقص)</span>
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/12 text-[var(--ink-blue)]">
                      {currentChapter.sheetRef}
                    </span>
                  </div>

                  <div className="grid gap-3.5">
                    {currentChapter.myNotes.map((note, idx) => (
                      <div
                        key={idx}
                        className="notebook-card rounded-2xl p-4 sm:p-5 space-y-2.5 border-r-4"
                        style={{ borderRightColor: currentChapter.tabColor }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-heading text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                            <span className={highlightClass(note.highlight)}>
                              {note.term}
                            </span>
                          </h3>
                          {note.tag && (
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/12 text-[var(--ink-red)]">
                              {note.tag}
                            </span>
                          )}
                        </div>

                        <p className="text-sm sm:text-[15px] leading-8 text-[var(--ink-secondary)]">
                          {note.arabicNote}
                        </p>

                        {note.subItems && note.subItems.length > 0 && (
                          <ul className="space-y-1.5 pt-1 pr-2">
                            {note.subItems.map((sub, sIdx) => (
                              <li
                                key={sIdx}
                                className="text-sm leading-7 flex items-start gap-2.5 text-[var(--ink-primary)]"
                              >
                                <span className="text-[var(--ink-blue)] font-extrabold mt-0.5">
                                  ↳
                                </span>
                                <span>{sub}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Rotated Yellow Sticky Note */}
                  {currentChapter.stickyWarning && (
                    <div className="sticky-note rounded-2xl p-4 sm:p-5 space-y-1.5 mt-4">
                      <div className="font-heading text-sm sm:text-base font-extrabold text-[var(--ink-red)]">
                        {currentChapter.stickyWarning.title}
                      </div>
                      <p className="text-sm leading-7 text-[var(--ink-primary)]">
                        {currentChapter.stickyWarning.body}
                      </p>
                    </div>
                  )}
                </section>

                {/* ================================================== */}
                {/* SECTION 2: INTERACTIVE EXCALIDRAW DIGITAL MAPS     */}
                {/* ================================================== */}
                <section className="space-y-7 pt-2">
                  <InteractiveMindMap
                    data={currentChapter.mindMap}
                    darkMode={darkMode}
                  />
                  {currentChapter.extraDiagram && (
                    <InteractiveMindMap
                      data={currentChapter.extraDiagram}
                      darkMode={darkMode}
                    />
                  )}
                </section>

                {/* ================================================== */}
                {/* SECTION 3: EXTRA TECHNICAL DEEP-DIVES              */}
                {/* ================================================== */}
                <section className="space-y-4 pt-2">
                  <h2 className="font-heading text-xl font-bold text-[var(--ink-green)] flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    <span>شرح زيادة وتعمّق عشان تفهم الصورة كاملة</span>
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {currentChapter.deepDives.map((dive, idx) => (
                      <div
                        key={idx}
                        className="notebook-card rounded-2xl p-4 sm:p-5 space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <h3 className="font-heading text-base font-bold text-[var(--ink-primary)]">
                            {dive.title}
                          </h3>
                          <p className="text-sm leading-7 text-[var(--ink-secondary)] whitespace-pre-line">
                            {dive.explanation}
                          </p>
                        </div>

                        {dive.warning && (
                          <div className="flex items-start gap-2 text-xs leading-6 p-3 rounded-xl bg-rose-500/12 border border-rose-500/30 text-[var(--ink-primary)]">
                            <AlertTriangle className="w-4 h-4 text-[var(--ink-red)] shrink-0 mt-0.5" />
                            <span>{dive.warning}</span>
                          </div>
                        )}

                        {dive.yamlSnippet && (
                          <pre
                            className="p-3.5 rounded-xl text-xs font-code leading-6 text-slate-100 overflow-x-auto ltr border"
                            style={{
                              backgroundColor: "var(--code-bg)",
                              borderColor: "var(--code-border)",
                            }}
                          >
                            <code>{dive.yamlSnippet}</code>
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* ================================================== */}
                {/* SECTION 4: FRONTEND VS BACKEND EXAMPLES            */}
                {/* ================================================== */}
                <section className="pt-2">
                  <StackComparison
                    frontend={currentChapter.frontendExample}
                    backend={currentChapter.backendExample}
                  />
                </section>

                {/* ================================================== */}
                {/* SECTION 5: INTERVIEW QUESTIONS                     */}
                {/* ================================================== */}
                <section className="pt-2">
                  <InterviewSection
                    questions={currentChapter.interviewQuestions}
                  />
                </section>
              </>
            )}

            {/* ================================================== */}
            {/* BOTTOM PAGE-TURN NAVIGATION                        */}
            {/* ================================================== */}
            <footer className="pt-6 border-t-2 border-dashed border-[var(--paper-surface-border)] flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => goToPage(pageIndex - 1)}
                disabled={pageIndex === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl notebook-card font-bold text-sm text-[var(--ink-primary)] hover:border-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                {pageIndex <= 1 ? "الغلاف" : `صفحة ${pageIndex - 1}`}
              </button>

              {/* Page Dots */}
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages + 1 }).map((_, idx) => {
                  const active = idx === pageIndex;
                  const chColor =
                    idx === 0 ? "#334155" : CHAPTERS[idx - 1].tabColor;
                  return (
                    <button
                      key={idx}
                      onClick={() => goToPage(idx)}
                      aria-label={idx === 0 ? "الغلاف" : `صفحة ${idx}`}
                      style={{
                        backgroundColor: active ? chColor : undefined,
                      }}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        active ? "w-7" : "w-2.5 bg-slate-400/40 hover:bg-slate-400"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                onClick={() => goToPage(pageIndex + 1)}
                disabled={pageIndex === totalPages}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {pageIndex === totalPages
                  ? "آخر صفحة ✓"
                  : `التالي: ${CHAPTERS[pageIndex].tabLabel}`}
                <ChevronLeft className="w-4 h-4" />
              </button>
            </footer>
          </div>
        </main>

        {/* Left Side: Colored Index Divider Tabs (Desktop فواصل الكشكول) */}
        <aside
          aria-label="فواصل صفحات الكشكول"
          className="hidden lg:flex flex-col gap-2 pt-8 -mr-1.5 z-20 shrink-0 w-36"
        >
          <button
            onClick={() => goToPage(0)}
            className={`text-right px-3.5 py-2.5 rounded-l-2xl text-xs font-extrabold border-2 border-r-0 transition-all cursor-pointer flex items-center gap-2 ${
              pageIndex === 0
                ? "bg-slate-800 text-white border-slate-800 -translate-x-2 shadow-lg"
                : "notebook-card text-[var(--ink-secondary)] hover:-translate-x-1"
            }`}
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>الغلاف</span>
          </button>

          {CHAPTERS.map((ch) => {
            const active = pageIndex === ch.pageNumber;
            return (
              <button
                key={ch.id}
                onClick={() => goToPage(ch.pageNumber)}
                style={{
                  backgroundColor: ch.tabColor,
                  color: ch.tabTextColor,
                  borderColor: ch.tabColor,
                }}
                className={`text-right px-3.5 py-2.5 rounded-l-2xl text-xs font-extrabold border-2 border-r-0 transition-all cursor-pointer shadow-sm ${
                  active
                    ? "-translate-x-3 shadow-lg scale-[1.03] ring-2 ring-white/60"
                    : "opacity-85 hover:opacity-100 hover:-translate-x-1.5"
                }`}
              >
                <div className="truncate">{ch.tabLabel}</div>
                <div className="text-[10px] opacity-85 font-medium truncate">
                  {ch.sheetRef}
                </div>
              </button>
            );
          })}
        </aside>
      </div>
    </div>
  );
}

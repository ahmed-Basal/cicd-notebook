"use client";

import React, { useState } from "react";
import { Check, Copy, Layers, Server } from "lucide-react";
import type { StackExample } from "@/types/notebook";

interface StackComparisonProps {
  frontend: StackExample;
  backend: StackExample;
}

export default function StackComparison({
  frontend,
  backend,
}: StackComparisonProps) {
  const [activeTab, setActiveTab] = useState<"frontend" | "backend">("frontend");
  const [copied, setCopied] = useState(false);

  const current = activeTab === "frontend" ? frontend : backend;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.yaml);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/35 text-sm">
              ⚡
            </span>
            الاستخدام الحقيقي: Frontend vs Backend
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            بدّل بين التابين وشوف نفس المفهوم بيتطبق إزاي في مشروع فرونت إند ومشروع باك إند
          </p>
        </div>

        {/* Toggle Pills */}
        <div className="inline-flex p-1 rounded-xl notebook-card gap-1">
          <button
            onClick={() => {
              setActiveTab("frontend");
              setCopied(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "frontend"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-[var(--ink-secondary)] hover:bg-slate-500/10"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Frontend (React / Next)
          </button>
          <button
            onClick={() => {
              setActiveTab("backend");
              setCopied(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "backend"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-[var(--ink-secondary)] hover:bg-slate-500/10"
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            Backend (Node / API)
          </button>
        </div>
      </div>

      {/* Active Stack Card */}
      <div
        className={`notebook-card rounded-2xl p-4 sm:p-5 space-y-4 border-t-4 transition-colors ${
          activeTab === "frontend"
            ? "border-t-blue-500"
            : "border-t-emerald-500"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-heading text-base font-bold text-[var(--ink-primary)]">
            {current.title}
          </h4>
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ltr ${
              activeTab === "frontend"
                ? "bg-blue-500/15 text-[var(--ink-blue)]"
                : "bg-emerald-500/15 text-[var(--ink-green)]"
            }`}
          >
            {current.stackLabel}
          </span>
        </div>

        <p className="text-sm leading-7 text-[var(--ink-secondary)]">
          {current.scenario}
        </p>

        <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-primary)]">
          {current.stepsSummary.map((step, i) => (
            <li
              key={i}
              className="flex items-start gap-2 leading-6 bg-slate-500/5 px-3 py-1.5 rounded-lg"
            >
              <span className="mt-0.5 font-bold text-[var(--ink-blue)]">✦</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>

        {/* YAML Snippet */}
        <div
          className="rounded-xl overflow-hidden border"
          style={{
            backgroundColor: "var(--code-bg)",
            borderColor: "var(--code-border)",
          }}
        >
          <div
            className="px-3.5 py-2 flex items-center justify-between text-xs font-code text-slate-300 border-b"
            style={{
              backgroundColor: "var(--code-header)",
              borderColor: "var(--code-border)",
            }}
          >
            <span className="ltr text-sky-400">
              .github/workflows/{activeTab}-pipeline.yml
            </span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-xs transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  تم النسخ
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  نسخ الكود
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-xs sm:text-[13px] font-code leading-6 text-slate-100 overflow-x-auto ltr">
            <code>{current.yaml}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

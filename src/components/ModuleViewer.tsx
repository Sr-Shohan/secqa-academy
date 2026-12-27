'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  HelpCircle,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { SecurityModule } from '@/types/security';
import { CopyButton } from '@/components/CopyButton';
import { loadProgress, toggleModuleCompleted } from '@/lib/progress';

interface ModuleViewerProps {
  moduleData: SecurityModule;
}

export function ModuleViewer({ moduleData }: ModuleViewerProps) {
  const [completed, setCompleted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    const p = loadProgress();
    setCompleted(p.completedModules.includes(moduleData.slug));
    setSelectedOption(null);
  }, [moduleData.slug]);

  const handleToggleComplete = () => {
    const next = toggleModuleCompleted(moduleData.slug);
    setCompleted(next.completedModules.includes(moduleData.slug));
  };

  const currentIdx = SECURITY_MODULES.findIndex((m) => m.slug === moduleData.slug);
  const prevModule = currentIdx > 0 ? SECURITY_MODULES[currentIdx - 1] : null;
  const nextModule =
    currentIdx < SECURITY_MODULES.length - 1 ? SECURITY_MODULES[currentIdx + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Curriculum Outline */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-4">
            <h2 className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Learning Path
            </h2>
            <nav className="space-y-1">
              {SECURITY_MODULES.map((m) => {
                const active = m.slug === moduleData.slug;
                return (
                  <Link
                    key={m.slug}
                    href={`/learn/${m.slug}`}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <span className="font-mono text-[11px] opacity-70">
                      {String(m.id).padStart(2, '0')}
                    </span>
                    <span className="truncate">{m.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-8">
          {/* Header Card */}
          <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0D1528] to-[#090E1B] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-emerald-300 mr-2"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  All Modules
                </Link>
                <span className="rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-mono text-emerald-300">
                  Module {String(moduleData.id).padStart(2, '0')}
                </span>
                <span className="rounded-md bg-slate-800 border border-slate-700 px-2.5 py-0.5 text-xs text-slate-300">
                  {moduleData.level}
                </span>
                <span className="rounded-md bg-slate-900 border border-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-400">
                  {moduleData.owaspRef}
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleComplete}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  completed
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-emerald-500/50'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {completed ? 'Completed' : 'Mark as Completed'}
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {moduleData.title}
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base">{moduleData.subtitle}</p>

            {moduleData.playgroundLab && (
              <div className="mt-5">
                <Link
                  href={`/playground?lab=${moduleData.playgroundLab}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
                >
                  <Terminal className="h-4 w-4" />
                  Practice This in the Interactive Playground
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* What it is & Why QA cares */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-2">
                What Is It?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{moduleData.whatItIs}</p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-2">
                Why QA Engineers Care
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{moduleData.whyQaCares}</p>
            </div>
          </div>

          {/* Step-by-Step How to Test */}
          <section className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-5">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              How to Test This Step-by-Step
            </h2>
            <div className="space-y-4">
              {moduleData.howToTest.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800/80 bg-[#070B16] p-4"
                >
                  <h3 className="text-sm font-semibold text-emerald-300">{item.step}</h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                  {item.example && (
                    <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-cyan-300">
                      {item.example}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Ready-to-Use QA Test Cases */}
          <section className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-5">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              QA Test Cases to Add to Your Suite
            </h2>
            <div className="space-y-4">
              {moduleData.qaTestCases.map((tc) => (
                <div
                  key={tc.id}
                  className="rounded-xl border border-slate-800 bg-[#070B16] p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                      {tc.id}
                    </span>
                    <h3 className="text-sm font-semibold text-white">{tc.title}</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg bg-slate-900/80 p-2.5 border border-slate-800/80">
                      <span className="block font-semibold text-slate-400 mb-1">Test Input</span>
                      <span className="font-mono text-slate-200 break-all">{tc.input}</span>
                    </div>
                    <div className="rounded-lg bg-emerald-950/20 p-2.5 border border-emerald-500/20">
                      <span className="block font-semibold text-emerald-400 mb-1">
                        Expected (Secure)
                      </span>
                      <span className="text-slate-200">{tc.expectedSecure}</span>
                    </div>
                    <div className="rounded-lg bg-rose-950/20 p-2.5 border border-rose-500/20">
                      <span className="block font-semibold text-rose-400 mb-1">
                        Red Flag (Bug!)
                      </span>
                      <span className="text-slate-200">{tc.redFlag}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Copyable Payloads */}
          <section className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
              <Code2 className="h-5 w-5 text-cyan-400" />
              Quick Payloads & Probes
            </h2>
            <div className="space-y-3">
              {moduleData.payloads.map((p, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-800 bg-[#070B16] p-4 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-200">{p.label}</span>
                    <CopyButton text={p.value} label="Copy Payload" />
                  </div>
                  <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-xs text-emerald-300 border border-slate-800/80">
                    {p.value}
                  </pre>
                  <p className="text-xs text-slate-400">{p.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How Developers Fix It */}
          <section className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-2">
              <Wrench className="h-5 w-5 text-emerald-400" />
              How Developers Fix It
            </h2>
            <p className="text-sm text-slate-300 mb-4">{moduleData.devFix.summary}</p>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4">
                <div className="text-xs font-semibold text-rose-400 mb-2">
                  Vulnerable Pattern
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-rose-200/90 leading-relaxed">
                  {moduleData.devFix.vulnerableCode}
                </pre>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-4">
                <div className="text-xs font-semibold text-emerald-400 mb-2">
                  Secure Pattern
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-emerald-200/90 leading-relaxed">
                  {moduleData.devFix.secureCode}
                </pre>
              </div>
            </div>
          </section>

          {/* Quick Knowledge Check Quiz */}
          <section className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
              <HelpCircle className="h-5 w-5 text-cyan-400" />
              Quick Knowledge Check
            </h2>
            <p className="text-sm font-medium text-slate-200 mb-4">{moduleData.quiz.question}</p>
            <div className="space-y-2.5">
              {moduleData.quiz.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === moduleData.quiz.correctIndex;
                let style =
                  'border-slate-800 bg-[#070B16] text-slate-300 hover:border-slate-700';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    style = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                  } else if (isSelected) {
                    style = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOption !== null && (
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs text-slate-300 leading-relaxed">
                <strong className="text-emerald-400">Explanation: </strong>
                {moduleData.quiz.explanation}
              </div>
            )}
          </section>

          {/* Next / Prev Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            {prevModule ? (
              <Link
                href={`/learn/${prevModule.slug}`}
                className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1120] px-4 py-3 text-sm text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>
                  <span className="block text-[11px] text-slate-500">Previous</span>
                  {prevModule.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextModule && (
              <Link
                href={`/learn/${nextModule.slug}`}
                className="flex items-center justify-end gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                <span className="text-right">
                  <span className="block text-[11px] text-emerald-400/80">Next Module</span>
                  {nextModule.title}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

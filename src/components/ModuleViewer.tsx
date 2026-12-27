'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { SecurityModule } from '@/types/security';
import { CopyButton } from '@/components/CopyButton';
import { ConceptExplainer } from '@/components/ConceptExplainer';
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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Minimal Sidebar Index */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500 hover:text-neutral-950 mb-5"
            >
              <ArrowLeft className="h-3 w-3" />
              Index
            </Link>
            <nav className="space-y-1 border-l border-neutral-200 pl-3">
              {SECURITY_MODULES.map((m) => {
                const active = m.slug === moduleData.slug;
                return (
                  <Link
                    key={m.slug}
                    href={`/learn/${m.slug}`}
                    className={`flex items-baseline gap-2 py-1 text-xs transition-colors ${
                      active
                        ? 'text-neutral-950 font-semibold'
                        : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${active ? 'text-orange-600' : 'text-neutral-400'}`}>
                      {String(m.id).padStart(2, '0')}
                    </span>
                    <span className="truncate">{m.title}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Editorial Reading Column */}
        <article className="lg:col-span-9 space-y-12">
          <header className="border-b border-neutral-200 pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-500">
                <span className="text-orange-600 font-semibold">
                  MODULE {String(moduleData.id).padStart(2, '0')}
                </span>
                <span>/</span>
                <span>{moduleData.level}</span>
                <span>/</span>
                <span>{moduleData.owaspRef}</span>
              </div>

              <button
                type="button"
                onClick={handleToggleComplete}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  completed
                    ? 'bg-neutral-950 text-white'
                    : 'border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {completed ? 'Completed' : 'Mark Complete'}
              </button>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-neutral-950 leading-tight">
              {moduleData.title}
            </h1>
            <p className="mt-3 text-base text-neutral-600 leading-relaxed">{moduleData.subtitle}</p>

            {moduleData.playgroundLab && (
              <div className="mt-6">
                <Link
                  href={`/playground?lab=${moduleData.playgroundLab}`}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-950 bg-white px-3.5 py-2 text-xs font-medium text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
                >
                  Open Interactive Lab
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </header>

          {/* Interactive Analogy & Attack Flow */}
          <ConceptExplainer slug={moduleData.slug} />

          {/* Concept & QA Relevance */}
          <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
                01 / Concept
              </h2>
              <p className="text-sm text-neutral-800 leading-relaxed">{moduleData.whatItIs}</p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-orange-600 mb-2">
                02 / Why QA Cares
              </h2>
              <p className="text-sm text-neutral-800 leading-relaxed">{moduleData.whyQaCares}</p>
            </div>
          </section>

          {/* Step-by-Step Procedure */}
          <section className="border-t border-neutral-200 pt-8 space-y-5">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
              How to Test Step-by-Step
            </h2>
            <div className="divide-y divide-neutral-200 border-t border-neutral-200">
              {moduleData.howToTest.map((item, idx) => (
                <div key={idx} className="py-4 space-y-2">
                  <h3 className="text-sm font-semibold text-neutral-950">{item.step}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
                  {item.example && (
                    <pre className="overflow-x-auto rounded-md bg-[#141416] px-3.5 py-2.5 font-mono text-xs text-neutral-200">
                      {item.example}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* QA Test Cases */}
          <section className="border-t border-neutral-200 pt-8 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
              QA Test Cases
            </h2>
            <div className="space-y-4">
              {moduleData.qaTestCases.map((tc) => (
                <div key={tc.id} className="rounded-lg border border-neutral-200 bg-white p-5 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-orange-600">{tc.id}</span>
                    <h3 className="text-sm font-semibold text-neutral-950">{tc.title}</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs pt-1">
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-neutral-400 mb-1">
                        Input
                      </span>
                      <span className="font-mono text-neutral-800 break-all">{tc.input}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-neutral-400 mb-1">
                        Expected (Secure)
                      </span>
                      <span className="text-neutral-700">{tc.expectedSecure}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-orange-600 mb-1">
                        Red Flag (Bug)
                      </span>
                      <span className="text-neutral-800">{tc.redFlag}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Payloads */}
          <section className="border-t border-neutral-200 pt-8 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
              Payloads &amp; Probes
            </h2>
            <div className="space-y-3">
              {moduleData.payloads.map((p, i) => (
                <div key={i} className="rounded-lg border border-neutral-200 bg-white p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-neutral-900">{p.label}</span>
                    <CopyButton text={p.value} />
                  </div>
                  <pre className="overflow-x-auto rounded-md bg-[#141416] p-3 font-mono text-xs text-neutral-100">
                    {p.value}
                  </pre>
                  <p className="text-xs text-neutral-500">{p.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Remediation */}
          <section className="border-t border-neutral-200 pt-8 space-y-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
                Developer Remediation
              </h2>
              <p className="mt-1 text-sm text-neutral-600">{moduleData.devFix.summary}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-neutral-200 bg-[#141416] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-orange-400 mb-2">
                  Vulnerable
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-neutral-300 leading-relaxed">
                  {moduleData.devFix.vulnerableCode}
                </pre>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-[#141416] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-2">
                  Secure
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-neutral-100 leading-relaxed">
                  {moduleData.devFix.secureCode}
                </pre>
              </div>
            </div>
          </section>

          {/* Knowledge Check */}
          <section className="border-t border-neutral-200 pt-8 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
              Quick Check
            </h2>
            <p className="text-sm font-medium text-neutral-800">{moduleData.quiz.question}</p>
            <div className="space-y-2">
              {moduleData.quiz.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === moduleData.quiz.correctIndex;
                let style = 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900';
                if (selectedOption !== null) {
                  if (isCorrect) style = 'border-neutral-950 bg-neutral-950 text-white';
                  else if (isSelected) style = 'border-orange-600 bg-orange-50 text-orange-900';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left rounded-md border px-4 py-3 text-sm transition-colors cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOption !== null && (
              <p className="rounded-md border border-neutral-200 bg-white p-4 text-xs text-neutral-700 leading-relaxed">
                <strong className="text-neutral-950">Note: </strong>
                {moduleData.quiz.explanation}
              </p>
            )}
          </section>

          {/* Footer Pagination */}
          <nav className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-neutral-200 pt-8">
            {prevModule ? (
              <Link
                href={`/learn/${prevModule.slug}`}
                className="flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-950"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>
                  <span className="block font-mono text-[10px] uppercase text-neutral-400">Previous</span>
                  {prevModule.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextModule && (
              <Link
                href={`/learn/${nextModule.slug}`}
                className="flex items-center justify-end gap-2 text-sm font-medium text-neutral-950 hover:text-orange-600"
              >
                <span className="text-right">
                  <span className="block font-mono text-[10px] uppercase text-neutral-400">Next</span>
                  {nextModule.title}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}

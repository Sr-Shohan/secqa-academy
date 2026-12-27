'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { SecurityModule } from '@/types/security';
import { CopyButton } from '@/components/CopyButton';
import { ConceptExplainer } from '@/components/ConceptExplainer';
import { SecurityDiagram } from '@/components/SecurityDiagram';
import { MODULE_DIAGRAMS } from '@/data/diagrams';
import { loadProgress, toggleModuleCompleted } from '@/lib/progress';

interface ModuleViewerProps {
  moduleData: SecurityModule;
}

const IN_PAGE_LINKS = [
  { href: '#analogy', label: 'Analogy' },
  { href: '#steps', label: 'How to Test' },
  { href: '#test-cases', label: 'Test Cases' },
  { href: '#payloads', label: 'Payloads' },
  { href: '#remediation', label: 'Fix' },
  { href: '#quiz', label: 'Check' },
];

export function ModuleViewer({ moduleData }: ModuleViewerProps) {
  const router = useRouter();
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [readPct, setReadPct] = useState(0);

  useEffect(() => {
    setCompletedSlugs(loadProgress().completedModules);
    setSelectedOption(null);
  }, [moduleData.slug]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadPct(0);
        return;
      }
      setReadPct(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [moduleData.slug]);

  const completed = completedSlugs.includes(moduleData.slug);

  const handleToggleComplete = () => {
    const next = toggleModuleCompleted(moduleData.slug);
    setCompletedSlugs(next.completedModules);
  };

  const currentIdx = SECURITY_MODULES.findIndex((m) => m.slug === moduleData.slug);
  const prevModule = currentIdx > 0 ? SECURITY_MODULES[currentIdx - 1] : null;
  const nextModule =
    currentIdx < SECURITY_MODULES.length - 1 ? SECURITY_MODULES[currentIdx + 1] : null;

  return (
    <>
      {/* Subtle reading progress bar pinned cleanly to top edge */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-orange-600 transition-[width] duration-150"
          style={{ width: `${readPct}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12 sm:px-6">
        {/* Mobile Quick Module Switcher */}
        <div className="lg:hidden mb-6">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-400 mb-1.5">
            Jump to Module
          </label>
          <select
            value={moduleData.slug}
            onChange={(e) => router.push(`/learn/${e.target.value}`)}
            className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950"
          >
            {SECURITY_MODULES.map((m) => (
              <option key={m.slug} value={m.slug}>
                {String(m.id).padStart(2, '0')} — {m.title}
                {completedSlugs.includes(m.slug) ? ' ✓' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Minimal Sidebar Index with Live Completion Marks */}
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
                  const done = completedSlugs.includes(m.slug);
                  return (
                    <Link
                      key={m.slug}
                      href={`/learn/${m.slug}`}
                      className={`flex items-center justify-between gap-2 py-1 text-xs transition-colors ${
                        active
                          ? 'text-neutral-950 font-semibold'
                          : 'text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      <span className="flex items-baseline gap-2 min-w-0">
                        <span
                          className={`font-mono text-[10px] shrink-0 ${
                            active ? 'text-orange-600' : 'text-neutral-400'
                          }`}
                        >
                          {String(m.id).padStart(2, '0')}
                        </span>
                        <span className="truncate">{m.title}</span>
                      </span>
                      {done && <Check className="h-3 w-3 text-neutral-950 shrink-0" />}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Editorial Reading Column */}
          <article className="lg:col-span-9 space-y-12">
            <header className="border-b border-neutral-200 pb-7">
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

              <h1 className="text-[28px] sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
                {moduleData.title}
              </h1>
              <p className="mt-3 text-[15px] sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
                {moduleData.subtitle}
              </p>

              {/* In-page quick anchors + Playground CTA */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-neutral-500 w-full sm:w-auto pb-1 sm:pb-0">
                  {IN_PAGE_LINKS.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="shrink-0 whitespace-nowrap hover:text-neutral-950 underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>

                {moduleData.playgroundLab && (
                  <Link
                    href={`/playground?lab=${moduleData.playgroundLab}`}
                    className="inline-flex items-center gap-2 rounded-md border border-neutral-950 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
                  >
                    Open Interactive Lab
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </header>

            {/* Interactive Analogy & Attack Flow */}
            <div id="analogy" className="scroll-mt-24 space-y-6">
              {MODULE_DIAGRAMS[moduleData.slug] && (
                <SecurityDiagram spec={MODULE_DIAGRAMS[moduleData.slug]} />
              )}
              <ConceptExplainer slug={moduleData.slug} />
            </div>

            {/* Concept & QA Relevance */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 rounded-xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6">
              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  01 / Concept
                </h2>
                <p className="text-[15px] text-zinc-800 prose-measure">{moduleData.whatItIs}</p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-orange-600 mb-2">
                  02 / Why QA Cares
                </h2>
                <p className="text-[15px] text-zinc-800 prose-measure">{moduleData.whyQaCares}</p>
              </div>
            </section>

            {/* Step-by-Step Procedure */}
            <section id="steps" className="scroll-mt-24 border-t border-neutral-200 pt-10 space-y-5">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-neutral-950">
                How to Test Step-by-Step
              </h2>
              <div className="divide-y divide-neutral-200 border-t border-neutral-200">
                {moduleData.howToTest.map((item, idx) => (
                  <div key={idx} className="py-5 space-y-2.5">
                    <h3 className="text-[15px] font-semibold text-neutral-950">{item.step}</h3>
                    <p className="text-[15px] text-neutral-600 prose-measure">{item.detail}</p>
                    {item.example && (
                      <pre className="whitespace-pre-wrap break-words rounded-md bg-[#141416] px-4 py-3 font-mono text-xs text-neutral-200 leading-relaxed">
                        {item.example}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* QA Test Cases */}
            <section id="test-cases" className="scroll-mt-24 border-t border-neutral-200 pt-8 space-y-4">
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
            <section id="payloads" className="scroll-mt-24 border-t border-neutral-200 pt-8 space-y-4">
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
            <section id="remediation" className="scroll-mt-24 border-t border-neutral-200 pt-8 space-y-4">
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
            <section id="quiz" className="scroll-mt-24 border-t border-neutral-200 pt-8 space-y-4">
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
    </>
  );
}

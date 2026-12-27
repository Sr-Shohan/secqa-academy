'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, RotateCcw, Search } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { MODULE_CONCEPTS } from '@/data/concepts';
import { QA_CHECKLIST_ITEMS } from '@/data/checklist';
import { DifficultyLevel, ModuleCategory } from '@/types/security';
import { loadProgress, SecQaProgress, toggleModuleCompleted } from '@/lib/progress';

const CATEGORIES: Array<'All' | ModuleCategory> = [
  'All',
  'Foundations',
  'Auth & Access',
  'Injection & XSS',
  'API & Logic',
  'Config & Ops',
  'CEH & Bug Bounty',
];

const LEVELS: Array<'All' | DifficultyLevel> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ModuleCategory>('All');
  const [selectedLevel, setSelectedLevel] = useState<'All' | DifficultyLevel>('All');
  const [labsOnly, setLabsOnly] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [progress, setProgress] = useState<SecQaProgress>({
    completedModules: [],
    solvedLabs: [],
    checkedItems: [],
  });

  useEffect(() => {
    setProgress(loadProgress());
    const handler = () => setProgress(loadProgress());
    window.addEventListener('secqa-progress-updated', handler);
    return () => window.removeEventListener('secqa-progress-updated', handler);
  }, []);

  const filteredModules = useMemo(() => {
    return SECURITY_MODULES.filter((mod) => {
      const matchCat = selectedCategory === 'All' || mod.category === selectedCategory;
      const matchLevel = selectedLevel === 'All' || mod.level === selectedLevel;
      const matchLab = !labsOnly || Boolean(mod.playgroundLab);
      const matchHidden = !hideCompleted || !progress.completedModules.includes(mod.slug);
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.owaspRef.toLowerCase().includes(q);
      return matchCat && matchLevel && matchLab && matchHidden && matchQuery;
    });
  }, [selectedCategory, selectedLevel, labsOnly, hideCompleted, query, progress.completedModules]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedLevel !== 'All' ||
    labsOnly ||
    hideCompleted ||
    query.trim().length > 0;

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedLevel('All');
    setLabsOnly(false);
    setHideCompleted(false);
    setQuery('');
  };

  const handleToggleDone = (slug: string) => {
    setProgress(toggleModuleCompleted(slug));
  };

  const modPct = Math.round((progress.completedModules.length / SECURITY_MODULES.length) * 100);
  const labPct = Math.round((progress.solvedLabs.length / 9) * 100);
  const chkPct = Math.round((progress.checkedItems.length / QA_CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Editorial Hero */}
      <section className="pt-10 pb-10 sm:pt-24 sm:pb-16">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Application Security Field Manual &middot; QA / CEH / Bug Bounty
        </p>

        <h1 className="mt-4 sm:mt-5 max-w-3xl text-[32px] font-semibold tracking-[-0.035em] text-neutral-950 sm:text-5xl lg:text-[56px] leading-[1.08]">
          Test web applications like a security engineer.
        </h1>

        <p className="mt-4 sm:mt-5 max-w-2xl text-[15px] sm:text-lg text-neutral-600 leading-relaxed font-normal">
          A stripped-down, practical curriculum for QA engineers. Every vulnerability explained plainly, paired with step-by-step test cases, an interactive Burp Suite guide, and nine in-browser labs.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {(() => {
            const nextMod =
              SECURITY_MODULES.find((m) => !progress.completedModules.includes(m.slug)) ??
              SECURITY_MODULES[0];
            const isResume = progress.completedModules.length > 0;
            return (
              <Link
                href={`/learn/${nextMod.slug}`}
                className="inline-flex items-center gap-2 rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 active:scale-[0.99] transition-all"
              >
                {isResume
                  ? `Continue Module ${String(nextMod.id).padStart(2, '0')}`
                  : 'Start Module 01'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            );
          })()}

          <Link
            href="/playground"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 hover:border-neutral-900 active:scale-[0.99] transition-all"
          >
            Open Playground
          </Link>

          <Link
            href="/burp-suite"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-neutral-600 hover:text-neutral-950 transition-colors"
          >
            Burp Suite Guide &rarr;
          </Link>
        </div>
      </section>

      {/* Hairline Telemetry Strip with Interactive Progress Bars */}
      <section className="grid grid-cols-2 sm:grid-cols-4 border-y border-neutral-200 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
        <div className="py-5 pr-4 sm:pr-6">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            <span>Modules</span>
            <span className="tabular-nums text-neutral-600">{modPct}%</span>
          </div>
          <span className="mt-1 block font-mono tabular-nums text-xl font-semibold text-neutral-950">
            {progress.completedModules.length}
            <span className="text-neutral-400 font-normal">/{SECURITY_MODULES.length}</span>
          </span>
          <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-neutral-950 transition-all duration-300"
              style={{ width: `${modPct}%` }}
            />
          </div>
        </div>

        <Link href="/playground" className="py-5 pl-4 sm:px-6 group">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            <span>Interactive Labs</span>
            <span className="tabular-nums text-neutral-600">{labPct}%</span>
          </div>
          <span className="mt-1 block font-mono tabular-nums text-xl font-semibold text-neutral-950">
            {progress.solvedLabs.length}
            <span className="text-neutral-400 font-normal">/9</span>
          </span>
          <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-orange-600 transition-all duration-300"
              style={{ width: `${labPct}%` }}
            />
          </div>
        </Link>

        <Link href="/checklist" className="py-5 pr-4 sm:px-6 group">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            <span>Release Checklist</span>
            <span className="tabular-nums text-neutral-600">{chkPct}%</span>
          </div>
          <span className="mt-1 block font-mono tabular-nums text-xl font-semibold text-neutral-950">
            {progress.checkedItems.length}
            <span className="text-neutral-400 font-normal">/{QA_CHECKLIST_ITEMS.length}</span>
          </span>
          <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-neutral-950 transition-all duration-300"
              style={{ width: `${chkPct}%` }}
            />
          </div>
        </Link>

        <Link href="/burp-suite" className="py-5 pl-4 sm:pl-6 group flex flex-col justify-between">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            Field Tools
          </span>
          <span className="mt-1 block font-mono text-sm font-medium text-neutral-900">
            Burp &middot; CVSS &middot; Payloads
          </span>
          <span className="mt-2.5 font-mono text-[11px] text-neutral-500 group-hover:text-orange-600 transition-colors">
            Launch simulator &rarr;
          </span>
        </Link>
      </section>

      {/* Curriculum Index */}
      <section className="py-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
              Curriculum Index
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Click the circle to mark done, or expand <span className="font-mono text-xs text-neutral-700">Preview</span> to inspect the analogy before reading.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics, OWASP, CEH..."
              className="w-full border-b border-neutral-300 bg-transparent py-1.5 pl-6 pr-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
            />
          </div>
        </div>

        {/* Minimal Category Tabs (swipeable row on mobile) */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-x-5 gap-y-2 border-b border-neutral-200 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 whitespace-nowrap text-xs transition-colors cursor-pointer py-0.5 ${
                selectedCategory === cat
                  ? 'font-semibold text-neutral-950 underline decoration-orange-600 decoration-2 underline-offset-[13px]'
                  : 'text-neutral-500 hover:text-neutral-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Interactive Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-3 border-b border-neutral-200 text-xs">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                  selectedLevel === lvl
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-300 bg-white text-neutral-600 hover:border-neutral-950'
                }`}
              >
                {lvl === 'All' ? 'All Levels' : lvl}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLabsOnly((prev) => !prev)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                labsOnly
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-neutral-300 bg-white text-neutral-600 hover:border-orange-600 hover:text-orange-600'
              }`}
            >
              Has Lab
            </button>

            <button
              type="button"
              onClick={() => setHideCompleted((prev) => !prev)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                hideCompleted
                  ? 'border-neutral-950 bg-neutral-950 text-white'
                  : 'border-neutral-300 bg-white text-neutral-600 hover:border-neutral-950'
              }`}
            >
              Unread Only
            </button>
          </div>

          <div className="flex items-center gap-3 font-mono tabular-nums text-[11px] text-neutral-500">
            <span>
              {filteredModules.length} of {SECURITY_MODULES.length} shown
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-orange-600 hover:text-neutral-950 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Hairline Architectural List with Inline Quick Preview & Checkoff */}
        {filteredModules.length === 0 ? (
          <div className="py-16 text-center border-b border-neutral-200 space-y-3">
            <p className="text-sm text-neutral-600">No modules match your current filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-md border border-neutral-950 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-neutral-200 border-b border-neutral-200">
            {filteredModules.map((mod) => {
              const isDone = progress.completedModules.includes(mod.slug);
              const isExpanded = expandedSlug === mod.slug;
              const concept = MODULE_CONCEPTS[mod.slug];

              return (
                <div
                  key={mod.slug}
                  className={`transition-colors ${isExpanded ? 'bg-white' : 'hover:bg-white/80'}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 py-5 px-3 -mx-3 rounded-lg">
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      {/* Quick Completion Toggle */}
                      <button
                        type="button"
                        onClick={() => handleToggleDone(mod.slug)}
                        aria-label={isDone ? 'Mark module incomplete' : 'Mark module complete'}
                        className={`mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                          isDone
                            ? 'border-neutral-950 bg-neutral-950 text-white'
                            : 'border-neutral-300 bg-white hover:border-neutral-950'
                        }`}
                      >
                        {isDone && <Check className="h-3 w-3" />}
                      </button>

                      <span className="font-mono tabular-nums text-xs text-neutral-400 pt-1 shrink-0 w-6">
                        {String(mod.id).padStart(2, '0')}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <Link
                            href={`/learn/${mod.slug}`}
                            className={`text-[15px] sm:text-base font-semibold tracking-[-0.015em] transition-colors ${
                              isDone
                                ? 'text-neutral-500 hover:text-neutral-950'
                                : 'text-neutral-950 hover:text-orange-600'
                            }`}
                          >
                            {mod.title}
                          </Link>
                          {mod.playgroundLab && (
                            <Link
                              href={`/playground?lab=${mod.playgroundLab}`}
                              className="font-mono text-[10px] uppercase tracking-wider text-orange-600 border border-orange-600/30 bg-orange-50/50 hover:bg-orange-600 hover:text-white px-1.5 py-0.5 rounded transition-colors"
                            >
                              Lab
                            </Link>
                          )}
                        </div>
                        <p className="mt-1 text-[13px] sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                          {mod.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 pl-9 sm:pl-0 sm:pt-1 shrink-0 font-mono tabular-nums text-[11px] text-neutral-400">
                      <span className="hidden lg:inline">{mod.owaspRef}</span>
                      <span>{mod.level}</span>
                      <span>{mod.estimatedTime}</span>
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isExpanded ? null : mod.slug)}
                        className="inline-flex items-center gap-1 rounded border border-neutral-200 bg-[#f8f8f6] px-2.5 py-1 text-[10px] font-medium text-neutral-600 hover:border-neutral-950 hover:text-neutral-950 transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Hide <ChevronUp className="h-3 w-3" />
                          </>
                        ) : (
                          <>
                            Preview <ChevronDown className="h-3 w-3" />
                          </>
                        )}
                      </button>
                      <Link
                        href={`/learn/${mod.slug}`}
                        aria-label={`Open ${mod.title}`}
                        className="text-neutral-400 hover:text-neutral-950 transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Expandable Quick-Peek Preview */}
                  {isExpanded && concept && (
                    <div className="pb-5 px-3 sm:pl-20 sm:pr-4">
                      <div className="rounded-lg border border-neutral-200 bg-[#f8f8f6] p-4 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="max-w-2xl space-y-1">
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-orange-600">
                              Analogy &middot; {concept.analogyTitle}
                            </span>
                            <p className="text-sm text-neutral-800 leading-relaxed">
                              &ldquo;{concept.analogy}&rdquo;
                            </p>
                          </div>
                          <span className="font-mono text-[10px] text-neutral-500">
                            {mod.howToTest.length} steps &middot; {mod.qaTestCases.length} test cases
                          </span>
                        </div>

                        <p className="text-xs text-neutral-600">
                          <strong className="font-mono text-[10px] uppercase tracking-wider text-neutral-950 mr-1.5">
                            QA Rule:
                          </strong>
                          {concept.qaRuleOfThumb}
                        </p>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <Link
                            href={`/learn/${mod.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 transition-colors"
                          >
                            Read Module
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                          {mod.playgroundLab && (
                            <Link
                              href={`/playground?lab=${mod.playgroundLab}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-900 hover:border-neutral-950 transition-colors"
                            >
                              Try Interactive Lab
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

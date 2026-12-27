'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { QA_CHECKLIST_ITEMS } from '@/data/checklist';
import { ModuleCategory } from '@/types/security';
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

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ModuleCategory>('All');
  const [labsOnly, setLabsOnly] = useState(false);
  const [query, setQuery] = useState('');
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
      const matchLab = !labsOnly || Boolean(mod.playgroundLab);
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.owaspRef.toLowerCase().includes(q);
      return matchCat && matchLab && matchQuery;
    });
  }, [selectedCategory, labsOnly, query]);

  const handleToggleDone = (slug: string) => {
    setProgress(toggleModuleCompleted(slug));
  };

  const nextMod =
    SECURITY_MODULES.find((m) => !progress.completedModules.includes(m.slug)) ??
    SECURITY_MODULES[0];
  const isResume = progress.completedModules.length > 0;

  const modPct = Math.round((progress.completedModules.length / SECURITY_MODULES.length) * 100);
  const labPct = Math.round((progress.solvedLabs.length / 9) * 100);
  const chkPct = Math.round((progress.checkedItems.length / QA_CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Crisp Editorial Hero */}
      <section className="pt-12 pb-12 sm:pt-20 sm:pb-16">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-orange-600">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
          AppSec Field Manual &middot; QA / CEH / Bug Bounty
        </p>

        <h1 className="mt-4 max-w-3xl text-[34px] font-bold tracking-[-0.035em] text-zinc-950 sm:text-5xl lg:text-[54px] leading-[1.08]">
          Test web apps like a security engineer.
        </h1>

        <p className="mt-4 max-w-xl text-base sm:text-[17px] text-zinc-600 leading-relaxed">
          Plain-English guides, animated attack flows, an interactive Burp Suite manual, and nine safe browser labs built for QA engineers.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={`/learn/${nextMod.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
          >
            {isResume
              ? `Continue Module ${String(nextMod.id).padStart(2, '0')}`
              : 'Start Module 01'}
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/playground"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 hover:border-zinc-950 transition-colors"
          >
            Open Playground
          </Link>

          <Link
            href="/burp-suite"
            className="px-2 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Burp Suite Guide &rarr;
          </Link>
        </div>
      </section>

      {/* Clean 4-Card Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-600">
            <span>Modules</span>
            <span className="font-mono tabular-nums text-[11px] text-zinc-500">{modPct}%</span>
          </div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-zinc-950">
            {progress.completedModules.length}
            <span className="text-base font-normal text-zinc-400">/{SECURITY_MODULES.length}</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-200">
            <div className="h-full bg-zinc-950 transition-all duration-300" style={{ width: `${modPct}%` }} />
          </div>
        </div>

        <Link
          href="/playground"
          className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 hover:border-zinc-400 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-medium text-zinc-600">
            <span>Labs Solved</span>
            <span className="font-mono tabular-nums text-[11px] text-zinc-500">{labPct}%</span>
          </div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-zinc-950">
            {progress.solvedLabs.length}
            <span className="text-base font-normal text-zinc-400">/9</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-200">
            <div className="h-full bg-orange-600 transition-all duration-300" style={{ width: `${labPct}%` }} />
          </div>
        </Link>

        <Link
          href="/checklist"
          className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 hover:border-zinc-400 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-medium text-zinc-600">
            <span>Checklist</span>
            <span className="font-mono tabular-nums text-[11px] text-zinc-500">{chkPct}%</span>
          </div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-zinc-950">
            {progress.checkedItems.length}
            <span className="text-base font-normal text-zinc-400">/{QA_CHECKLIST_ITEMS.length}</span>
          </div>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-200">
            <div className="h-full bg-zinc-950 transition-all duration-300" style={{ width: `${chkPct}%` }} />
          </div>
        </Link>

        <Link
          href="/report-builder"
          className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 hover:border-zinc-400 transition-colors flex flex-col justify-between"
        >
          <span className="text-xs font-medium text-zinc-600">Toolkit</span>
          <div className="mt-1.5 text-sm font-semibold text-zinc-950">
            CVSS &middot; Payloads
          </div>
          <span className="mt-3 font-mono text-[11px] text-orange-600">
            Open tools &rarr;
          </span>
        </Link>
      </section>

      {/* Clean Curriculum Section */}
      <section className="py-14 sm:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-zinc-950">
              Learning Path
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              16 focused modules from security fundamentals to Bug Bounty workflows.
            </p>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules..."
                className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-9 pr-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setLabsOnly((v) => !v)}
              className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                labsOnly
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-950'
              }`}
            >
              Labs
            </button>
          </div>
        </div>

        {/* Single-Row Category Tabs */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-x-5 border-b border-zinc-200 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 mb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 whitespace-nowrap text-xs transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'font-bold text-zinc-950 underline decoration-orange-600 decoration-2 underline-offset-[13px]'
                  : 'font-medium text-zinc-500 hover:text-zinc-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Airy, High-Contrast Module List */}
        {filteredModules.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            No modules match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {filteredModules.map((mod) => {
              const isDone = progress.completedModules.includes(mod.slug);
              return (
                <div
                  key={mod.slug}
                  className="group flex items-start gap-3.5 sm:gap-4 py-5 px-2 -mx-2 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleDone(mod.slug)}
                    aria-label={isDone ? 'Mark module incomplete' : 'Mark module complete'}
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      isDone
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-300 bg-white hover:border-zinc-950'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3" />}
                  </button>

                  <Link
                    href={`/learn/${mod.slug}`}
                    className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono tabular-nums text-xs font-medium text-zinc-400">
                          {String(mod.id).padStart(2, '0')}
                        </span>
                        <h3
                          className={`text-[15px] sm:text-base font-semibold tracking-[-0.015em] transition-colors ${
                            isDone
                              ? 'text-zinc-500'
                              : 'text-zinc-950 group-hover:text-orange-600'
                          }`}
                        >
                          {mod.title}
                        </h3>
                        {mod.playgroundLab && (
                          <span className="rounded bg-orange-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-orange-700 border border-orange-200">
                            Lab
                          </span>
                        )}
                      </div>
                      <p className="mt-1 pl-7 text-sm text-zinc-600 leading-relaxed max-w-2xl">
                        {mod.subtitle}
                      </p>
                    </div>

                    <div className="pl-7 sm:pl-0 flex items-center gap-3 shrink-0 font-mono tabular-nums text-xs text-zinc-500">
                      <span>{mod.level}</span>
                      <span className="text-zinc-300">&middot;</span>
                      <span>{mod.estimatedTime}</span>
                      <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { SECURITY_MODULES } from '@/data/curriculum';
import { QA_CHECKLIST_ITEMS } from '@/data/checklist';
import { ModuleCategory } from '@/types/security';
import { loadProgress, SecQaProgress } from '@/lib/progress';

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
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.owaspRef.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Editorial Hero */}
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Application Security Field Manual &middot; QA / CEH / Bug Bounty
        </p>

        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-neutral-950 sm:text-5xl lg:text-[56px] leading-[1.06]">
          Test web applications like a security engineer.
        </h1>

        <p className="mt-5 max-w-2xl text-base sm:text-lg text-neutral-600 leading-relaxed font-normal">
          A stripped-down, practical curriculum for QA engineers. Every vulnerability explained plainly, paired with step-by-step test cases, a Burp Suite field guide, and nine in-browser labs.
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
                className="inline-flex items-center gap-2 rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition-colors"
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
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 hover:border-neutral-900 transition-colors"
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

      {/* Hairline Telemetry Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 border-y border-neutral-200 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
        <div className="py-5 sm:pr-6">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            Modules
          </span>
          <span className="mt-1 block font-mono text-xl font-semibold text-neutral-950">
            {progress.completedModules.length}
            <span className="text-neutral-400 font-normal">/{SECURITY_MODULES.length}</span>
          </span>
        </div>

        <Link href="/playground" className="py-5 sm:px-6 group">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            Interactive Labs
          </span>
          <span className="mt-1 block font-mono text-xl font-semibold text-neutral-950">
            {progress.solvedLabs.length}
            <span className="text-neutral-400 font-normal">/9</span>
          </span>
        </Link>

        <Link href="/checklist" className="py-5 sm:px-6 group">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            Release Checklist
          </span>
          <span className="mt-1 block font-mono text-xl font-semibold text-neutral-950">
            {progress.checkedItems.length}
            <span className="text-neutral-400 font-normal">/{QA_CHECKLIST_ITEMS.length}</span>
          </span>
        </Link>

        <Link href="/burp-suite" className="py-5 sm:pl-6 group">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 group-hover:text-orange-600 transition-colors">
            Field Tools
          </span>
          <span className="mt-1 block font-mono text-sm font-medium text-neutral-900">
            Burp &middot; CVSS &middot; Payloads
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
              Read sequentially from Foundations to Bug Bounty, or filter by domain.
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

        {/* Minimal Category Tabs */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-neutral-200 pb-3 mb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'font-semibold text-neutral-950 underline decoration-orange-600 decoration-2 underline-offset-[13px]'
                  : 'text-neutral-500 hover:text-neutral-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hairline Architectural List */}
        <div className="divide-y divide-neutral-200 border-b border-neutral-200">
          {filteredModules.map((mod) => {
            const isDone = progress.completedModules.includes(mod.slug);
            return (
              <Link
                key={mod.slug}
                href={`/learn/${mod.slug}`}
                className="group flex flex-col sm:flex-row sm:items-start justify-between gap-4 py-5 px-3 -mx-3 rounded-lg hover:bg-white hover:shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all"
              >
                <div className="flex items-start gap-5 min-w-0">
                  <span className="font-mono tabular-nums text-xs text-neutral-400 pt-1 shrink-0 w-6">
                    {String(mod.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-[15px] sm:text-base font-semibold tracking-[-0.015em] text-neutral-950 group-hover:text-orange-600 transition-colors">
                        {mod.title}
                      </h3>
                      {mod.playgroundLab && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-orange-600 border border-orange-600/30 bg-orange-50/50 px-1.5 py-0.5 rounded">
                          Lab
                        </span>
                      )}
                      {isDone && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-600">
                          <Check className="h-3 w-3 text-neutral-950" /> Done
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[13px] sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                      {mod.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-11 sm:pl-0 sm:pt-1 shrink-0 font-mono tabular-nums text-[11px] text-neutral-400">
                  <span className="hidden lg:inline">{mod.owaspRef}</span>
                  <span>{mod.level}</span>
                  <span>{mod.estimatedTime}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-neutral-950 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

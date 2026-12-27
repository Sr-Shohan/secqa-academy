'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FlaskConical,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';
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

const LEVEL_STYLES: Record<string, string> = {
  Beginner: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  Intermediate: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  Advanced: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
};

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

  const completionPct = Math.round(
    (progress.completedModules.length / SECURITY_MODULES.length) * 100
  );

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-cyber-grid">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-[#060913]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300 mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Section-by-Section AppSec Curriculum for QA Engineers</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Master Application Security Testing{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
                from Zero to Pro
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Learn every security vulnerability in plain English—why it happens, exact step-by-step
              QA test cases, copyable payloads, and practice safely inside our{' '}
              <span className="text-cyan-300 font-medium">Interactive Security Playground</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/learn/${SECURITY_MODULES[0].slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all"
              >
                <BookOpen className="h-4 w-4" />
                Start Module 1
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/playground"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-all"
              >
                <Terminal className="h-4 w-4" />
                Open Security Playground
              </Link>

              <Link
                href="/burp-suite"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-200 hover:bg-amber-500/20 transition-all"
              >
                Burp Suite Guide
              </Link>

              <Link
                href="/checklist"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-all"
              >
                Pre-Release Checklist
              </Link>
            </div>
          </div>

          {/* Stats & Progress Card */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5 backdrop-blur">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Learning Progress</span>
                <span className="font-mono text-emerald-400 font-semibold">{completionPct}%</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-white">
                {progress.completedModules.length} / {SECURITY_MODULES.length} Modules
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <FlaskConical className="h-4 w-4 text-cyan-400" />
                <span>Hands-On Playground</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-white">
                {progress.solvedLabs.length} / 9 Labs Solved
              </div>
              <p className="mt-1 text-xs text-slate-400">
                SQLi, XSS, IDOR, JWT, Headers, Logic, SSRF, OTP &amp; CSRF
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldAlert className="h-4 w-4 text-amber-400" />
                <span>OWASP Coverage</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-white">Web + API Top 10</div>
              <p className="mt-1 text-xs text-slate-400">
                Practical test cases you can run in any sprint
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120]/90 p-5 backdrop-blur">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>QA Release Checklist</span>
              </div>
              <div className="mt-2 text-2xl font-bold text-white">
                {progress.checkedItems.length} / {QA_CHECKLIST_ITEMS.length} Verified
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Interactive sign-off list saved in your browser
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Section-by-Section Learning Path
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Follow in order from Foundations to DevSecOps, or jump straight to the topic you need today.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SQLi, IDOR, JWT, CORS..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 py-2.5 pl-9 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm shadow-emerald-500/30'
                  : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Module Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredModules.map((mod) => {
            const isDone = progress.completedModules.includes(mod.slug);
            return (
              <Link
                key={mod.slug}
                href={`/learn/${mod.slug}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 hover:border-emerald-500/50 hover:bg-[#0E1629] transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 font-mono text-xs font-bold text-emerald-400 border border-slate-700">
                        {String(mod.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                          LEVEL_STYLES[mod.level]
                        }`}
                      >
                        {mod.level}
                      </span>
                      <span className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 text-[11px] font-mono text-slate-400">
                        {mod.owaspRef}
                      </span>
                    </div>

                    {isDone && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{mod.subtitle}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      {mod.estimatedTime}
                    </span>
                    {mod.playgroundLab && (
                      <span className="inline-flex items-center gap-1 text-cyan-300 font-medium">
                        <Terminal className="h-3.5 w-3.5" />
                        Interactive Lab
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                    Open Module
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

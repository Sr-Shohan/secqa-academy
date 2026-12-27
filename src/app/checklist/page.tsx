'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CheckSquare, RotateCcw, ArrowUpRight } from 'lucide-react';
import { QA_CHECKLIST_ITEMS } from '@/data/checklist';
import { ModuleCategory } from '@/types/security';
import { loadProgress, resetProgress, toggleChecklistItem } from '@/lib/progress';

const CATEGORIES: Array<'All' | ModuleCategory> = [
  'All',
  'Foundations',
  'Auth & Access',
  'Injection & XSS',
  'API & Logic',
  'Config & Ops',
  'CEH & Bug Bounty',
];

const SEVERITY_BADGE: Record<string, string> = {
  Critical: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  High: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Medium: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
};

export default function ChecklistPage() {
  const [category, setCategory] = useState<'All' | ModuleCategory>('All');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    setCheckedIds(loadProgress().checkedItems);
  }, []);

  const filtered = useMemo(() => {
    return QA_CHECKLIST_ITEMS.filter(
      (item) => category === 'All' || item.category === category
    );
  }, [category]);

  const handleToggle = (id: string) => {
    const next = toggleChecklistItem(id);
    setCheckedIds(next.checkedItems);
  };

  const handleReset = () => {
    const next = resetProgress();
    setCheckedIds(next.checkedItems);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0D1528] to-[#080D1A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 mb-3">
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Pre-Release Security QA Sign-Off</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            QA Security Testing Checklist
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Run through these checks before approving any web application release. Progress is saved automatically in your browser.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-center">
            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
              Verified
            </span>
            <span className="font-mono text-lg font-bold text-emerald-400">
              {checkedIds.length} / {QA_CHECKLIST_ITEMS.length}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              category === cat
                ? 'bg-emerald-500 text-slate-950 font-semibold'
                : 'border border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-5 transition-all ${
                checked
                  ? 'border-emerald-500/40 bg-emerald-950/10'
                  : 'border-slate-800/90 bg-[#0B1120]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleToggle(item.id)}
                  className="mt-1 h-4 w-4 accent-emerald-500 cursor-pointer"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      onClick={() => handleToggle(item.id)}
                      className={`text-sm font-bold cursor-pointer ${
                        checked ? 'text-emerald-300 line-through opacity-80' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                          SEVERITY_BADGE[item.severity]
                        }`}
                      >
                        {item.severity}
                      </span>
                      <Link
                        href={`/learn/${item.moduleSlug}`}
                        className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:underline"
                      >
                        Guide
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-300">How to verify:</strong> {item.howToVerify}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

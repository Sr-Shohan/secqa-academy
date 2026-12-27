'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
import { QA_CHECKLIST_ITEMS } from '@/data/checklist';
import { ModuleCategory } from '@/types/security';
import { loadProgress, resetProgress, saveProgress, toggleChecklistItem } from '@/lib/progress';

const CATEGORIES: Array<'All' | ModuleCategory> = [
  'All',
  'Foundations',
  'Auth & Access',
  'Injection & XSS',
  'API & Logic',
  'Config & Ops',
  'CEH & Bug Bounty',
];

const SEVERITIES: Array<'All' | 'Critical' | 'High' | 'Medium'> = [
  'All',
  'Critical',
  'High',
  'Medium',
];

export default function ChecklistPage() {
  const [category, setCategory] = useState<'All' | ModuleCategory>('All');
  const [severity, setSeverity] = useState<'All' | 'Critical' | 'High' | 'Medium'>('All');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    setCheckedIds(loadProgress().checkedItems);
  }, []);

  const filtered = useMemo(() => {
    return QA_CHECKLIST_ITEMS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const sevOk = severity === 'All' || item.severity === severity;
      return catOk && sevOk;
    });
  }, [category, severity]);

  const handleToggle = (id: string) => {
    const next = toggleChecklistItem(id);
    setCheckedIds(next.checkedItems);
  };

  const handleCheckVisible = () => {
    const current = loadProgress();
    const merged = Array.from(new Set([...current.checkedItems, ...filtered.map((f) => f.id)]));
    saveProgress({ ...current, checkedItems: merged });
    setCheckedIds(merged);
  };

  const handleReset = () => {
    const next = resetProgress();
    setCheckedIds(next.checkedItems);
  };

  const pct = Math.round((checkedIds.length / QA_CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
      <header className="space-y-4 border-b border-neutral-200 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              Pre-Release Sign-Off
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-neutral-950">
              QA Security Checklist
            </h1>
            <p className="mt-2 text-sm text-neutral-600">
              Run these {QA_CHECKLIST_ITEMS.length} checks before approving any web release. Saved locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono tabular-nums text-sm font-semibold text-neutral-950">
              {checkedIds.length} / {QA_CHECKLIST_ITEMS.length}{' '}
              <span className="text-neutral-400 font-normal">({pct}%)</span>
            </span>
            <CopyButton
              label="Copy Sign-Off MD"
              text={`## QA Security Release Sign-Off (${checkedIds.length}/${QA_CHECKLIST_ITEMS.length} Verified)\n\n${QA_CHECKLIST_ITEMS.map(
                (i) => `- [${checkedIds.includes(i.id) ? 'x' : ' '}] **${i.title}** (${i.severity})`
              ).join('\n')}`}
            />
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Visual Progress Track */}
        <div className="h-[4px] w-full overflow-hidden rounded-full bg-neutral-200">
          <div
            className="h-full bg-neutral-950 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <div className="space-y-3">
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-x-5 gap-y-2 border-b border-neutral-200 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 whitespace-nowrap text-xs transition-colors cursor-pointer ${
                category === cat
                  ? 'font-semibold text-neutral-950 underline decoration-orange-600 decoration-2 underline-offset-[13px]'
                  : 'text-neutral-500 hover:text-neutral-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {SEVERITIES.map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverity(sev)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                  severity === sev
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-300 bg-white text-neutral-600 hover:border-neutral-950'
                }`}
              >
                {sev === 'All' ? 'All Severities' : sev}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCheckVisible}
            className="font-mono text-[11px] text-neutral-600 hover:text-orange-600 cursor-pointer"
          >
            Check all visible ({filtered.length})
          </button>
        </div>
      </div>

      <div className="divide-y divide-neutral-200 border-b border-neutral-200">
        {filtered.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <div key={item.id} className="py-4 flex items-start gap-3.5 hover:bg-white/70 px-2 -mx-2 rounded-md transition-colors">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => handleToggle(item.id)}
                className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 accent-neutral-950 shrink-0 cursor-pointer"
              />
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    onClick={() => handleToggle(item.id)}
                    className={`text-sm font-semibold cursor-pointer ${
                      checked ? 'text-neutral-400 line-through' : 'text-neutral-950'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3 font-mono text-[11px]">
                    <span
                      className={
                        item.severity === 'Critical'
                          ? 'text-orange-600 font-semibold'
                          : 'text-neutral-500'
                      }
                    >
                      {item.severity}
                    </span>
                    <Link
                      href={`/learn/${item.moduleSlug}`}
                      className="inline-flex items-center gap-0.5 text-neutral-600 hover:text-neutral-950"
                    >
                      Guide
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">{item.howToVerify}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

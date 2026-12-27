'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';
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
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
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
          <span className="font-mono text-sm font-semibold text-neutral-950">
            {checkedIds.length} / {QA_CHECKLIST_ITEMS.length}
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
      </header>

      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-neutral-200 pb-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`text-xs transition-colors cursor-pointer ${
              category === cat
                ? 'font-semibold text-neutral-950 underline decoration-orange-600 decoration-2 underline-offset-[13px]'
                : 'text-neutral-500 hover:text-neutral-950'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-neutral-200 border-b border-neutral-200">
        {filtered.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <div key={item.id} className="py-4 flex items-start gap-3.5">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => handleToggle(item.id)}
                className="mt-1 h-4 w-4 accent-neutral-950 cursor-pointer"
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

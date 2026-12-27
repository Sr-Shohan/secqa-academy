'use client';

import { useEffect, useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';
import { PlaygroundLabId } from '@/types/security';
import { LAB_GUIDES } from '@/data/concepts';

export function LabExplainer({ labId }: { labId: PlaygroundLabId }) {
  const guide = LAB_GUIDES[labId];
  const [showHint, setShowHint] = useState(false);
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    setShowHint(false);
    setChecked([false, false, false]);
  }, [labId]);

  const toggleStep = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const doneCount = checked.filter(Boolean).length;

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange-600">
              Concept in One Sentence
            </span>
            <span className="font-mono tabular-nums text-[10px] text-neutral-400">
              Mission {doneCount}/3
            </span>
          </div>
          <p className="mt-1 text-sm font-medium text-neutral-900 leading-relaxed">
            {guide.analogy}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-[#f8f8f6] px-3 py-1.5 font-mono text-[11px] font-medium text-neutral-700 hover:border-neutral-950 cursor-pointer shrink-0"
        >
          {showHint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {showHint ? 'Hide Hint' : 'Need a Hint?'}
        </button>
      </div>

      {/* Subtle Mission Progress Bar */}
      <div className="h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
        <div
          className="h-full bg-orange-600 transition-all duration-300"
          style={{ width: `${Math.round((doneCount / 3) * 100)}%` }}
        />
      </div>

      {showHint && (
        <div className="rounded-md border border-orange-200 bg-orange-50/70 px-3.5 py-2.5 text-xs text-neutral-800">
          <strong className="font-mono text-orange-700 mr-1.5">HINT:</strong>
          {guide.hint}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {guide.missions.map((m, idx) => (
          <label
            key={idx}
            className={`flex items-start gap-2.5 rounded-md border p-3 text-xs cursor-pointer transition-all ${
              checked[idx]
                ? 'border-neutral-950 bg-neutral-50 text-neutral-400 line-through'
                : 'border-neutral-200 bg-[#f8f8f6] text-neutral-700 hover:border-neutral-500 hover:bg-white'
            }`}
          >
            <input
              type="checkbox"
              checked={checked[idx]}
              onChange={() => toggleStep(idx)}
              className="mt-0.5 h-3.5 w-3.5 accent-neutral-950 shrink-0 cursor-pointer"
            />
            <span>
              <strong className="font-mono text-[10px] text-neutral-400 mr-1">
                0{idx + 1}
              </strong>
              {m}
            </span>
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-neutral-500">
          <strong className="text-neutral-900">What to watch:</strong> {guide.whatToWatch}
        </p>
        {doneCount === 3 && (
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-neutral-950">
            <Check className="h-3.5 w-3.5 text-orange-600" />
            All mission steps complete
          </span>
        )}
      </div>
    </div>
  );
}

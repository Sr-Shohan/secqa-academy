'use client';

import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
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

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-3xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange-600">
            Concept in One Sentence
          </span>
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

      {showHint && (
        <div className="rounded-md border border-orange-200 bg-orange-50/70 px-3.5 py-2.5 text-xs text-neutral-800">
          <strong className="font-mono text-orange-700 mr-1.5">HINT:</strong>
          {guide.hint}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        {guide.missions.map((m, idx) => (
          <label
            key={idx}
            className={`flex items-start gap-2.5 rounded-md border p-3 text-xs cursor-pointer transition-colors ${
              checked[idx]
                ? 'border-neutral-950 bg-neutral-50 text-neutral-400 line-through'
                : 'border-neutral-200 bg-[#f8f8f6] text-neutral-700 hover:border-neutral-400'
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

      <p className="text-xs text-neutral-500">
        <strong className="text-neutral-900">What to watch:</strong> {guide.whatToWatch}
      </p>
    </div>
  );
}

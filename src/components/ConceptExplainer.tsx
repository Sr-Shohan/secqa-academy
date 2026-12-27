'use client';

import { useState } from 'react';
import { MODULE_CONCEPTS } from '@/data/concepts';

export function ConceptExplainer({ slug }: { slug: string }) {
  const concept = MODULE_CONCEPTS[slug];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverMode, setServerMode] = useState<'vulnerable' | 'secure'>('vulnerable');

  if (!concept) return null;

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-6 space-y-6">
      {/* Real-world Analogy */}
      <div className="space-y-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange-600">
          Plain-English Analogy &middot; {concept.analogyTitle}
        </span>
        <p className="text-sm sm:text-[15px] text-neutral-900 leading-relaxed font-medium">
          &ldquo;{concept.analogy}&rdquo;
        </p>
      </div>

      {/* Interactive 3-Step Flow */}
      <div className="border-t border-neutral-200 pt-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 1 as const, label: '01 Normal Flow' },
              { id: 2 as const, label: '02 What Changes' },
              { id: 3 as const, label: '03 Server Reaction' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  step === s.id
                    ? 'bg-neutral-950 text-white'
                    : 'border border-neutral-300 bg-[#f8f8f6] text-neutral-600 hover:border-neutral-950'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {step === 3 && (
            <div className="inline-flex rounded-md border border-neutral-300 bg-[#f8f8f6] p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setServerMode('vulnerable')}
                className={`rounded px-2.5 py-1 cursor-pointer transition-colors ${
                  serverMode === 'vulnerable'
                    ? 'bg-orange-600 text-white font-semibold'
                    : 'text-neutral-600'
                }`}
              >
                Vulnerable App
              </button>
              <button
                type="button"
                onClick={() => setServerMode('secure')}
                className={`rounded px-2.5 py-1 cursor-pointer transition-colors ${
                  serverMode === 'secure'
                    ? 'bg-neutral-950 text-white font-semibold'
                    : 'text-neutral-600'
                }`}
              >
                Secure App
              </button>
            </div>
          )}
        </div>

        {/* Visual Diagram Box */}
        <div className="rounded-lg bg-[#141416] p-5 text-neutral-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center font-mono text-xs">
            <div
              className={`rounded-md border p-3.5 transition-all ${
                step === 1
                  ? 'border-neutral-400 bg-neutral-900 text-white'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400'
              }`}
            >
              <span className="block text-[10px] uppercase text-neutral-500 mb-1">
                1. Normal User
              </span>
              {concept.actorNormal}
            </div>

            <div
              className={`rounded-md border p-3.5 transition-all ${
                step === 2
                  ? 'border-orange-500 bg-orange-950/30 text-orange-200'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400'
              }`}
            >
              <span className="block text-[10px] uppercase text-orange-400 mb-1">
                2. QA / Attacker Probe
              </span>
              {concept.actorTampered}
            </div>

            <div
              className={`rounded-md border p-3.5 transition-all ${
                step === 3
                  ? serverMode === 'vulnerable'
                    ? 'border-orange-500 bg-orange-950/40 text-orange-200'
                    : 'border-emerald-500 bg-emerald-950/30 text-emerald-200'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400'
              }`}
            >
              <span className="block text-[10px] uppercase mb-1 text-neutral-400">
                3. {serverMode === 'vulnerable' ? 'Vulnerable Server' : 'Secure Server'}
              </span>
              {serverMode === 'vulnerable' ? concept.vulnerableServer : concept.secureServer}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-neutral-600">
            <strong className="font-mono uppercase text-[10px] tracking-wider text-neutral-950 mr-2">
              QA Rule of Thumb:
            </strong>
            {concept.qaRuleOfThumb}
          </p>

          <button
            type="button"
            onClick={() => setStep((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)))}
            className="font-mono text-[11px] font-medium text-neutral-950 hover:text-orange-600 cursor-pointer shrink-0"
          >
            {step === 3 ? 'Replay Flow ↺' : `Next Step (0${step + 1}) →`}
          </button>
        </div>
      </div>
    </section>
  );
}

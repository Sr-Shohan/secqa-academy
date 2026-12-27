'use client';

import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MODULE_CONCEPTS } from '@/data/concepts';

export function ConceptExplainer({ slug }: { slug: string }) {
  const concept = MODULE_CONCEPTS[slug];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverMode, setServerMode] = useState<'vulnerable' | 'secure'>('vulnerable');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev === 1) return 2;
        if (prev === 2) {
          setServerMode('vulnerable');
          return 3;
        }
        if (serverMode === 'vulnerable') {
          setServerMode('secure');
          return 3;
        }
        setPlaying(false);
        return 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, serverMode]);

  if (!concept) return null;

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-6 space-y-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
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
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 1 as const, label: '01 Normal Flow' },
              { id: 2 as const, label: '02 What Changes' },
              { id: 3 as const, label: '03 Server Reaction' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(s.id);
                }}
                className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  step === s.id
                    ? 'bg-neutral-950 text-white'
                    : 'border border-neutral-300 bg-[#f8f8f6] text-neutral-600 hover:border-neutral-950'
                }`}
              >
                {s.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                if (!playing && step === 3 && serverMode === 'secure') {
                  setStep(1);
                  setServerMode('vulnerable');
                }
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-orange-600/40 bg-orange-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-orange-700 hover:bg-orange-600 hover:text-white transition-colors cursor-pointer"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {playing ? 'Pause' : 'Auto-Play'}
            </button>
          </div>

          {step === 3 && (
            <div className="inline-flex rounded-md border border-neutral-300 bg-[#f8f8f6] p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setServerMode('vulnerable');
                }}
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
                onClick={() => {
                  setPlaying(false);
                  setServerMode('secure');
                }}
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

        {/* Clickable Visual Diagram Box */}
        <div className="rounded-lg bg-[#141416] p-5 text-neutral-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(1);
              }}
              className={`text-left rounded-md border p-3.5 transition-all cursor-pointer ${
                step === 1
                  ? 'border-neutral-400 bg-neutral-900 text-white ring-1 ring-neutral-500/40'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-600'
              }`}
            >
              <span className="block text-[10px] uppercase text-neutral-500 mb-1">
                1. Normal User
              </span>
              {concept.actorNormal}
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(2);
              }}
              className={`text-left rounded-md border p-3.5 transition-all cursor-pointer ${
                step === 2
                  ? 'border-orange-500 bg-orange-950/30 text-orange-200 ring-1 ring-orange-500/40'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-600'
              }`}
            >
              <span className="block text-[10px] uppercase text-orange-400 mb-1">
                2. QA / Attacker Probe
              </span>
              {concept.actorTampered}
            </button>

            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(3);
              }}
              className={`text-left rounded-md border p-3.5 transition-all cursor-pointer ${
                step === 3
                  ? serverMode === 'vulnerable'
                    ? 'border-orange-500 bg-orange-950/40 text-orange-200 ring-1 ring-orange-500/40'
                    : 'border-emerald-500 bg-emerald-950/30 text-emerald-200 ring-1 ring-emerald-500/40'
                  : 'border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-600'
              }`}
            >
              <span className="block text-[10px] uppercase mb-1 text-neutral-400">
                3. {serverMode === 'vulnerable' ? 'Vulnerable Server' : 'Secure Server'}
              </span>
              {serverMode === 'vulnerable' ? concept.vulnerableServer : concept.secureServer}
            </button>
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
            onClick={() => {
              setPlaying(false);
              setStep((prev) => (prev === 3 ? 1 : ((prev + 1) as 1 | 2 | 3)));
            }}
            className="font-mono text-[11px] font-medium text-neutral-950 hover:text-orange-600 cursor-pointer shrink-0"
          >
            {step === 3 ? 'Replay Flow ↺' : `Next Step (0${step + 1}) →`}
          </button>
        </div>
      </div>
    </section>
  );
}

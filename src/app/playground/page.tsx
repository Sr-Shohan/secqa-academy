'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import { PlaygroundLabId } from '@/types/security';
import { loadProgress } from '@/lib/progress';
import { SqliLab } from '@/components/playground/SqliLab';
import { XssLab } from '@/components/playground/XssLab';
import { IdorLab } from '@/components/playground/IdorLab';
import { JwtLab } from '@/components/playground/JwtLab';
import { HeadersLab } from '@/components/playground/HeadersLab';
import { LogicLab } from '@/components/playground/LogicLab';
import { SsrfLab } from '@/components/playground/SsrfLab';
import { OtpLab } from '@/components/playground/OtpLab';
import { CsrfLab } from '@/components/playground/CsrfLab';
import { LabExplainer } from '@/components/playground/LabExplainer';
import { SecurityDiagram } from '@/components/SecurityDiagram';
import { LAB_DIAGRAMS } from '@/data/diagrams';

const LABS: Array<{ id: PlaygroundLabId; label: string }> = [
  { id: 'sqli', label: 'SQL Injection' },
  { id: 'xss', label: 'XSS Sandbox' },
  { id: 'idor', label: 'IDOR' },
  { id: 'jwt', label: 'JWT Tamper' },
  { id: 'headers', label: 'Headers & CORS' },
  { id: 'logic', label: 'Business Logic' },
  { id: 'ssrf', label: 'SSRF & Traversal' },
  { id: 'otp', label: 'OTP Rate Limit' },
  { id: 'csrf', label: 'CSRF' },
];

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const initialLab = (searchParams.get('lab') as PlaygroundLabId) || 'sqli';
  const [activeLab, setActiveLab] = useState<PlaygroundLabId>(
    LABS.some((l) => l.id === initialLab) ? initialLab : 'sqli'
  );
  const [solvedLabs, setSolvedLabs] = useState<PlaygroundLabId[]>([]);

  const refreshSolved = () => {
    setSolvedLabs(loadProgress().solvedLabs);
  };

  useEffect(() => {
    refreshSolved();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            In-Browser Sandbox &middot; Zero Risk
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-neutral-950">
            Security Playground
          </h1>
          <p className="mt-2 text-sm text-neutral-600 max-w-xl">
            Practice nine real web vulnerabilities safely. Toggle between Vulnerable and Secure modes in every lab.
          </p>
        </div>

        <div className="font-mono text-sm font-semibold text-neutral-950">
          {solvedLabs.length} / {LABS.length} <span className="text-neutral-400 font-normal">solved</span>
        </div>
      </header>

      {/* Minimal Tab Strip (single swipeable row on mobile) */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
        {LABS.map((lab, i) => {
          const active = activeLab === lab.id;
          const solved = solvedLabs.includes(lab.id);
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 rounded-md px-3 py-2 sm:py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'border-neutral-950 bg-neutral-950 text-white'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950'
              }`}
            >
              <span className={`font-mono text-[10px] ${active ? 'text-orange-400' : 'text-neutral-400'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{lab.label}</span>
              {solved && <Check className="h-3 w-3 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Animated Visual Architecture Diagram */}
      <SecurityDiagram key={activeLab} spec={LAB_DIAGRAMS[activeLab]} />

      {/* Guided Analogy, 3-Step Mission & Hint */}
      <LabExplainer labId={activeLab} />

      {/* High-Contrast Matte Ink Workbench */}
      <div className="rounded-xl border border-neutral-800 bg-[#111318] p-4 sm:p-7 text-slate-100 shadow-sm">
        {activeLab === 'sqli' && <SqliLab onSolved={refreshSolved} />}
        {activeLab === 'xss' && <XssLab onSolved={refreshSolved} />}
        {activeLab === 'idor' && <IdorLab onSolved={refreshSolved} />}
        {activeLab === 'jwt' && <JwtLab onSolved={refreshSolved} />}
        {activeLab === 'headers' && <HeadersLab onSolved={refreshSolved} />}
        {activeLab === 'logic' && <LogicLab onSolved={refreshSolved} />}
        {activeLab === 'ssrf' && <SsrfLab onSolved={refreshSolved} />}
        {activeLab === 'otp' && <OtpLab onSolved={refreshSolved} />}
        {activeLab === 'csrf' && <CsrfLab onSolved={refreshSolved} />}
      </div>

      {/* Prev / Next Lab Navigation */}
      <div className="flex items-center justify-between border-t border-neutral-200 pt-5 text-xs">
        {(() => {
          const idx = LABS.findIndex((l) => l.id === activeLab);
          const prev = idx > 0 ? LABS[idx - 1] : null;
          const next = idx < LABS.length - 1 ? LABS[idx + 1] : null;
          return (
            <>
              {prev ? (
                <button
                  type="button"
                  onClick={() => setActiveLab(prev.id)}
                  className="font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
                >
                  &larr; {prev.label}
                </button>
              ) : (
                <span />
              )}
              {next && (
                <button
                  type="button"
                  onClick={() => setActiveLab(next.id)}
                  className="font-medium text-neutral-950 hover:text-orange-600 cursor-pointer"
                >
                  Next Lab: {next.label} &rarr;
                </button>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 font-mono text-xs text-neutral-500">
          Loading playground...
        </div>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}

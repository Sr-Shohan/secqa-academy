'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Globe,
  KeyRound,
  ShieldCheck,
  ShoppingCart,
  Terminal,
  UserCheck,
  Zap,
} from 'lucide-react';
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

const LABS: Array<{ id: PlaygroundLabId; label: string; icon: typeof Database }> = [
  { id: 'sqli', label: 'SQL Injection', icon: Database },
  { id: 'xss', label: 'XSS Sandbox', icon: Code2 },
  { id: 'idor', label: 'IDOR / Access Control', icon: UserCheck },
  { id: 'jwt', label: 'JWT Tampering', icon: KeyRound },
  { id: 'headers', label: 'Security Headers & CORS', icon: ShieldCheck },
  { id: 'logic', label: 'Business Logic Tamper', icon: ShoppingCart },
  { id: 'ssrf', label: 'SSRF & Path Traversal', icon: Globe },
  { id: 'otp', label: 'OTP Brute-Force / Rate Limit', icon: Zap },
  { id: 'csrf', label: 'CSRF Simulator', icon: ExternalLink },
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0D1528] to-[#080D1A] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 mb-3">
              <Terminal className="h-3.5 w-3.5" />
              <span>100% Safe In-Browser Simulation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Interactive Security Testing Playground
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
              Practice finding real vulnerabilities safely. Toggle between{' '}
              <span className="text-rose-300 font-medium">Vulnerable Mode</span> and{' '}
              <span className="text-emerald-300 font-medium">Secure Mode</span> in every lab.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-right">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
              Labs Solved
            </span>
            <span className="font-mono text-xl font-bold text-emerald-400">
              {solvedLabs.length} / {LABS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Lab Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {LABS.map((lab) => {
          const Icon = lab.icon;
          const active = activeLab === lab.id;
          const solved = solvedLabs.includes(lab.id);
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300 shadow-sm shadow-emerald-500/10'
                  : 'border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{lab.label}</span>
              {solved && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      {/* Active Lab Container */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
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
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-400">
          Loading Security Playground...
        </div>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}

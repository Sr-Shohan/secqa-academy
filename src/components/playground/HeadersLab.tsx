'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function HeadersLab({ onSolved }: { onSolved: () => void }) {
  const [hsts, setHsts] = useState(false);
  const [nosniff, setNosniff] = useState(false);
  const [frameDeny, setFrameDeny] = useState(false);
  const [csp, setCsp] = useState(false);
  const [strictCors, setStrictCors] = useState(false);

  const score =
    (hsts ? 20 : 0) +
    (nosniff ? 20 : 0) +
    (frameDeny ? 20 : 0) +
    (csp ? 20 : 0) +
    (strictCors ? 20 : 0);

  useEffect(() => {
    if (score === 100) {
      markLabSolved('headers');
      onSolved();
    }
  }, [score, onSolved]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-[#070B16] p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Harden HTTP Response Headers to 100/100
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Toggle each security header below and observe which browser-level attacks are mitigated.
          </p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-center">
          <span className="block text-[10px] uppercase tracking-wider text-slate-400">
            Security Score
          </span>
          <span
            className={`font-mono text-xl font-extrabold ${
              score === 100
                ? 'text-emerald-400'
                : score >= 60
                ? 'text-amber-300'
                : 'text-rose-400'
            }`}
          >
            {score}/100
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Response Header Toggles
          </span>

          {[
            {
              label: 'Strict-Transport-Security: max-age=31536000',
              desc: 'Forces HTTPS and prevents SSL downgrade attacks.',
              checked: hsts,
              toggle: () => setHsts((v) => !v),
            },
            {
              label: 'X-Content-Type-Options: nosniff',
              desc: 'Stops browsers from MIME-sniffing text/images into executable JS.',
              checked: nosniff,
              toggle: () => setNosniff((v) => !v),
            },
            {
              label: 'X-Frame-Options: DENY',
              desc: 'Blocks your app from being embedded in malicious iframes (Clickjacking).',
              checked: frameDeny,
              toggle: () => setFrameDeny((v) => !v),
            },
            {
              label: "Content-Security-Policy: default-src 'self'",
              desc: 'Restricts where scripts/styles can load from (defense-in-depth vs. XSS).',
              checked: csp,
              toggle: () => setCsp((v) => !v),
            },
            {
              label: 'Strict CORS Allowlist (No arbitrary Origin reflection)',
              desc: 'Prevents untrusted domains from reading authenticated API responses.',
              checked: strictCors,
              toggle: () => setStrictCors((v) => !v),
            },
          ].map((item, idx) => (
            <label
              key={idx}
              className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950 p-3 cursor-pointer hover:border-slate-700"
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={item.toggle}
                className="mt-1 h-4 w-4 accent-emerald-500 cursor-pointer"
              />
              <div>
                <span className="block font-mono text-xs font-semibold text-cyan-300">
                  {item.label}
                </span>
                <span className="text-xs text-slate-400">{item.desc}</span>
              </div>
            </label>
          ))}
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Live Audit Findings
          </div>

          <div className="space-y-2.5 text-xs">
            {!frameDeny && (
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-rose-200 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                <span>Vulnerable to Clickjacking (missing X-Frame-Options / frame-ancestors).</span>
              </div>
            )}
            {!strictCors && (
              <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-rose-200 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                <span>CORS Misconfiguration: untrusted origins can read API data.</span>
              </div>
            )}
            {!csp && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
                <span>No Content-Security-Policy (XSS impact is unmitigated).</span>
              </div>
            )}
            {!nosniff && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Missing X-Content-Type-Options: nosniff.</span>
              </div>
            )}
            {!hsts && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-amber-200 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Missing HSTS header for strict HTTPS enforcement.</span>
              </div>
            )}

            {score === 100 && (
              <div className="rounded-lg border border-emerald-500/50 bg-emerald-500/15 p-4 text-emerald-200 flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                <div>
                  <strong>100/100 Hardened!</strong> All baseline HTTP security headers and strict CORS policies are active.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

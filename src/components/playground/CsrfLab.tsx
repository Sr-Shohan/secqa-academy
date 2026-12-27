'use client';

import { useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert, Unlock, ExternalLink } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function CsrfLab({ onSolved }: { onSolved: () => void }) {
  const [secureMode, setSecureMode] = useState(false);
  const [victimEmail, setVictimEmail] = useState('alex@company.com');
  const [statusMsg, setStatusMsg] = useState<{ exploited: boolean; text: string } | null>(null);

  const triggerEvilClick = () => {
    if (secureMode) {
      setStatusMsg({
        exploited: false,
        text: '403 Forbidden — Blocked! Session cookie has SameSite=Strict (not sent cross-site) and X-CSRF-Token header was missing.',
      });
      return;
    }

    setVictimEmail('attacker@evil.com');
    markLabSolved('csrf');
    onSolved();
    setStatusMsg({
      exploited: true,
      text: 'CSRF EXPLOITED! 200 OK — The browser automatically attached the victim’s session cookie to the cross-site POST form and changed their email to attacker@evil.com!',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Hijack a Victim&apos;s Email via Cross-Site Request Forgery (CSRF)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            See what happens when a logged-in user clicks a trap button on <code className="text-rose-300">https://evil-promo.example</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setVictimEmail('alex@company.com');
            setStatusMsg(null);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (SameSite + CSRF Token)' : 'Mode: Vulnerable (Cookie Only)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Victim&apos;s Active Session (app.company.com)
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs space-y-1.5">
            <div>
              <span className="text-slate-400">Logged in as:</span>{' '}
              <span className="text-white font-semibold">{victimEmail}</span>
            </div>
            <div>
              <span className="text-slate-400">Cookie:</span>{' '}
              <span className="text-cyan-300">
                session=abc987; {secureMode ? 'SameSite=Strict; HttpOnly' : 'SameSite=None'}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Anti-CSRF Token:</span>{' '}
              <span className={secureMode ? 'text-emerald-300' : 'text-rose-400'}>
                {secureMode ? 'Required on POST/PUT/DELETE' : 'Not Checked'}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
            <ExternalLink className="h-4 w-4" />
            Attacker Page (evil-promo.example)
          </div>
          <p className="text-xs text-slate-300">
            Hidden HTML form submits <code className="text-rose-200">POST https://app.company.com/api/change-email</code> with <code className="text-rose-200">email=attacker@evil.com</code>:
          </p>
          <button
            type="button"
            onClick={triggerEvilClick}
            className="w-full rounded-lg bg-rose-500 py-2.5 text-xs font-bold text-white hover:bg-rose-400 transition-colors cursor-pointer"
          >
            Click &quot;Claim Free Gift Card&quot; (Triggers Hidden CSRF Form)
          </button>

          {statusMsg && (
            <div
              className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
                statusMsg.exploited
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-200'
                  : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              {statusMsg.exploited ? (
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Code2, Lock, ShieldAlert, Unlock, CheckCircle2 } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function XssLab({ onSolved }: { onSolved: () => void }) {
  const [comment, setComment] = useState('Great product! Fast shipping.');
  const [secureMode, setSecureMode] = useState(false);
  const [submitted, setSubmitted] = useState('Great product! Fast shipping.');

  const hasXssPayload = (text: string) =>
    /<script[\s>]/i.test(text) ||
    /on\w+\s*=/i.test(text) ||
    /javascript:/i.test(text) ||
    /<svg[\s>]/i.test(text) ||
    /<img[\s>]/i.test(text);

  const triggered = !secureMode && hasXssPayload(submitted);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(comment);
    if (!secureMode && hasXssPayload(comment)) {
      markLabSolved('xss');
      onSolved();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">Goal: Trigger Simulated Stored/Reflected XSS</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Inject an HTML/JS payload into the comment box. See how unescaped rendering executes scripts vs. how HTML escaping neutralizes it.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSecureMode((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (Escaped Output)' : 'Mode: Vulnerable (Raw HTML)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Comment / Search Input
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setComment('<img src=x onerror=alert(1)>')}
                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
              >
                &lt;img onerror&gt;
              </button>
              <button
                type="button"
                onClick={() => setComment('"><svg onload=alert(1)>')}
                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
              >
                &lt;svg onload&gt;
              </button>
            </div>
          </div>

          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-white focus:border-emerald-500 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            Post Comment
          </button>
        </form>

        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Code2 className="h-4 w-4 text-cyan-400" />
            Rendered Browser Output (Safe Sandbox)
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200 min-h-[76px]">
            {secureMode ? (
              <span className="font-mono text-xs text-emerald-300 break-all">{submitted}</span>
            ) : (
              <span className="font-mono text-xs text-amber-200 break-all">{submitted}</span>
            )}
          </div>

          {triggered ? (
            <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <strong>XSS EXECUTED (Simulated)!</strong> Browser parsed your tag/event handler as executable JavaScript. In a real app, this could steal non-HttpOnly cookies or hijack the session!
              </div>
            </div>
          ) : secureMode && hasXssPayload(submitted) ? (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              <div>
                <strong>XSS Neutralized!</strong> Output encoding converted <code className="text-white">&lt;</code> and <code className="text-white">&gt;</code> into safe literal text (<code className="text-white">&amp;lt;</code>).
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400">
              Try submitting an <code className="text-cyan-300">&lt;img src=x onerror=alert(1)&gt;</code> payload in Vulnerable Mode.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

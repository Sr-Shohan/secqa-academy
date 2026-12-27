'use client';

import { useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert, Unlock, Zap } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

const SECRET_OTP = '0482';

export function OtpLab({ onSolved }: { onSolved: () => void }) {
  const [secureMode, setSecureMode] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [logs, setLogs] = useState<Array<{ code: string; status: number; msg: string }>>([]);
  const [solved, setSolved] = useState(false);

  const runBurst = () => {
    const batch = ['0478', '0479', '0480', '0481', '0482', '0483'];
    const nextLogs: Array<{ code: string; status: number; msg: string }> = [];
    let count = attempts;
    let found = false;

    for (const guess of batch) {
      count += 1;
      if (secureMode && count > 3) {
        nextLogs.push({
          code: guess,
          status: 429,
          msg: 'Too Many Requests — OTP invalidated & IP rate-limited for 15 minutes.',
        });
        continue;
      }

      if (guess === SECRET_OTP) {
        found = true;
        nextLogs.push({
          code: guess,
          status: 200,
          msg: 'OTP Verified! Session token issued for victim@company.com.',
        });
        break;
      } else {
        nextLogs.push({
          code: guess,
          status: 400,
          msg: 'Invalid OTP code.',
        });
      }
    }

    setAttempts(count);
    setLogs(nextLogs);
    if (found && !secureMode) {
      setSolved(true);
      markLabSolved('otp');
      onSolved();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Brute-Force a 4-Digit OTP Without Rate Limiting
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Simulate a Burp Intruder burst against <code className="text-cyan-300">POST /api/auth/verify-otp</code>. Compare missing rate limits vs. a 3-attempt lockout.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setAttempts(0);
            setLogs([]);
            setSolved(false);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (Max 3 Attempts)' : 'Mode: Vulnerable (No Rate Limit)'}
        </button>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Total Attempts Sent: <strong className="font-mono text-cyan-300">{attempts}</strong>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={runBurst}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              <Zap className="h-3.5 w-3.5" />
              Fire Intruder Burst (0478–0483)
            </button>
            <button
              type="button"
              onClick={() => {
                setAttempts(0);
                setLogs([]);
                setSolved(false);
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {logs.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="px-3 py-2">OTP Guess</th>
                  <th className="px-3 py-2">HTTP Status</th>
                  <th className="px-3 py-2">Server Response</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {logs.map((row, idx) => (
                  <tr
                    key={idx}
                    className={
                      row.status === 200
                        ? 'bg-amber-500/15 text-amber-200 font-bold'
                        : row.status === 429
                        ? 'bg-emerald-500/10 text-emerald-300'
                        : 'text-slate-400'
                    }
                  >
                    <td className="px-3 py-2">{row.code}</td>
                    <td className="px-3 py-2">{row.status}</td>
                    <td className="px-3 py-2">{row.msg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {solved && !secureMode && (
          <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <span>
              <strong>Account Takeover via Missing Rate Limit!</strong> Without attempt limits, a 4-digit OTP (only 10,000 combinations) can be cracked in seconds.
            </span>
          </div>
        )}

        {secureMode && logs.some((l) => l.status === 429) && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            <span>
              <strong>Rate Limit Enforced!</strong> After 3 failed tries, the server returned <code className="text-white">429 Too Many Requests</code> and invalidated the OTP.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

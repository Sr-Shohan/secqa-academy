'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, Lock, ShieldAlert, Unlock } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function SqliLab({ onSolved }: { onSolved: () => void }) {
  const [email, setEmail] = useState("alice@example.com");
  const [password, setPassword] = useState('password123');
  const [secureMode, setSecureMode] = useState(false);
  const [result, setResult] = useState<{
    status: 'idle' | 'success' | 'bypassed' | 'blocked' | 'failed';
    message: string;
  }>({ status: 'idle', message: '' });

  const simulatedQuery = secureMode
    ? `SELECT id, email, role FROM users WHERE email = $1 AND password_hash = $2;\n-- Params: ["${email}", "***"]`
    : `SELECT id, email, role FROM users WHERE email = '${email}' AND password = '${password}';`;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const isSqlPayload =
      /'\s*or\s*'1'\s*=\s*'1/i.test(email) ||
      /'\s*or\s*1\s*=\s*1/i.test(email) ||
      /admin'--/i.test(email) ||
      /'\s*or\s*'1'\s*=\s*'1/i.test(password);

    if (secureMode) {
      if (email === 'alice@example.com' && password === 'password123') {
        setResult({
          status: 'success',
          message: '200 OK — Logged in normally as alice@example.com (role: user).',
        });
      } else {
        setResult({
          status: 'blocked',
          message:
            '401 Unauthorized — Parameterized query treated your input strictly as literal text. Injection failed!',
        });
      }
      return;
    }

    if (isSqlPayload) {
      markLabSolved('sqli');
      onSolved();
      setResult({
        status: 'bypassed',
        message:
          'CRITICAL BUG FOUND! 200 OK — Auth Bypassed! Logged in as admin@company.com (role: SUPER_ADMIN) without a valid password.',
      });
    } else if (email === 'alice@example.com' && password === 'password123') {
      setResult({
        status: 'success',
        message: '200 OK — Logged in normally as alice@example.com.',
      });
    } else {
      setResult({
        status: 'failed',
        message: '401 Unauthorized — Invalid credentials. Try a SQL injection payload!',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">Goal: Bypass Login Without a Password</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Test how string-concatenated SQL lets an attacker log in as Admin, then toggle Secure Mode to see parameterized queries block it.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setResult({ status: 'idle', message: '' });
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (Parameterized)' : 'Mode: Vulnerable (String Concat)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleLogin}
          className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Simulated Login Form
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmail(`' OR '1'='1`);
                  setPassword('anything');
                }}
                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
              >
                Try: &apos; OR &apos;1&apos;=&apos;1
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail(`admin'--`);
                  setPassword('anything');
                }}
                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
              >
                Try: admin&apos;--
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email / Username</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            Send POST /api/login
          </button>

          {result.status !== 'idle' && (
            <div
              className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
                result.status === 'bypassed'
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-200'
                  : result.status === 'blocked' || result.status === 'success'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
              }`}
            >
              {result.status === 'bypassed' ? (
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              ) : result.status === 'blocked' || result.status === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
              )}
              <span>{result.message}</span>
            </div>
          )}
        </form>

        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              <Database className="h-4 w-4 text-cyan-400" />
              Live Backend SQL Query Inspector
            </div>
            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-cyan-300 leading-relaxed whitespace-pre-wrap">
              {simulatedQuery}
            </pre>
          </div>
          <p className="mt-4 text-xs text-slate-400 leading-relaxed">
            Notice how in <strong className="text-rose-300">Vulnerable Mode</strong>, your single quote closes the SQL string early and turns <code className="text-slate-200">OR &apos;1&apos;=&apos;1</code> into SQL logic. In <strong className="text-emerald-300">Secure Mode</strong>, <code className="text-slate-200">$1</code> binds it as pure data.
          </p>
        </div>
      </div>
    </div>
  );
}

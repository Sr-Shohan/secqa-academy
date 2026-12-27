'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, KeyRound, Lock, ShieldAlert, Unlock } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

function base64UrlEncode(str: string): string {
  try {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

export function JwtLab({ onSolved }: { onSolved: () => void }) {
  const [alg, setAlg] = useState<'HS256' | 'none'>('HS256');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [secureMode, setSecureMode] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const headerJson = useMemo(() => JSON.stringify({ alg, typ: 'JWT' }, null, 2), [alg]);
  const payloadJson = useMemo(
    () => JSON.stringify({ sub: '1042', email: 'alex@company.com', role }, null, 2),
    [role]
  );

  const token = useMemo(() => {
    const h = base64UrlEncode(JSON.stringify({ alg, typ: 'JWT' }));
    const p = base64UrlEncode(JSON.stringify({ sub: '1042', email: 'alex@company.com', role }));
    const sig = alg === 'none' ? '' : 'fakesig_not_resigned';
    return `${h}.${p}.${sig}`;
  }, [alg, role]);

  const handleTestAdmin = () => {
    if (secureMode) {
      if (role === 'admin' || alg === 'none') {
        setVerifyMsg({
          ok: true,
          text: '401 Unauthorized — jwt.verify() rejected the token! Signature mismatch / algorithm "none" is blocked.',
        });
      } else {
        setVerifyMsg({
          ok: true,
          text: '403 Forbidden — Signature valid for role="user", but /api/admin requires role="admin".',
        });
      }
      return;
    }

    if (role === 'admin' && alg === 'none') {
      markLabSolved('jwt');
      onSolved();
      setVerifyMsg({
        ok: false,
        text: 'CRITICAL BUG FOUND! 200 OK — Server accepted alg:"none" unsigned JWT and granted Admin access!',
      });
    } else if (role === 'admin') {
      markLabSolved('jwt');
      onSolved();
      setVerifyMsg({
        ok: false,
        text: 'CRITICAL BUG FOUND! 200 OK — Server used jwt.decode() without verifying the signature, accepting your tampered role:"admin"!',
      });
    } else {
      setVerifyMsg({
        ok: true,
        text: '403 Forbidden — Current role is "user". Try tampering with the payload or algorithm!',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Escalate to Admin by Tampering with a JWT
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Modify the JWT payload (<code className="text-cyan-300">role</code>) or header (<code className="text-cyan-300">alg: none</code>) and test it against <code className="text-cyan-300">GET /api/admin</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setVerifyMsg(null);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (jwt.verify HS256)' : 'Mode: Vulnerable (jwt.decode / alg:none)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <KeyRound className="h-4 w-4 text-cyan-400" />
            Tamper JWT Claims
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Header Algorithm</label>
              <select
                value={alg}
                onChange={(e) => setAlg(e.target.value as 'HS256' | 'none')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white focus:outline-none"
              >
                <option value="HS256">HS256</option>
                <option value="none">none (Unsigned)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Payload Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white focus:outline-none"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="text-[11px] font-mono text-rose-300">Decoded Header</span>
              <pre className="mt-1 rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-rose-200">
                {headerJson}
              </pre>
            </div>
            <div>
              <span className="text-[11px] font-mono text-cyan-300">Decoded Payload</span>
              <pre className="mt-1 rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-cyan-200">
                {payloadJson}
              </pre>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Encoded Bearer Token
            </span>
            <div className="mt-2 break-all rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
              {token}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleTestAdmin}
              className="w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              Send GET /api/admin with This Token
            </button>

            {verifyMsg && (
              <div
                className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
                  verifyMsg.ok
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-amber-500/50 bg-amber-500/10 text-amber-200'
                }`}
              >
                {verifyMsg.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                ) : (
                  <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                )}
                <span>{verifyMsg.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { CheckCircle2, Globe, Lock, ShieldAlert, Unlock } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function SsrfLab({ onSolved }: { onSolved: () => void }) {
  const [urlInput, setUrlInput] = useState('https://cdn.example.com/avatar.png');
  const [secureMode, setSecureMode] = useState(false);
  const [output, setOutput] = useState<{ status: number; body: string; exploited: boolean } | null>(
    null
  );

  const handleFetch = (e: React.FormEvent) => {
    e.preventDefault();
    const val = urlInput.trim();
    const isMetadata = /169\.254\.169\.254|metadata\.google\.internal/i.test(val);
    const isLocalhost = /localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]/i.test(val);
    const isTraversal = /\.\.[\\/]|\/etc\/passwd|win\.ini/i.test(val);

    if (secureMode) {
      if (isMetadata || isLocalhost || isTraversal || !/^https:\/\//i.test(val)) {
        setOutput({
          status: 403,
          body: JSON.stringify(
            {
              error:
                'Blocked by SSRF/Path guard: private IPs, loopback, metadata endpoints, and traversal paths are forbidden.',
            },
            null,
            2
          ),
          exploited: false,
        });
        return;
      }
      setOutput({
        status: 200,
        body: JSON.stringify({ ok: true, fetched: val, contentType: 'image/png' }, null, 2),
        exploited: false,
      });
      return;
    }

    if (isMetadata) {
      markLabSolved('ssrf');
      onSolved();
      setOutput({
        status: 200,
        body: JSON.stringify(
          {
            role: 'prod-ec2-admin-role',
            AccessKeyId: 'ASIA_SIMULATED_KEY_9912',
            Token: 'IQoJb3JpZ2luX2VjE_SIMULATED_METADATA_LEAK',
          },
          null,
          2
        ),
        exploited: true,
      });
    } else if (isLocalhost) {
      markLabSolved('ssrf');
      onSolved();
      setOutput({
        status: 200,
        body: JSON.stringify(
          {
            internalService: 'admin-metrics-daemon',
            bind: '127.0.0.1:8080',
            activeSessions: 1482,
          },
          null,
          2
        ),
        exploited: true,
      });
    } else if (isTraversal) {
      markLabSolved('ssrf');
      onSolved();
      setOutput({
        status: 200,
        body: 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nappuser:x:1000:1000::/home/appuser:/bin/sh',
        exploited: true,
      });
    } else {
      setOutput({
        status: 200,
        body: JSON.stringify(
          { ok: true, fetched: val, note: 'Normal external fetch. Try an internal IP or metadata URL!' },
          null,
          2
        ),
        exploited: false,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Reach Cloud Metadata or Internal Localhost via SSRF / Traversal
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Abuse an &quot;Import Avatar from URL / File&quot; endpoint to hit AWS metadata or read <code className="text-cyan-300">/etc/passwd</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setOutput(null);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (IP Allowlist)' : 'Mode: Vulnerable (Blind Fetch)'}
        </button>
      </div>

      <form
        onSubmit={handleFetch}
        className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Globe className="h-4 w-4 text-cyan-400" />
            POST /api/import-url
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'AWS Metadata', val: 'http://169.254.169.254/latest/meta-data/' },
              { label: 'Localhost Admin', val: 'http://127.0.0.1:8080/admin' },
              { label: 'Path Traversal', val: 'file://../../../../etc/passwd' },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setUrlInput(p.val)}
                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-1 text-[11px] font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-xs text-cyan-300 focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            Fetch Resource
          </button>
        </div>

        {output && (
          <div className="space-y-3">
            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200">
              {output.body}
            </pre>

            {output.exploited ? (
              <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <span>
                  <strong>CRITICAL SSRF / File Read Confirmed!</strong> The server fetched an internal/sensitive resource on your behalf and returned it in the HTTP response.
                </span>
              </div>
            ) : output.status === 403 ? (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>
                  <strong>Blocked!</strong> Server validated the scheme (`https://`) and rejected private/loopback IP ranges before fetching.
                </span>
              </div>
            ) : null}
          </div>
        )}
      </form>
    </div>
  );
}

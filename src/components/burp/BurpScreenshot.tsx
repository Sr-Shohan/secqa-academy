'use client';

import { useState } from 'react';
import { BurpScreenshotType } from '@/data/burpPath';

const BURP_TABS = ['Dashboard', 'Target', 'Proxy', 'Intruder', 'Repeater', 'Decoder', 'Comparer'];

function BurpWindowChrome({
  activeTab,
  subTabs,
  activeSubTab,
  caption,
  children,
}: {
  activeTab: string;
  subTabs?: string[];
  activeSubTab?: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-xl border border-neutral-800 bg-[#12151C] overflow-hidden shadow-lg">
      {/* Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#181C25] px-4 py-2 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-semibold text-slate-200">
            Burp Suite Community — Interactive Demo
          </span>
        </div>
        <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300 border border-amber-500/30">
          Clickable Simulator
        </span>
      </div>

      {/* Main Burp Top Tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-800 bg-[#141821] px-3 pt-2 text-xs">
        {BURP_TABS.map((t) => (
          <span
            key={t}
            className={`rounded-t-md px-3 py-1.5 font-medium ${
              t === activeTab
                ? 'bg-[#1E2430] text-amber-400 border-t-2 border-amber-500 font-semibold'
                : 'text-slate-400'
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Sub-Tabs */}
      {subTabs && (
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-800 bg-[#1E2430] px-4 py-1.5 text-[11px]">
          {subTabs.map((st) => (
            <span
              key={st}
              className={
                st === activeSubTab
                  ? 'text-white font-semibold underline decoration-amber-400 underline-offset-4'
                  : 'text-slate-400'
              }
            >
              {st}
            </span>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="p-3 sm:p-4 text-xs overflow-x-auto no-scrollbar">{children}</div>

      <figcaption className="border-t border-slate-800/80 bg-[#0D1017] px-4 py-2.5 text-[11px] text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
}

function ProxySetupDemo({ caption }: { caption: string }) {
  const [running, setRunning] = useState(true);
  const [browserOpen, setBrowserOpen] = useState(false);

  return (
    <BurpWindowChrome
      activeTab="Proxy"
      subTabs={['Intercept', 'HTTP history', 'WebSockets history', 'Proxy settings']}
      activeSubTab="Proxy settings"
      caption={caption}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-lg border border-slate-700 bg-[#0B0E14] p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-200">Proxy Listeners</span>
            <span className="font-mono text-[10px] text-amber-300">Step 1: Toggle</span>
          </div>
          <label className="flex items-center justify-between rounded border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-[11px] cursor-pointer hover:border-slate-600">
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={running}
                onChange={(e) => setRunning(e.target.checked)}
                className="accent-amber-500 cursor-pointer"
              />
              <span className={running ? 'text-emerald-300' : 'text-rose-300'}>
                {running ? 'Running' : 'Stopped'}
              </span>
            </span>
            <span className="text-slate-300">127.0.0.1:8080</span>
          </label>
        </div>

        <div className="rounded-lg border border-slate-700 bg-[#0B0E14] p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-200">Built-In Browser</span>
            <span className="font-mono text-[10px] text-emerald-300">Step 2: Launch</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => running && setBrowserOpen((v) => !v)}
              disabled={!running}
              className={`rounded px-3 py-1.5 font-bold transition-colors cursor-pointer ${
                running
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {browserOpen ? 'Close browser' : 'Open browser'}
            </button>
            <span className="font-mono text-[10px] text-slate-400">
              {!running
                ? 'Enable listener first'
                : browserOpen
                ? 'HTTPS capture active -> 200 OK'
                : 'Ready (CA cert pre-trusted)'}
            </span>
          </div>
        </div>
      </div>
    </BurpWindowChrome>
  );
}

function InterceptDemo({ caption }: { caption: string }) {
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [action, setAction] = useState<'paused' | 'forwarded' | 'dropped'>('paused');

  return (
    <BurpWindowChrome
      activeTab="Proxy"
      subTabs={['Intercept', 'HTTP history', 'Proxy settings']}
      activeSubTab="Intercept"
      caption={caption}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAction('forwarded')}
            className="rounded bg-amber-500 px-3 py-1 font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            Forward (Ctrl+F)
          </button>
          <button
            type="button"
            onClick={() => setAction('dropped')}
            className="rounded bg-slate-800 px-3 py-1 text-slate-300 border border-slate-700 hover:bg-slate-700 cursor-pointer"
          >
            Drop
          </button>
          <button
            type="button"
            onClick={() => setRole((r) => (r === 'user' ? 'admin' : 'user'))}
            className="rounded bg-cyan-500/15 px-3 py-1 font-mono text-[11px] text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/25 cursor-pointer"
          >
            Tamper role -&gt; {role === 'user' ? '"admin"' : '"user"'}
          </button>
          <button
            type="button"
            onClick={() => setAction('paused')}
            className="ml-auto font-mono text-[10px] text-slate-400 hover:text-white cursor-pointer"
          >
            Reset
          </button>
        </div>

        <pre className="rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] text-slate-300 overflow-x-auto leading-relaxed">
{`PATCH /api/v1/users/me HTTP/1.1
Host: staging.yourapp.com
Content-Type: application/json

{
  "fullName": "Alex QA",
  `}
          <span
            className={`px-1 rounded border ${
              role === 'admin'
                ? 'bg-amber-500/25 text-amber-200 border-amber-500/40'
                : 'bg-slate-800 text-slate-200 border-slate-700'
            }`}
          >
            {`"role": "${role}"`}
          </span>
          {`\n}`}
        </pre>

        {action === 'forwarded' && (
          <div
            className={`rounded border px-3 py-2 font-mono text-[11px] ${
              role === 'admin'
                ? 'border-amber-500/50 bg-amber-500/10 text-amber-200'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
            }`}
          >
            {role === 'admin'
              ? '200 OK — Escalated! Server blindly trusted tampered "role": "admin"!'
              : '200 OK — Normal update applied with "role": "user". Try tampering role first!'}
          </div>
        )}
        {action === 'dropped' && (
          <div className="rounded border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-[11px] text-slate-300">
            Request dropped — never reached the server.
          </div>
        )}
      </div>
    </BurpWindowChrome>
  );
}

const SITE_MAP_ITEMS = [
  { url: 'https://staging.yourapp.com/api/v1/auth/login', inScope: true, staticAsset: false, hasParams: true },
  { url: 'https://staging.yourapp.com/api/v1/invoices/1042', inScope: true, staticAsset: false, hasParams: true },
  { url: 'https://staging.yourapp.com/assets/logo.png', inScope: true, staticAsset: true, hasParams: false },
  { url: 'https://staging.yourapp.com/api/v1/internal/users-export', inScope: true, staticAsset: false, hasParams: false },
  { url: 'https://www.google-analytics.com/collect', inScope: false, staticAsset: false, hasParams: true },
  { url: 'https://cdn.jsdelivr.net/npm/app.css', inScope: false, staticAsset: true, hasParams: false },
];

function ScopeDemo({ caption }: { caption: string }) {
  const [inScopeOnly, setInScopeOnly] = useState(true);
  const [hideStatic, setHideStatic] = useState(true);
  const [paramsOnly, setParamsOnly] = useState(false);

  const visible = SITE_MAP_ITEMS.filter(
    (item) =>
      (!inScopeOnly || item.inScope) &&
      (!hideStatic || !item.staticAsset) &&
      (!paramsOnly || item.hasParams)
  );

  return (
    <BurpWindowChrome
      activeTab="Target"
      subTabs={['Site map', 'Scope', 'Issue definitions']}
      activeSubTab="Site map"
      caption={caption}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] space-y-1.5 min-h-[130px]">
          <div className="text-slate-400 font-sans font-semibold mb-1">
            Filtered Site Map ({visible.length}/{SITE_MAP_ITEMS.length})
          </div>
          {visible.length === 0 ? (
            <div className="text-slate-500">No items match active filters.</div>
          ) : (
            visible.map((item) => (
              <div
                key={item.url}
                className={`truncate ${
                  item.url.includes('internal')
                    ? 'text-amber-300 font-semibold'
                    : item.inScope
                    ? 'text-emerald-300'
                    : 'text-slate-500'
                }`}
              >
                {item.inScope ? '•' : '×'} {item.url.replace('https://', '')}
              </div>
            ))
          )}
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#0B0E14] p-3 space-y-2">
          <div className="font-semibold text-slate-200">HTTP History Display Filter</div>
          <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={inScopeOnly}
              onChange={(e) => setInScopeOnly(e.target.checked)}
              className="accent-amber-500 cursor-pointer"
            />
            Show only in-scope items
          </label>
          <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={hideStatic}
              onChange={(e) => setHideStatic(e.target.checked)}
              className="accent-amber-500 cursor-pointer"
            />
            Hide CSS, images, general binary
          </label>
          <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={paramsOnly}
              onChange={(e) => setParamsOnly(e.target.checked)}
              className="accent-amber-500 cursor-pointer"
            />
            Show only parameterized requests
          </label>
        </div>
      </div>
    </BurpWindowChrome>
  );
}

function RepeaterDemo({ caption }: { caption: string }) {
  const [invoiceId, setInvoiceId] = useState<'1042' | '1041'>('1042');
  const [sent, setSent] = useState(false);

  const responseText =
    invoiceId === '1042'
      ? `HTTP/1.1 200 OK\n{\n  "invoiceId": 1042,\n  "owner": "you@company.com",\n  "total": "$149.00"\n}`
      : `HTTP/1.1 200 OK  <-- IDOR!\n{\n  "invoiceId": 1041,\n  "owner": "priya@customer.com",\n  "total": "$2,450.00"\n}`;

  return (
    <BurpWindowChrome
      activeTab="Repeater"
      subTabs={['1: IDOR Invoice', '2: SQLi Login', '+']}
      activeSubTab="1: IDOR Invoice"
      caption={caption}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSent(true)}
            className="rounded bg-amber-500 px-4 py-1 font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            Send
          </button>
          <button
            type="button"
            onClick={() => {
              setInvoiceId('1042');
              setSent(false);
            }}
            className={`rounded px-2.5 py-1 font-mono text-[11px] border cursor-pointer ${
              invoiceId === '1042'
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            ID: 1042 (Yours)
          </button>
          <button
            type="button"
            onClick={() => {
              setInvoiceId('1041');
              setSent(false);
            }}
            className={`rounded px-2.5 py-1 font-mono text-[11px] border cursor-pointer ${
              invoiceId === '1041'
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            ID: 1041 (Other User)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
              Request
            </div>
            <pre className="font-mono text-[11px] text-slate-200 overflow-x-auto leading-relaxed">
{`GET /api/v1/invoices/`}
              <span
                className={`px-1 rounded border ${
                  invoiceId === '1041'
                    ? 'bg-rose-500/30 text-rose-200 border-rose-500/50'
                    : 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
                }`}
              >
                {invoiceId}
              </span>
              {` HTTP/1.1
Host: staging.yourapp.com
Authorization: Bearer <USER_B_TOKEN>`}
            </pre>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <div className="text-[10px] uppercase tracking-wider text-amber-400 mb-1.5">
              Response
            </div>
            {sent ? (
              <pre
                className={`font-mono text-[11px] overflow-x-auto leading-relaxed ${
                  invoiceId === '1041' ? 'text-amber-300' : 'text-emerald-300'
                }`}
              >
                {responseText}
              </pre>
            ) : (
              <div className="font-mono text-[11px] text-slate-500 pt-3">
                Click &quot;Send&quot; to inspect the server response.
              </div>
            )}
          </div>
        </div>
      </div>
    </BurpWindowChrome>
  );
}

const INTRUDER_ROWS = [
  { id: 1, payload: 'backup', status: 404, length: 198 },
  { id: 2, payload: 'config', status: 404, length: 198 },
  { id: 3, payload: 'metrics', status: 200, length: 4820 },
  { id: 4, payload: 'debug', status: 403, length: 312 },
];

function IntruderDemo({ caption }: { caption: string }) {
  const [shown, setShown] = useState(3);
  const [sortBy, setSortBy] = useState<'id' | 'length'>('id');

  const rows = [...INTRUDER_ROWS.slice(0, shown)].sort((a, b) =>
    sortBy === 'length' ? b.length - a.length : a.id - b.id
  );

  return (
    <BurpWindowChrome
      activeTab="Intruder"
      subTabs={['Positions', 'Payloads', 'Attack results']}
      activeSubTab="Attack results"
      caption={caption}
    >
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-slate-300">
            Payload: <code className="text-cyan-300">/api/v1/§FUZZ§</code>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShown(4)}
              className="rounded bg-amber-500 px-2.5 py-1 font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              Run All
            </button>
            <button
              type="button"
              onClick={() => setSortBy((s) => (s === 'id' ? 'length' : 'id'))}
              className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-emerald-300 hover:border-emerald-500/50 cursor-pointer"
            >
              Sort: {sortBy === 'id' ? 'Request #' : 'Length (desc)'}
            </button>
          </div>
        </div>
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-3 py-1.5">Req</th>
                <th className="px-3 py-1.5">Payload</th>
                <th className="px-3 py-1.5">Status</th>
                <th className="px-3 py-1.5">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {rows.map((r) => (
                <tr
                  key={r.id}
                  className={
                    r.status === 200
                      ? 'bg-amber-500/15 text-amber-200 font-bold'
                      : 'text-slate-400'
                  }
                >
                  <td className="px-3 py-1.5">{r.id}</td>
                  <td className="px-3 py-1.5">{r.payload}</td>
                  <td className={`px-3 py-1.5 ${r.status === 200 ? 'text-emerald-300' : ''}`}>
                    {r.status}
                  </td>
                  <td className="px-3 py-1.5">
                    {r.length.toLocaleString()} {r.status === 200 ? '<- Anomaly!' : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </BurpWindowChrome>
  );
}

function DecoderDemo({ caption }: { caption: string }) {
  const [input, setInput] = useState('eyJ1c2VySWQiOjEwNDIsInJvbGUiOiJ1c2VyIn0=');
  const [output, setOutput] = useState('{"userId":1042,"role":"user"}');

  const decode = () => {
    try {
      setOutput(atob(input.trim()));
    } catch {
      setOutput('Invalid Base64 string');
    }
  };

  const encode = () => {
    try {
      setOutput(btoa(input));
    } catch {
      setOutput('Encoding failed');
    }
  };

  return (
    <BurpWindowChrome activeTab="Decoder" caption={caption}>
      <div className="space-y-3 font-mono text-[11px]">
        <div className="space-y-1">
          <span className="block text-[10px] text-slate-400">1. Input (try editing!)</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-cyan-300 focus:border-amber-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2 font-sans">
          <button
            type="button"
            onClick={decode}
            className="rounded bg-amber-500/20 px-3 py-1 text-amber-300 border border-amber-500/40 font-semibold hover:bg-amber-500/30 cursor-pointer"
          >
            Decode Base64
          </button>
          <button
            type="button"
            onClick={encode}
            className="rounded bg-slate-800 px-3 py-1 text-slate-200 border border-slate-700 hover:bg-slate-700 cursor-pointer"
          >
            Encode Base64
          </button>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/15 p-3">
          <span className="block text-[10px] text-emerald-400 mb-1">2. Live Output</span>
          <span className="text-emerald-200 break-all">{output}</span>
        </div>
      </div>
    </BurpWindowChrome>
  );
}

const WORKFLOW_STEPS = [
  { step: '1. Browse', desc: 'Intercept OFF', detail: 'Click through the feature normally so Burp logs every API call in HTTP history.' },
  { step: '2. Scope', desc: 'In-scope only', detail: 'Add your target host to Target -> Scope and hide third-party analytics noise.' },
  { step: '3. Repeater', desc: 'Auth & IDOR', detail: 'Press Ctrl+R. Strip token (expect 401), swap User B token (expect 403/404).' },
  { step: '4. Fuzz', desc: 'SQLi / XSS / Mass', detail: 'Test quotes, XSS tags, negative prices, and extra JSON fields like role:"admin".' },
  { step: '5. Export', desc: 'Copy as cURL', detail: 'Right-click the failing request -> Copy as curl command for your Jira/Bounty PoC.' },
];

function WorkflowDemo({ caption }: { caption: string }) {
  const [active, setActive] = useState(0);

  return (
    <BurpWindowChrome activeTab="Proxy" subTabs={['HTTP history']} activeSubTab="HTTP history" caption={caption}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {WORKFLOW_STEPS.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-lg border p-3 transition-colors cursor-pointer ${
                active === idx
                  ? 'border-amber-500 bg-amber-500/15 text-amber-200'
                  : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className={`font-bold ${active === idx ? 'text-amber-300' : 'text-slate-200'}`}>
                {item.step}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs text-slate-200">
          <strong className="text-amber-300 mr-1.5">Minute {active + 1}:</strong>
          {WORKFLOW_STEPS[active].detail}
        </div>
      </div>
    </BurpWindowChrome>
  );
}

export function BurpScreenshot({
  type,
  caption,
}: {
  type: BurpScreenshotType;
  caption: string;
}) {
  if (type === 'proxy-setup') return <ProxySetupDemo caption={caption} />;
  if (type === 'intercept') return <InterceptDemo caption={caption} />;
  if (type === 'scope') return <ScopeDemo caption={caption} />;
  if (type === 'repeater') return <RepeaterDemo caption={caption} />;
  if (type === 'intruder') return <IntruderDemo caption={caption} />;
  if (type === 'decoder') return <DecoderDemo caption={caption} />;
  return <WorkflowDemo caption={caption} />;
}

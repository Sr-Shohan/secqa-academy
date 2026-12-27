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
    <figure className="rounded-2xl border border-slate-700/80 bg-[#12151C] overflow-hidden shadow-2xl shadow-black/50">
      {/* macOS/Windows Burp Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#181C25] px-4 py-2 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-semibold text-slate-200">
            Burp Suite Community Edition — Temporary Project
          </span>
        </div>
        <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300 border border-amber-500/30">
          Annotated UI Screenshot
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
      <div className="p-4 text-xs">{children}</div>

      <figcaption className="border-t border-slate-800/80 bg-[#0D1017] px-4 py-2.5 text-[11px] text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
}

export function BurpScreenshot({
  type,
  caption,
}: {
  type: BurpScreenshotType;
  caption: string;
}) {
  if (type === 'proxy-setup') {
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
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/40">
                1. Verify Running
              </span>
            </div>
            <div className="rounded border border-slate-800 bg-slate-950 p-2 font-mono text-[11px]">
              <div className="grid grid-cols-3 text-slate-500 pb-1 border-b border-slate-800">
                <span>Running</span>
                <span>Interface</span>
                <span>Port</span>
              </div>
              <div className="grid grid-cols-3 pt-1.5 text-emerald-300">
                <span>[x] Yes</span>
                <span>127.0.0.1</span>
                <span>8080</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-[#0B0E14] p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-200">Built-In Browser</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/40">
                2. Click Open Browser
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded bg-slate-800 px-3 py-1.5 font-semibold text-slate-300 border border-slate-700">
                Intercept is off
              </span>
              <span className="rounded bg-amber-500 px-3 py-1.5 font-bold text-slate-950 shadow">
                Open browser
              </span>
              <span className="rounded bg-slate-800 px-3 py-1.5 text-slate-400 border border-slate-700">
                Import CA cert (http://burpsuite)
              </span>
            </div>
          </div>
        </div>
      </BurpWindowChrome>
    );
  }

  if (type === 'intercept') {
    return (
      <BurpWindowChrome
        activeTab="Proxy"
        subTabs={['Intercept', 'HTTP history', 'Proxy settings']}
        activeSubTab="Intercept"
        caption={caption}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-amber-500 px-3 py-1 font-bold text-slate-950">
              Forward (Ctrl+F)
            </span>
            <span className="rounded bg-slate-800 px-3 py-1 text-slate-300 border border-slate-700">
              Drop
            </span>
            <span className="rounded bg-rose-500/20 px-3 py-1 font-semibold text-rose-300 border border-rose-500/40">
              Intercept is on
            </span>
            <span className="ml-auto text-[11px] text-cyan-300 font-mono">
              1. Edit JSON below -&gt; 2. Click Forward
            </span>
          </div>
          <pre className="rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] text-slate-300 overflow-x-auto leading-relaxed">
{`PATCH /api/v1/users/me HTTP/1.1
Host: staging.yourapp.com
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Content-Type: application/json

{
  "fullName": "Alex QA",
  `}
            <span className="bg-amber-500/25 text-amber-200 px-1 rounded border border-amber-500/40">
              {`"role": "admin"   <-- Added in Intercept!`}
            </span>
            {`\n}`}
          </pre>
        </div>
      </BurpWindowChrome>
    );
  }

  if (type === 'scope') {
    return (
      <BurpWindowChrome
        activeTab="Target"
        subTabs={['Site map', 'Scope', 'Issue definitions']}
        activeSubTab="Site map"
        caption={caption}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-[11px] space-y-1.5">
            <div className="text-slate-400 font-sans font-semibold text-[11px] mb-1">
              Site Map Tree
            </div>
            <div className="text-emerald-300 font-semibold">
              ▾ https://staging.yourapp.com  [IN SCOPE]
            </div>
            <div className="pl-4 text-slate-300">├── /api/v1/auth/login</div>
            <div className="pl-4 text-slate-300">├── /api/v1/invoices/1042</div>
            <div className="pl-4 text-amber-300">└── /api/v1/internal/users-export</div>
            <div className="text-slate-500 line-through">▸ https://www.google-analytics.com</div>
            <div className="text-slate-500 line-through">▸ https://cdn.jsdelivr.net</div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#0B0E14] p-3 space-y-2">
            <div className="font-semibold text-slate-200">HTTP History Display Filter</div>
            <div className="space-y-1 text-[11px] text-slate-300">
              <div>
                <span className="text-emerald-400 font-mono">[x]</span> Show only in-scope items
              </div>
              <div>
                <span className="text-emerald-400 font-mono">[x]</span> Hide CSS, images, general binary
              </div>
              <div>
                <span className="text-emerald-400 font-mono">[x]</span> Show only parameterized requests
              </div>
            </div>
          </div>
        </div>
      </BurpWindowChrome>
    );
  }

  if (type === 'repeater') {
    return (
      <BurpWindowChrome
        activeTab="Repeater"
        subTabs={['1: IDOR Invoice', '2: SQLi Login', '+']}
        activeSubTab="1: IDOR Invoice"
        caption={caption}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="rounded bg-amber-500 px-4 py-1 font-bold text-slate-950">Send</span>
            <span className="text-[11px] text-cyan-300">
              Shortcut: Ctrl+R to send here, Ctrl+Space to fire request
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                Request (Modified)
              </div>
              <pre className="font-mono text-[11px] text-slate-200 overflow-x-auto leading-relaxed">
{`GET /api/v1/invoices/`}
                <span className="bg-rose-500/30 text-rose-200 px-1 rounded border border-rose-500/50">
                  1041
                </span>
                {` HTTP/1.1
Host: staging.yourapp.com
Authorization: Bearer <USER_B_TOKEN>`}
              </pre>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] uppercase tracking-wider text-amber-400 mb-1.5">
                Response (IDOR Confirmed!)
              </div>
              <pre className="font-mono text-[11px] text-emerald-300 overflow-x-auto leading-relaxed">
{`HTTP/1.1 200 OK
Content-Type: application/json

{
  "invoiceId": 1041,
  "ownerEmail": "priya@customer.com",
  "total": "$2,450.00"
}`}
              </pre>
            </div>
          </div>
        </div>
      </BurpWindowChrome>
    );
  }

  if (type === 'intruder') {
    return (
      <BurpWindowChrome
        activeTab="Intruder"
        subTabs={['Positions', 'Payloads', 'Attack results']}
        activeSubTab="Attack results"
        caption={caption}
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-300">
              Attack type: <strong className="text-amber-300">Sniper</strong> — Payload:{' '}
              <code className="text-cyan-300">/api/v1/§FUZZ§</code>
            </span>
            <span className="text-emerald-300 font-semibold">Sort by Status / Length</span>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
            <table className="w-full text-left font-mono text-[11px]">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="px-3 py-1.5">Request</th>
                  <th className="px-3 py-1.5">Payload</th>
                  <th className="px-3 py-1.5">Status</th>
                  <th className="px-3 py-1.5">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                <tr className="text-slate-400">
                  <td className="px-3 py-1.5">1</td>
                  <td className="px-3 py-1.5">backup</td>
                  <td className="px-3 py-1.5">404</td>
                  <td className="px-3 py-1.5">198</td>
                </tr>
                <tr className="text-slate-400">
                  <td className="px-3 py-1.5">2</td>
                  <td className="px-3 py-1.5">config</td>
                  <td className="px-3 py-1.5">404</td>
                  <td className="px-3 py-1.5">198</td>
                </tr>
                <tr className="bg-amber-500/15 text-amber-200 font-bold">
                  <td className="px-3 py-1.5">3</td>
                  <td className="px-3 py-1.5">metrics</td>
                  <td className="px-3 py-1.5 text-emerald-300">200</td>
                  <td className="px-3 py-1.5 text-emerald-300">4,820  &lt;-- Anomaly!</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </BurpWindowChrome>
    );
  }

  if (type === 'decoder') {
    return (
      <BurpWindowChrome activeTab="Decoder" caption={caption}>
        <div className="space-y-3 font-mono text-[11px]">
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <span className="block text-[10px] text-slate-400 mb-1">1. Encoded Input</span>
            <span className="text-cyan-300 break-all">
              eyJ1c2VySWQiOjEwNDIsInJvbGUiOiJ1c2VyIn0=
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-sans">
            <span className="rounded bg-amber-500/20 px-2.5 py-1 text-amber-300 border border-amber-500/40 font-semibold">
              Decode as -&gt; Base64
            </span>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/15 p-3">
            <span className="block text-[10px] text-emerald-400 mb-1">2. Decoded Output</span>
            <span className="text-emerald-200">{`{"userId":1042,"role":"user"}`}</span>
          </div>
        </div>
      </BurpWindowChrome>
    );
  }

  return (
    <BurpWindowChrome activeTab="Proxy" subTabs={['HTTP history']} activeSubTab="HTTP history" caption={caption}>
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center">
        {[
          { step: '1. Browse', desc: 'Intercept OFF' },
          { step: '2. Scope', desc: 'In-scope only' },
          { step: '3. Repeater', desc: 'Auth & IDOR' },
          { step: '4. Fuzz', desc: 'SQLi / XSS / Mass' },
          { step: '5. Export', desc: 'Copy as cURL' },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-lg border border-slate-800 bg-slate-950 p-3"
          >
            <div className="font-bold text-amber-300">{item.step}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
          </div>
        ))}
      </div>
    </BurpWindowChrome>
  );
}

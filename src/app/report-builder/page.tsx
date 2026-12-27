'use client';

import { useMemo, useState } from 'react';
import { FileText, ShieldAlert } from 'lucide-react';
import { CopyButton } from '@/components/CopyButton';

type AV = 'N' | 'A' | 'L' | 'P';
type AC = 'L' | 'H';
type PR = 'N' | 'L' | 'H';
type UI = 'N' | 'R';
type S = 'U' | 'C';
type CIA = 'N' | 'L' | 'H';

function calculateCvss31(m: {
  av: AV;
  ac: AC;
  pr: PR;
  ui: UI;
  s: S;
  c: CIA;
  i: CIA;
  a: CIA;
}) {
  const avMap: Record<AV, number> = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
  const acMap: Record<AC, number> = { L: 0.77, H: 0.44 };
  const prMapUnchanged: Record<PR, number> = { N: 0.85, L: 0.62, H: 0.27 };
  const prMapChanged: Record<PR, number> = { N: 0.85, L: 0.68, H: 0.5 };
  const uiMap: Record<UI, number> = { N: 0.85, R: 0.62 };
  const ciaMap: Record<CIA, number> = { N: 0, L: 0.22, H: 0.56 };

  const prVal = m.s === 'C' ? prMapChanged[m.pr] : prMapUnchanged[m.pr];
  const iss = 1 - (1 - ciaMap[m.c]) * (1 - ciaMap[m.i]) * (1 - ciaMap[m.a]);

  const impact =
    m.s === 'U'
      ? 6.42 * iss
      : 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);

  const exploitability = 8.22 * avMap[m.av] * acMap[m.ac] * prVal * uiMap[m.ui];

  let base = 0;
  if (impact > 0) {
    const raw = m.s === 'U' ? Math.min(impact + exploitability, 10) : Math.min(1.08 * (impact + exploitability), 10);
    base = Math.ceil(raw * 10) / 10;
  }

  let severity: 'None' | 'Low' | 'Medium' | 'High' | 'Critical' = 'None';
  if (base >= 9.0) severity = 'Critical';
  else if (base >= 7.0) severity = 'High';
  else if (base >= 4.0) severity = 'Medium';
  else if (base > 0) severity = 'Low';

  const vector = `CVSS:3.1/AV:${m.av}/AC:${m.ac}/PR:${m.pr}/UI:${m.ui}/S:${m.s}/C:${m.c}/I:${m.i}/A:${m.a}`;
  return { score: base.toFixed(1), severity, vector };
}

const PRESETS = [
  {
    label: 'IDOR (Invoice PII Leak)',
    title: 'IDOR on GET /api/v1/invoices/{id} leaks other users’ billing details',
    endpoint: 'GET https://app.example.com/api/v1/invoices/1041',
    steps:
      '1. Log in as User A (ID 1041) and create an invoice.\n2. Log in as User B (ID 1042) in a separate browser/session.\n3. Replay GET /api/v1/invoices/1041 with User B’s Bearer token in Burp Repeater.\n4. Observe 200 OK returning User A’s invoice JSON and card last-4 digits.',
    impact:
      'Any authenticated user can enumerate sequential invoice IDs and download sensitive billing PII for all customers.',
    fix: 'Scope the database query by authenticated user: WHERE id = $1 AND owner_id = req.user.id.',
    metrics: { av: 'N' as AV, ac: 'L' as AC, pr: 'L' as PR, ui: 'N' as UI, s: 'U' as S, c: 'H' as CIA, i: 'N' as CIA, a: 'N' as CIA },
  },
  {
    label: 'Stored XSS (Comment)',
    title: 'Stored XSS in Ticket Comments executes arbitrary JavaScript',
    endpoint: 'POST https://app.example.com/api/v1/comments',
    steps:
      '1. Post a comment containing <img src=x onerror=alert(document.domain)>.\n2. Open the ticket as another user (e.g. Support Admin).\n3. Observe JavaScript executing in the victim’s browser context.',
    impact:
      'An attacker can perform authenticated actions as any admin or user who views the comment.',
    fix: 'HTML-encode user input on output and sanitize any rich HTML with DOMPurify + enforce CSP.',
    metrics: { av: 'N' as AV, ac: 'L' as AC, pr: 'L' as PR, ui: 'R' as UI, s: 'C' as S, c: 'L' as CIA, i: 'L' as CIA, a: 'N' as CIA },
  },
  {
    label: 'SQL Injection (Auth Bypass)',
    title: 'SQL Injection in /api/login allows unauthenticated Admin bypass',
    endpoint: 'POST https://app.example.com/api/login',
    steps:
      "1. Send POST /api/login with {\"email\": \"' OR '1'='1\", \"password\": \"test\"}.\n2. Observe 200 OK returning an authenticated Admin session token.",
    impact:
      'Complete authentication bypass and potential full database compromise without valid credentials.',
    fix: 'Replace string concatenation with parameterized queries / prepared statements.',
    metrics: { av: 'N' as AV, ac: 'L' as AC, pr: 'N' as PR, ui: 'N' as UI, s: 'U' as S, c: 'H' as CIA, i: 'H' as CIA, a: 'H' as CIA },
  },
];

export default function ReportBuilderPage() {
  const [format, setFormat] = useState<'bounty' | 'jira'>('bounty');
  const [title, setTitle] = useState(PRESETS[0].title);
  const [endpoint, setEndpoint] = useState(PRESETS[0].endpoint);
  const [steps, setSteps] = useState(PRESETS[0].steps);
  const [impact, setImpact] = useState(PRESETS[0].impact);
  const [fix, setFix] = useState(PRESETS[0].fix);

  const [av, setAv] = useState<AV>('N');
  const [ac, setAc] = useState<AC>('L');
  const [pr, setPr] = useState<PR>('L');
  const [ui, setUi] = useState<UI>('N');
  const [s, setS] = useState<S>('U');
  const [c, setC] = useState<CIA>('H');
  const [i, setI] = useState<CIA>('N');
  const [a, setA] = useState<CIA>('N');

  const cvss = useMemo(
    () => calculateCvss31({ av, ac, pr, ui, s, c, i, a }),
    [av, ac, pr, ui, s, c, i, a]
  );

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setTitle(p.title);
    setEndpoint(p.endpoint);
    setSteps(p.steps);
    setImpact(p.impact);
    setFix(p.fix);
    setAv(p.metrics.av);
    setAc(p.metrics.ac);
    setPr(p.metrics.pr);
    setUi(p.metrics.ui);
    setS(p.metrics.s);
    setC(p.metrics.c);
    setI(p.metrics.i);
    setA(p.metrics.a);
  };

  const markdown = useMemo(() => {
    if (format === 'jira') {
      return `## [SECURITY - ${cvss.severity.toUpperCase()}] ${title}

**Severity:** ${cvss.severity} (CVSS ${cvss.score})  
**CVSS Vector:** \`${cvss.vector}\`  
**Affected Endpoint:** \`${endpoint}\`

### Steps to Reproduce
${steps}

### Security Impact
${impact}

### Recommended Fix
${fix}

### QA Verification Criteria
- Confirm unauthorized/malicious input returns \`400\` / \`401\` / \`403\`.
- Add regression test to automated security suite.`;
    }

    return `# ${title}

- **Severity:** ${cvss.severity} (**CVSS v3.1: ${cvss.score}**)
- **Vector:** \`${cvss.vector}\`
- **Asset / Endpoint:** \`${endpoint}\`

## Summary & Impact
${impact}

## Steps to Reproduce (Proof of Concept)
${steps}

## Remediation
${fix}`;
  }, [format, title, endpoint, steps, impact, fix, cvss]);

  const sevColor =
    cvss.severity === 'Critical'
      ? 'text-rose-400 border-rose-500/40 bg-rose-500/15'
      : cvss.severity === 'High'
      ? 'text-amber-300 border-amber-500/40 bg-amber-500/15'
      : cvss.severity === 'Medium'
      ? 'text-cyan-300 border-cyan-500/40 bg-cyan-500/15'
      : 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0D1528] to-[#080D1A] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 mb-3">
            <FileText className="h-3.5 w-3.5" />
            <span>CVSS v3.1 Calculator &amp; Security Report Generator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Bug Bounty &amp; Jira Security Report Builder
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Calculate accurate CVSS v3.1 severity scores and generate clean, triager-ready Markdown reports in seconds.
          </p>
        </div>

        <div className={`rounded-2xl border px-5 py-3 text-center ${sevColor}`}>
          <span className="block text-[10px] uppercase tracking-wider opacity-80">CVSS v3.1 Score</span>
          <span className="font-mono text-2xl font-extrabold">
            {cvss.score} ({cvss.severity})
          </span>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 mr-1">Quick Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p)}
            className="rounded-lg border border-slate-800 bg-[#0B1120] px-3 py-1.5 text-xs text-cyan-300 hover:border-cyan-500/50 cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: CVSS + Form */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 space-y-4">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-400">
              <ShieldAlert className="h-4 w-4" />
              CVSS v3.1 Base Metrics
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Attack Vector</label>
                <select value={av} onChange={(e) => setAv(e.target.value as AV)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">Network (N)</option>
                  <option value="A">Adjacent (A)</option>
                  <option value="L">Local (L)</option>
                  <option value="P">Physical (P)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Complexity</label>
                <select value={ac} onChange={(e) => setAc(e.target.value as AC)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Privileges</label>
                <select value={pr} onChange={(e) => setPr(e.target.value as PR)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">None (N)</option>
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">User Interact</label>
                <select value={ui} onChange={(e) => setUi(e.target.value as UI)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">None (N)</option>
                  <option value="R">Required (R)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Scope</label>
                <select value={s} onChange={(e) => setS(e.target.value as S)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="U">Unchanged (U)</option>
                  <option value="C">Changed (C)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Confidentiality</label>
                <select value={c} onChange={(e) => setC(e.target.value as CIA)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">None (N)</option>
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Integrity</label>
                <select value={i} onChange={(e) => setI(e.target.value as CIA)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">None (N)</option>
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Availability</label>
                <select value={a} onChange={(e) => setA(e.target.value as CIA)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-white">
                  <option value="N">None (N)</option>
                  <option value="L">Low (L)</option>
                  <option value="H">High (H)</option>
                </select>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-xs text-cyan-300">
              {cvss.vector}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Vulnerability Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-white" />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Affected Endpoint</label>
              <input value={endpoint} onChange={(e) => setEndpoint(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 font-mono text-cyan-300" />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Steps to Reproduce</label>
              <textarea rows={4} value={steps} onChange={(e) => setSteps(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-white" />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Security Impact</label>
              <textarea rows={2} value={impact} onChange={(e) => setImpact(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-white" />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Recommended Fix</label>
              <textarea rows={2} value={fix} onChange={(e) => setFix(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2.5 text-white" />
            </div>
          </div>
        </div>

        {/* Right: Live Markdown Output */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFormat('bounty')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    format === 'bounty'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Bug Bounty Markdown
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('jira')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    format === 'jira'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Jira Security Ticket
                </button>
              </div>
              <CopyButton text={markdown} label="Copy Markdown" />
            </div>

            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-5 font-mono text-xs text-slate-200 leading-relaxed min-h-[420px]">
              {markdown}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

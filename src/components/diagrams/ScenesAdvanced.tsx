'use client';

import React from 'react';
import { SceneProps } from './ScenesCore';

const dash = (playing: boolean) =>
  `animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`;

/* 10. DevSecOps QA Pipeline — Conveyor with 3 sequential inspection gates */
export function PipelineGateScene({ isVuln, playing, id }: SceneProps) {
  const gates = [
    { x: 210, label: '401 Auth', sub: 'No Token' },
    { x: 356, label: '403 IDOR', sub: 'User B' },
    { x: 502, label: 'npm audit', sub: 'CVEs' },
  ];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-pipe`} d="M 146 110 L 626 110" />
      </defs>

      <line x1="146" y1="110" x2="626" y2="110" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2.5" strokeDasharray="7 7" className={dash(playing)} />

      {/* PR Source */}
      <rect x="26" y="76" width="120" height="68" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="86" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Sprint PR</text>
      <text x="86" y="124" textAnchor="middle" fill="#a3a3a3" fontSize="9" fontFamily="ui-monospace, monospace">New Feature</text>

      {/* 3 Gates */}
      {gates.map((g) => (
        <g key={g.label} opacity={isVuln ? 0.35 : 1}>
          <rect x={g.x} y="62" width="102" height="96" rx="10" fill={isVuln ? '#1a120d' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
          <text x={g.x + 51} y="102" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">{g.label}</text>
          <text x={g.x + 51} y="122" textAnchor="middle" fill="#a3a3a3" fontSize="9.5" fontFamily="ui-monospace, monospace">{isVuln ? 'SKIPPED' : g.sub}</text>
        </g>
      ))}

      {/* Production */}
      <rect x="626" y="76" width="108" height="68" rx="10" fill={isVuln ? '#2a1408' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="680" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Production</text>
      <text x="680" y="124" textAnchor="middle" fill={isVuln ? '#fdba74' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Bug Shipped' : 'Verified OK'}
      </text>

      {playing && (
        <circle r="5" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${id}-pipe`} /></animateMotion>
        </circle>
      )}
    </svg>
  );
}

/* 11. OSINT Fan-out — 1 passive source branching to 4 subdomains */
export function FanoutReconScene({ isVuln, playing, id }: SceneProps) {
  const subs = [
    { y: 24, name: 'www.target.com', status: 'Expected', hot: false },
    { y: 74, name: 'api.target.com', status: 'Auth Required', hot: false },
    { y: 124, name: 'staging-api.target.com', status: isVuln ? 'OPEN · NO VPN!' : 'VPN Locked', hot: true },
    { y: 174, name: 'old-blog.target.com', status: isVuln ? 'Dangling CNAME!' : 'Removed', hot: true },
  ];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <rect x="28" y="76" width="150" height="68" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="103" y="104" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">crt.sh + Dorks</text>
      <text x="103" y="122" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="ui-monospace, monospace">0 packets to target</text>

      {subs.map((s, i) => {
        const path = `M 178 110 C 310 110, 320 ${s.y + 18}, 442 ${s.y + 18}`;
        const active = s.hot && isVuln;
        const color = active ? '#ea580c' : s.hot && !isVuln ? '#10b981' : '#525252';
        return (
          <g key={s.name}>
            <defs><path id={`${id}-s${i}`} d={path} /></defs>
            <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeDasharray="5 5" className={dash(playing)} />
            <rect x="442" y={s.y} width="290" height="36" rx="7" fill={active ? '#2a1408' : '#14181e'} stroke={color} />
            <text x="458" y={s.y + 22} fill="#f5f5f5" fontSize="10.5" fontFamily="ui-monospace, monospace">{s.name}</text>
            <text x="716" y={s.y + 22} textAnchor="end" fill={active ? '#fb923c' : '#86efac'} fontSize="9" fontWeight="600" fontFamily="ui-monospace, monospace">
              {s.status}
            </text>
            {playing && (
              <circle r="3.8" fill={active ? '#fb923c' : '#34d399'}>
                <animateMotion dur="1.8s" begin={`${i * 0.25}s`} repeatCount="indefinite"><mpath href={`#${id}-s${i}`} /></animateMotion>
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* 12. Nmap Radar Ports — Expanding sonar rings hitting 4 ports */
export function RadarPortsScene({ isVuln, playing }: SceneProps) {
  const ports = [
    { x: 470, y: 54, p: ':80', st: 'HTTP' },
    { x: 616, y: 54, p: ':443', st: 'HTTPS' },
    { x: 470, y: 146, p: ':5432', st: isVuln ? 'OPEN DB!' : 'Filtered', risk: true },
    { x: 616, y: 146, p: ':6379', st: isVuln ? 'OPEN Redis!' : 'Filtered', risk: true },
  ];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      {/* Sonar Radar */}
      <g transform="translate(150, 110)">
        <circle r="24" fill="#171a21" stroke="#3f3f46" />
        <circle r="50" fill="none" stroke="rgba(148,163,184,0.2)" />
        <circle r="80" fill="none" stroke="rgba(148,163,184,0.12)" />
        {playing && (
          <circle r="32" fill="none" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2" className="animate-pulse-ring" />
        )}
        <text y="4" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">Nmap -sS</text>
      </g>

      {ports.map((pt) => {
        const hot = Boolean(pt.risk && isVuln);
        const col = hot ? '#ea580c' : '#10b981';
        return (
          <g key={pt.p}>
            <line x1="230" y1="110" x2={pt.x} y2={pt.y + 24} stroke={col} strokeWidth="1.4" strokeDasharray="4 6" className={dash(playing)} opacity="0.6" />
            <rect x={pt.x} y={pt.y} width="112" height="50" rx="8" fill={hot ? '#2a1408' : '#111815'} stroke={col} strokeWidth="1.5" />
            <text x={pt.x + 56} y={pt.y + 21} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">{pt.p}</text>
            <text x={pt.x + 56} y={pt.y + 38} textAnchor="middle" fill={hot ? '#fb923c' : '#86efac'} fontSize="9" fontFamily="ui-monospace, monospace">{pt.st}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* 13. OAuth Fork — Auth code forks toward attacker domain */
export function OauthForkScene({ isVuln, playing, id }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-good`} d="M 380 110 C 460 110, 480 56, 560 56" />
        <path id={`${id}-evil`} d="M 380 110 C 460 110, 480 164, 560 164" />
      </defs>

      <rect x="28" y="76" width="144" height="68" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="100" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">OAuth Login</text>
      <text x="100" y="124" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="ui-monospace, monospace">?redirect_uri=…</text>

      <line x1="172" y1="110" x2="262" y2="110" stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />

      <rect x="262" y="72" width="120" height="76" rx="10" fill="#171a21" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="322" y="105" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">IdP Provider</text>
      <text x="322" y="123" textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily="ui-monospace, monospace">Issues ?code=xyz</text>

      {/* Fork 1: Legitimate callback */}
      <path d="M 382 110 C 460 110, 480 56, 560 56" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5 5" className={!isVuln ? dash(playing) : ''} opacity={isVuln ? 0.35 : 1} />
      <rect x="560" y="32" width="170" height="48" rx="8" fill="#082016" stroke="#10b981" />
      <text x="645" y="54" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="600">app.com/callback</text>
      <text x="645" y="69" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="ui-monospace, monospace">Exact Match OK</text>

      {/* Fork 2: Hijacked evil callback */}
      <path d="M 382 110 C 460 110, 480 164, 560 164" fill="none" stroke={isVuln ? '#ea580c' : '#333'} strokeWidth="2.2" strokeDasharray="5 5" className={isVuln ? dash(playing) : ''} />
      <rect x="560" y="140" width="170" height="48" rx="8" fill={isVuln ? '#2a1408' : '#14161a'} stroke={isVuln ? '#ea580c' : '#3f3f46'} />
      <text x="645" y="162" textAnchor="middle" fill={isVuln ? '#fdba74' : '#737373'} fontSize="10.5" fontWeight="600">app.com.evil.com</text>
      <text x="645" y="177" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'CODE STOLEN!' : 'Blocked by Allowlist'}
      </text>

      {playing && (
        <circle r="4.8" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="1.7s" repeatCount="indefinite">
            <mpath href={`#${isVuln ? `${id}-evil` : `${id}-good`}`} />
          </animateMotion>
        </circle>
      )}
    </svg>
  );
}

/* 14. SSTI Eval — Expression transforms inside Template Box */
export function SstiEvalScene({ isVuln, playing }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <rect x="34" y="72" width="164" height="76" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="116" y="102" textAnchor="middle" fill="#a3a3a3" fontSize="9.5" fontFamily="ui-monospace, monospace">USER TITLE INPUT</text>
      <text x="116" y="125" textAnchor="middle" fill="#fdba74" fontSize="14" fontWeight="700" fontFamily="ui-monospace, monospace">{`{{ 7 * 7 }}`}</text>

      <line x1="198" y1="110" x2="296" y2="110" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2.2" strokeDasharray="5 5" className={dash(playing)} />

      <rect x="296" y="56" width="170" height="108" rx="12" fill={isVuln ? '#26140c' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.75" />
      <text x="381" y="92" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600">Template Engine</text>
      <text x="381" y="114" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9.5" fontFamily="ui-monospace, monospace">
        {isVuln ? 'render(str + input)' : 'render(tpl, {name})'}
      </text>
      <text x="381" y="138" textAnchor="middle" fill="#a3a3a3" fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'evaluates code!' : 'data-only variable'}
      </text>

      <line x1="466" y1="110" x2="564" y2="110" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2.2" strokeDasharray="5 5" className={dash(playing)} />

      <rect x="564" y="72" width="164" height="76" rx="10" fill={isVuln ? '#2a1408' : '#111815'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="646" y="100" textAnchor="middle" fill="#a3a3a3" fontSize="9.5" fontFamily="ui-monospace, monospace">PDF / HTML OUTPUT</text>
      <text x="646" y="128" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize={isVuln ? 20 : 13} fontWeight="700" fontFamily="ui-monospace, monospace">
        {isVuln ? '49 (RCE!)' : '{{ 7 * 7 }}'}
      </text>
    </svg>
  );
}

/* 15. Parallel Race Condition — 5 simultaneous lanes squeezing past TOCTOU gap */
export function ParallelRaceScene({ isVuln, playing, id }: SceneProps) {
  const lanes = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      {/* Vertical Atomic Lock Gate */}
      <line x1="420" y1="22" x2="420" y2="196" stroke={isVuln ? 'rgba(234,88,12,0.4)' : '#10b981'} strokeWidth="2.5" strokeDasharray={isVuln ? '6 6' : 'none'} />
      <text x="420" y="16" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">
        {isVuln ? 'TOCTOU RACE WINDOW' : 'ATOMIC ROW LOCK'}
      </text>

      {lanes.map((i) => {
        const y = 38 + i * 34;
        const wins = isVuln ? i < 4 : i === 0;
        const pId = `${id}-race-${i}`;
        const endX = wins ? 600 : 408;
        return (
          <g key={i}>
            <defs><path id={pId} d={`M 104 ${y} L ${endX} ${y}`} /></defs>
            <text x="26" y={y + 4} fill="#a3a3a3" fontSize="9.5" fontFamily="ui-monospace, monospace">Req #{i + 1}</text>
            <line x1="104" y1={y} x2={endX} y2={y} stroke={wins ? (isVuln ? '#ea580c' : '#10b981') : '#3f3f46'} strokeWidth="2" strokeDasharray="5 5" className={wins ? dash(playing) : ''} />
            <rect x="612" y={y - 11} width="118" height="22" rx="4" fill={wins ? (isVuln ? '#2a1408' : '#082016') : '#171a21'} stroke={wins ? (isVuln ? '#ea580c' : '#10b981') : '#3f3f46'} />
            <text x="671" y={y + 4} textAnchor="middle" fill={wins ? (isVuln ? '#fdba74' : '#6ee7b7') : '#737373'} fontSize="9" fontFamily="ui-monospace, monospace">
              {wins ? '200 APPLIED' : '409 Conflict'}
            </text>
            {playing && (
              <circle r="4.5" fill={wins ? (isVuln ? '#fb923c' : '#34d399') : '#737373'}>
                <animateMotion dur="1.6s" begin="0s" repeatCount="indefinite"><mpath href={`#${pId}`} /></animateMotion>
              </circle>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* 16. OTP Brute-Force Burst — Sequential guesses marching into a shutter */
export function OtpBurstScene({ isVuln, playing }: SceneProps) {
  const guesses = ['0479', '0480', '0481', '0482', '0483'];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      {guesses.map((code, i) => {
        const y = 38 + i * 34;
        const blocked = !isVuln && i >= 3;
        const cracked = isVuln && code === '0482';
        return (
          <g key={code}>
            <rect x="34" y={y - 12} width="84" height="24" rx="5" fill="#171a21" stroke={cracked ? '#ea580c' : '#3f3f46'} />
            <text x="76" y={y + 4} textAnchor="middle" fill={cracked ? '#fdba74' : '#e5e5e5'} fontSize="10.5" fontFamily="ui-monospace, monospace">{code}</text>
            <line x1="118" y1={y} x2={blocked ? 410 : 540} y2={y} stroke={cracked ? '#ea580c' : blocked ? '#10b981' : '#525252'} strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />
            <rect x="546" y={y - 12} width="176" height="24" rx="5" fill={cracked ? '#2a1408' : blocked ? '#082016' : '#14161a'} stroke={cracked ? '#ea580c' : blocked ? '#10b981' : '#3f3f46'} />
            <text x="634" y={y + 4} textAnchor="middle" fill={cracked ? '#fb923c' : blocked ? '#6ee7b7' : '#a3a3a3'} fontSize="9.5" fontWeight={cracked ? '700' : '400'} fontFamily="ui-monospace, monospace">
              {cracked ? '200 CRACKED!' : blocked ? '429 RATE LIMITED' : '400 Invalid OTP'}
            </text>
          </g>
        );
      })}
      {!isVuln && (
        <line x1="418" y1="126" x2="418" y2="194" stroke="#10b981" strokeWidth="3" />
      )}
    </svg>
  );
}

/* 17. Bug Bounty Triage Flow — 4 clean editorial milestone cards */
export function TriageFlowScene({ isVuln, playing, id }: SceneProps) {
  const steps = ['1. Scope', '2. Test A/B', '3. CVSS + cURL', '4. Triaged'];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs><path id={`${id}-tri`} d="M 100 110 L 660 110" /></defs>
      <line x1="100" y1="110" x2="660" y2="110" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2" strokeDasharray="6 6" className={dash(playing)} />
      {steps.map((s, i) => {
        const x = 32 + i * 182;
        return (
          <g key={s}>
            <rect x={x} y="74" width="150" height="72" rx="10" fill={isVuln && i === 3 ? '#2a1408' : '#171a21'} stroke={isVuln && i === 3 ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
            <text x={x + 75} y="106" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600">{s}</text>
            <text x={x + 75} y="125" textAnchor="middle" fill={isVuln && i === 3 ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
              {isVuln && i === 3 ? 'Closed / Invalid' : i === 0 ? 'In-Scope Only' : i === 1 ? 'No real PII' : i === 2 ? 'Reproducible' : 'Rewarded & Fixed'}
            </text>
          </g>
        );
      })}
      {playing && (
        <circle r="4.5" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="2.4s" repeatCount="indefinite"><mpath href={`#${id}-tri`} /></animateMotion>
        </circle>
      )}
    </svg>
  );
}

/* 18. Burp Suite MITM — Bidirectional loop pausing inside 127.0.0.1:8080 */
export function MitmProxyScene({ isVuln, playing, id }: SceneProps) {
  const c = isVuln ? '#ea580c' : '#10b981';
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-fwd`} d="M 164 84 L 310 84 L 450 84 L 594 84" />
        <path id={`${id}-ret`} d="M 594 136 L 450 136 L 310 136 L 164 136" />
      </defs>

      <rect x="28" y="62" width="136" height="96" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="96" y="106" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600">Browser</text>
      <text x="96" y="124" textAnchor="middle" fill="#a3a3a3" fontSize="9" fontFamily="ui-monospace, monospace">Trusts Burp CA</text>

      <rect x="300" y="42" width="160" height="136" rx="12" fill="#1b150e" stroke="#f59e0b" strokeWidth="2" />
      <text x="380" y="72" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Burp Proxy</text>
      <text x="380" y="90" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="ui-monospace, monospace">127.0.0.1:8080</text>
      <rect x="318" y="104" width="124" height="24" rx="5" fill="#0b0d11" stroke="#f59e0b" />
      <text x="380" y="120" textAnchor="middle" fill="#fb923c" fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Edit -> role:admin' : 'Inspect Headers'}
      </text>
      <text x="380" y="154" textAnchor="middle" fill="#a3a3a3" fontSize="8.8" fontFamily="ui-monospace, monospace">Intercept / Repeater</text>

      <rect x="596" y="62" width="136" height="96" rx="10" fill={isVuln ? '#2a1408' : '#082016'} stroke={c} strokeWidth="1.5" />
      <text x="664" y="106" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600">Target API</text>
      <text x="664" y="124" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? '200 Escalated!' : '403 Rejected'}
      </text>

      <line x1="164" y1="84" x2="300" y2="84" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />
      <line x1="460" y1="84" x2="596" y2="84" stroke={c} strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />
      <line x1="596" y1="136" x2="460" y2="136" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 6" className={dash(playing)} />
      <line x1="300" y1="136" x2="164" y2="136" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 6" className={dash(playing)} />

      {playing && (
        <>
          <circle r="4.5" fill="#fbbf24"><animateMotion dur="2.2s" repeatCount="indefinite"><mpath href={`#${id}-fwd`} /></animateMotion></circle>
          <circle r="4" fill="#cbd5e1"><animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${id}-ret`} /></animateMotion></circle>
        </>
      )}
    </svg>
  );
}

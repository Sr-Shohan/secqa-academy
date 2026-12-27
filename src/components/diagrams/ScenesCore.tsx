'use client';

import React from 'react';

export interface SceneProps {
  isVuln: boolean;
  playing: boolean;
  id: string;
}

const dash = (playing: boolean) =>
  `animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`;

/* 1. Client Validation Bypass — Curved detour OVER the disabled UI button */
export function ClientBypassScene({ isVuln, playing, id }: SceneProps) {
  const c = isVuln ? '#ea580c' : '#10b981';
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-ui`} d="M 150 135 L 290 135" />
        <path id={`${id}-bypass`} d="M 130 112 Q 300 22 470 112" />
        <path id={`${id}-hit`} d="M 556 124 L 620 124" />
      </defs>

      {/* Normal Browser UI Box (disabled button) */}
      <rect x="26" y="96" width="128" height="72" rx="10" fill="#171a21" stroke="#303642" />
      <text x="90" y="122" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">Browser UI</text>
      <rect x="44" y="132" width="92" height="22" rx="4" fill="#262626" stroke="#404040" />
      <text x="90" y="146" textAnchor="middle" fill="#737373" fontSize="9" fontFamily="ui-monospace, monospace">disabled btn</text>

      {/* Frontend JS Gate (skipped!) */}
      <rect x="290" y="106" width="110" height="58" rx="8" fill="#13161c" stroke="#3f3f46" strokeDasharray="4 4" />
      <text x="345" y="131" textAnchor="middle" fill="#a3a3a3" fontSize="10" fontWeight="600">JS Validation</text>
      <text x="345" y="147" textAnchor="middle" fill="#737373" fontSize="9" fontFamily="ui-monospace, monospace">maxlength / UI</text>
      <line x1="154" y1="135" x2="290" y2="135" stroke="#404040" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Over-the-top Bypass Arc (cURL/Postman) */}
      <path
        d="M 130 112 Q 300 22 470 112"
        fill="none"
        stroke={c}
        strokeWidth="2.2"
        strokeDasharray="7 7"
        className={dash(playing)}
      />
      <rect x="234" y="42" width="136" height="22" rx="11" fill="#0b0d11" stroke={c} />
      <text x="302" y="56" textAnchor="middle" fill={isVuln ? '#fdba74' : '#6ee7b7'} fontSize="9.2" fontFamily="ui-monospace, monospace">
        cURL skips UI completely
      </text>

      {/* Server Gate */}
      <rect x="466" y="96" width="102" height="72" rx="10" fill={isVuln ? '#1d120c' : '#082016'} stroke={c} strokeWidth="1.5" />
      <text x="517" y="124" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">API Server</text>
      <text x="517" y="142" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'no server check' : '400 Rejected'}
      </text>

      {/* Database */}
      <rect x="618" y="96" width="114" height="72" rx="10" fill={isVuln ? '#1d120c' : '#131816'} stroke={isVuln ? '#ea580c' : '#263a31'} />
      <text x="675" y="124" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">Database</text>
      <text x="675" y="142" textAnchor="middle" fill={isVuln ? '#fdba74' : '#86efac'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'plan="pro"!' : 'unchanged'}
      </text>

      <line x1="568" y1="132" x2="618" y2="132" stroke={isVuln ? '#ea580c' : '#262626'} strokeWidth="2" strokeDasharray="5 6" className={isVuln ? dash(playing) : ''} />

      {playing && (
        <>
          <circle r="5" fill={isVuln ? '#fb923c' : '#34d399'}>
            <animateMotion dur="2s" repeatCount="indefinite"><mpath href={`#${id}-bypass`} /></animateMotion>
          </circle>
          {isVuln && (
            <circle r="4" fill="#fb923c">
              <animateMotion dur="1s" begin="1.1s" repeatCount="indefinite"><mpath href={`#${id}-hit`} /></animateMotion>
            </circle>
          )}
        </>
      )}

      {!isVuln && playing && (
        <circle cx="517" cy="132" r="46" fill="none" stroke="#10b981" strokeWidth="1.2" className="animate-pulse-ring" />
      )}
    </svg>
  );
}

/* 2. JWT Token Forge — 3-part token morphs, signature detaches & drops */
export function TokenForgeScene({ isVuln, playing, id }: SceneProps) {
  const c = isVuln ? '#ea580c' : '#10b981';
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-sigdrop`} d="M 326 116 L 326 184" />
        <path id={`${id}-tok`} d="M 390 98 L 510 98" />
        <path id={`${id}-reject`} d="M 548 130 L 548 186" />
      </defs>

      <text x="200" y="34" textAnchor="middle" fill="#737373" fontSize="10" fontFamily="ui-monospace, monospace">
        3-PART JWT TOKEN (BASE64URL)
      </text>

      {/* Header Part */}
      <rect x="34" y="64" width="118" height="62" rx="8" fill="#1b1418" stroke="#f43f5e" strokeWidth="1.4" />
      <text x="93" y="84" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="ui-monospace, monospace">HEADER</text>
      <text x="93" y="106" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="ui-monospace, monospace">
        alg: &quot;none&quot;
      </text>

      <text x="160" y="102" textAnchor="middle" fill="#737373" fontSize="18">.</text>

      {/* Payload Part (tampered!) */}
      <rect x="168" y="64" width="132" height="62" rx="8" fill="#1c1610" stroke="#ea580c" strokeWidth="1.5" />
      <text x="234" y="84" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontFamily="ui-monospace, monospace">PAYLOAD</text>
      <text x="234" y="106" textAnchor="middle" fill="#fb923c" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">
        role: &quot;admin&quot;
      </text>

      <text x="308" y="102" textAnchor="middle" fill="#737373" fontSize="18">.</text>

      {/* Signature Part — drops off in visual! */}
      <g opacity={isVuln ? 0.35 : 0.9}>
        <rect x="316" y="64" width="90" height="62" rx="8" fill="#141821" stroke="#525252" strokeDasharray="4 4" />
        <text x="361" y="88" textAnchor="middle" fill="#a3a3a3" fontSize="9" fontFamily="ui-monospace, monospace">SIGNATURE</text>
        <text x="361" y="106" textAnchor="middle" fill="#737373" fontSize="9.5" fontFamily="ui-monospace, monospace">
          (stripped)
        </text>
      </g>

      {playing && (
        <g>
          <text x="361" y="160" textAnchor="middle" fill="#f87171" fontSize="9" fontFamily="ui-monospace, monospace">
            no HMAC sig
          </text>
          <line x1="361" y1="128" x2="361" y2="148" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      )}

      {/* Arrow into Verifier Gate */}
      <line x1="408" y1="95" x2="490" y2="95" stroke={c} strokeWidth="2" strokeDasharray="6 6" className={dash(playing)} />
      {playing && (
        <circle r="4.5" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="1.4s" repeatCount="indefinite"><mpath href={`#${id}-tok`} /></animateMotion>
        </circle>
      )}

      {/* Verifier Scanner Gate */}
      <rect x="492" y="56" width="114" height="78" rx="10" fill={isVuln ? '#1d120c' : '#082016'} stroke={c} strokeWidth="1.75" />
      <text x="549" y="86" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">
        {isVuln ? 'jwt.decode()' : 'jwt.verify()'}
      </text>
      <text x="549" y="106" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'skips HMAC check' : 'pins HS256'}
      </text>

      {/* Outcome: Admin granted vs Chute Rejected */}
      {isVuln ? (
        <>
          <line x1="606" y1="95" x2="646" y2="95" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5 5" className={dash(playing)} />
          <rect x="646" y="64" width="90" height="62" rx="10" fill="#2a1408" stroke="#ea580c" strokeWidth="1.5" />
          <text x="691" y="92" textAnchor="middle" fill="#fdba74" fontSize="10.5" fontWeight="700">ADMIN</text>
          <text x="691" y="108" textAnchor="middle" fill="#fb923c" fontSize="9" fontFamily="ui-monospace, monospace">200 OK</text>
        </>
      ) : (
        <>
          <line x1="549" y1="134" x2="549" y2="164" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" className={dash(playing)} />
          <rect x="488" y="164" width="122" height="36" rx="8" fill="#062016" stroke="#10b981" />
          <text x="549" y="186" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600" fontFamily="ui-monospace, monospace">
            401 Unauthorized
          </text>
          {playing && (
            <circle r="4" fill="#34d399">
              <animateMotion dur="1.1s" repeatCount="indefinite"><mpath href={`#${id}-reject`} /></animateMotion>
            </circle>
          )}
        </>
      )}
    </svg>
  );
}

/* 3. Keycard IDOR — Two parallel tenant lanes, diagonal track-switch! */
export function KeycardIdorScene({ isVuln, playing, id }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-cross`} d="M 180 68 C 300 68, 320 156, 520 156" />
        <path id={`${id}-steal`} d="M 520 156 C 360 156, 300 100, 180 78" />
        <path id={`${id}-blocked`} d="M 180 68 C 290 68, 320 102, 378 108" />
      </defs>

      {/* Tenant Lane A (top) */}
      <rect x="26" y="34" width="708" height="68" rx="10" fill="#14181e" stroke="#2f3640" />
      <text x="44" y="54" fill="#a3a3a3" fontSize="9.5" fontFamily="ui-monospace, monospace">LANE A · YOUR SESSION (User #1042)</text>
      <rect x="52" y="62" width="128" height="28" rx="6" fill="#1d2530" stroke="#525252" />
      <text x="116" y="80" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="ui-monospace, monospace">User #1042 Token</text>
      <rect x="536" y="62" width="176" height="28" rx="6" fill="#111815" stroke="#263a31" />
      <text x="624" y="80" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily="ui-monospace, monospace">Invoice #1042 ($149)</text>

      {/* Tenant Divider Wall */}
      <line
        x1="26"
        y1="112"
        x2="734"
        y2="112"
        stroke={isVuln ? 'rgba(234,88,12,0.4)' : '#10b981'}
        strokeWidth={isVuln ? 1.5 : 3}
        strokeDasharray={isVuln ? '6 6' : 'none'}
      />
      <rect x="314" y="101" width="136" height="22" rx="11" fill="#0b0d11" stroke={isVuln ? '#ea580c' : '#10b981'} />
      <text x="382" y="115" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontWeight="600" fontFamily="ui-monospace, monospace">
        {isVuln ? 'NO OWNER CHECK' : 'LOCKED · 403 BLOCK'}
      </text>

      {/* Tenant Lane B (bottom) */}
      <rect x="26" y="122" width="708" height="68" rx="10" fill={isVuln ? '#1c120d' : '#14161a'} stroke={isVuln ? '#ea580c' : '#2f3640'} />
      <text x="44" y="142" fill={isVuln ? '#fb923c' : '#737373'} fontSize="9.5" fontFamily="ui-monospace, monospace">LANE B · PRIVATE OTHER TENANT (User #1041)</text>
      <rect x="536" y="144" width="176" height="32" rx="6" fill={isVuln ? '#2a1408' : '#171a21'} stroke={isVuln ? '#ea580c' : '#3f3f46'} />
      <text x="624" y="164" textAnchor="middle" fill={isVuln ? '#fdba74' : '#a3a3a3'} fontSize="10" fontFamily="ui-monospace, monospace">
        Invoice #1041 ($2,450)
      </text>

      {/* Cross-lane attack curve */}
      {isVuln ? (
        <>
          <path d="M 180 68 C 300 68, 320 156, 536 156" fill="none" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="6 6" className={dash(playing)} />
          <path d="M 536 164 C 360 164, 300 100, 180 82" fill="none" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.7" className={dash(playing)} />
          {playing && (
            <>
              <circle r="5" fill="#fb923c">
                <animateMotion dur="1.8s" repeatCount="indefinite"><mpath href={`#${id}-cross`} /></animateMotion>
              </circle>
              <circle r="4" fill="#fde68a">
                <animateMotion dur="2s" begin="1s" repeatCount="indefinite"><mpath href={`#${id}-steal`} /></animateMotion>
              </circle>
            </>
          )}
        </>
      ) : (
        <>
          <path d="M 180 68 C 290 68, 320 102, 378 108" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />
          {playing && (
            <circle r="4.5" fill="#34d399">
              <animateMotion dur="1.2s" repeatCount="indefinite"><mpath href={`#${id}-blocked`} /></animateMotion>
            </circle>
          )}
        </>
      )}
    </svg>
  );
}

/* 4. SQL Injection — Syntax Breakout vs Locked $1 Slot */
export function SyntaxSplitScene({ isVuln, playing, id }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-sqli`} d="M 380 42 L 380 86" />
        <path id={`${id}-ok`} d="M 480 120 L 580 120" />
      </defs>

      {/* Incoming Payload Chip */}
      <rect x="266" y="16" width="228" height="30" rx="6" fill={isVuln ? '#2a1408' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} />
      <text x="380" y="35" textAnchor="middle" fill={isVuln ? '#fdba74' : '#6ee7b7'} fontSize="10.5" fontFamily="ui-monospace, monospace">
        input: &apos; OR &apos;1&apos;=&apos;1&apos;--
      </text>
      <line x1="380" y1="46" x2="380" y2={isVuln ? 84 : 146} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2" strokeDasharray="4 4" className={dash(playing)} />

      {/* Main SQL Query Bar */}
      <rect x="34" y="84" width="692" height="52" rx="10" fill="#0d1016" stroke={isVuln ? '#ea580c' : '#303642'} strokeWidth="1.5" />
      <text x="54" y="114" fill="#93c5fd" fontSize="12" fontFamily="ui-monospace, monospace">
        SELECT * FROM users WHERE email =
      </text>

      {isVuln ? (
        <>
          <rect x="316" y="95" width="150" height="30" rx="5" fill="#431407" stroke="#ea580c" strokeWidth="1.5" />
          <text x="391" y="114" textAnchor="middle" fill="#fdba74" fontSize="11.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            &apos;&apos; OR &apos;1&apos;=&apos;1&apos;--
          </text>
          <text x="480" y="114" fill="#525252" fontSize="11" fontFamily="ui-monospace, monospace" textDecoration="line-through">
            AND pass=&apos;...&apos;
          </text>
          <rect x="220" y="156" width="320" height="36" rx="8" fill="#2a1408" stroke="#ea580c" />
          <text x="380" y="178" textAnchor="middle" fill="#fdba74" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
            TRUE for every row -&gt; Logged in as ADMIN
          </text>
          {playing && (
            <circle cx="391" cy="110" r="34" fill="none" stroke="#ea580c" strokeWidth="1.5" className="animate-pulse-ring" />
          )}
        </>
      ) : (
        <>
          <rect x="316" y="95" width="52" height="30" rx="5" fill="#062016" stroke="#10b981" strokeWidth="1.5" />
          <text x="342" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
            $1
          </text>
          <text x="384" y="114" fill="#93c5fd" fontSize="12" fontFamily="ui-monospace, monospace">
            AND password = $2
          </text>
          {/* Isolated Data Bucket */}
          <rect x="242" y="152" width="276" height="44" rx="8" fill="#082016" stroke="#10b981" strokeWidth="1.5" />
          <text x="380" y="171" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600" fontFamily="ui-monospace, monospace">
            LOCKED DATA PARAMETER ($1)
          </text>
          <text x="380" y="186" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontFamily="ui-monospace, monospace">
            Literal string only · Cannot alter SQL
          </text>
        </>
      )}
    </svg>
  );
}

/* 5. Stored XSS — Triangle lifecycle: 1 Attacker -> DB -> 3 Victims! */
export function TriangleXssScene({ isVuln, playing, id }: SceneProps) {
  const c = isVuln ? '#ea580c' : '#10b981';
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-in`} d="M 150 110 L 306 110" />
        <path id={`${id}-v1`} d="M 426 98 L 570 46" />
        <path id={`${id}-v2`} d="M 426 110 L 570 110" />
        <path id={`${id}-v3`} d="M 426 122 L 570 174" />
      </defs>

      {/* Attacker */}
      <rect x="28" y="76" width="122" height="68" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="89" y="106" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600">Attacker</text>
      <text x="89" y="124" textAnchor="middle" fill="#fdba74" fontSize="9" fontFamily="ui-monospace, monospace">POST /comment</text>

      <line x1="150" y1="110" x2="306" y2="110" stroke={c} strokeWidth="2" strokeDasharray="6 6" className={dash(playing)} />
      <text x="228" y="96" textAnchor="middle" fill={isVuln ? '#fdba74' : '#6ee7b7'} fontSize="8.8" fontFamily="ui-monospace, monospace">
        &lt;img onerror=…&gt;
      </text>

      {/* Central Database */}
      <rect x="306" y="74" width="120" height="72" rx="10" fill={isVuln ? '#1d120c' : '#082016'} stroke={c} strokeWidth="1.5" />
      <text x="366" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Comments DB</text>
      <text x="366" y="124" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'saved raw HTML' : 'HTML-escaped'}
      </text>

      {/* 3 Fan-out Victim Browsers */}
      {[
        { y: 24, label: 'Victim #1 (User)', path: `M 426 98 L 570 46`, pid: `${id}-v1`, begin: '0.2s' },
        { y: 88, label: 'Victim #2 (Admin)', path: `M 426 110 L 570 110`, pid: `${id}-v2`, begin: '0.6s' },
        { y: 152, label: 'Victim #3 (Support)', path: `M 426 122 L 570 174`, pid: `${id}-v3`, begin: '1.0s' },
      ].map((v) => (
        <g key={v.y}>
          <path d={v.path} fill="none" stroke={c} strokeWidth="1.8" strokeDasharray="5 6" className={dash(playing)} />
          <rect x="570" y={v.y} width="160" height="44" rx="8" fill={isVuln ? '#26140c' : '#0e1d16'} stroke={c} />
          <text x="650" y={v.y + 19} textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontWeight="600">{v.label}</text>
          <text x="650" y={v.y + 34} textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="8.8" fontFamily="ui-monospace, monospace">
            {isVuln ? 'JS EXECUTES!' : 'Safe text: &lt;img&gt;'}
          </text>
          {playing && (
            <circle r="4" fill={isVuln ? '#fb923c' : '#34d399'}>
              <animateMotion dur="1.4s" begin={v.begin} repeatCount="indefinite"><mpath href={`#${v.pid}`} /></animateMotion>
            </circle>
          )}
        </g>
      ))}

      {playing && (
        <circle r="4.5" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="1.3s" repeatCount="indefinite"><mpath href={`#${id}-in`} /></animateMotion>
        </circle>
      )}
    </svg>
  );
}

/* 6. CSRF — U-shaped bounce carrying ambient Cookie badge */
export function CrossOriginCsrfScene({ isVuln, playing, id }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-trap`} d="M 160 66 Q 270 155 340 162" />
        <path id={`${id}-forge`} d="M 420 162 Q 490 155 600 66" />
      </defs>

      {/* Top Left: Evil Site */}
      <rect x="34" y="34" width="144" height="60" rx="10" fill="#231214" stroke="#f43f5e" strokeWidth="1.5" />
      <text x="106" y="60" textAnchor="middle" fill="#fecdd3" fontSize="11" fontWeight="600">evil-promo.com</text>
      <text x="106" y="77" textAnchor="middle" fill="#fda4af" fontSize="9" fontFamily="ui-monospace, monospace">Hidden POST Form</text>

      {/* Top Right: Target Bank/App */}
      <rect x="582" y="34" width="144" height="60" rx="10" fill={isVuln ? '#26140c' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="654" y="60" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">app.company.com</text>
      <text x="654" y="77" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Email changed!' : '403 Blocked'}
      </text>

      {/* Bottom Center: Victim Browser */}
      <rect x="294" y="142" width="172" height="58" rx="10" fill="#171a21" stroke="#525252" strokeWidth="1.5" />
      <text x="380" y="167" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Victim Browser</text>
      <text x="380" y="184" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Cookie: SameSite=None' : 'Cookie: SameSite=Strict'}
      </text>

      {/* Left trap arc */}
      <path d="M 160 66 Q 270 155 296 164" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 5" className={dash(playing)} />
      {/* Right forged arc */}
      <path d="M 464 164 Q 510 148 594 84" fill="none" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2" strokeDasharray={isVuln ? '6 6' : '3 6'} className={isVuln ? dash(playing) : ''} />

      {/* Center Origin Barrier */}
      <line x1="380" y1="22" x2="380" y2="122" stroke={isVuln ? 'rgba(234,88,12,0.35)' : '#10b981'} strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="304" y="42" width="152" height="24" rx="12" fill="#0b0d11" stroke={isVuln ? '#ea580c' : '#10b981'} />
      <text x="380" y="57" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'No X-CSRF-Token' : 'Cookie Withheld!'}
      </text>

      {playing && (
        <>
          <circle r="4.5" fill="#fb7185">
            <animateMotion dur="1.6s" repeatCount="indefinite"><mpath href={`#${id}-trap`} /></animateMotion>
          </circle>
          {isVuln && (
            <circle r="5" fill="#fb923c">
              <animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite"><mpath href={`#${id}-forge`} /></animateMotion>
            </circle>
          )}
        </>
      )}
    </svg>
  );
}

/* 7. Price Tamper — Scale / Comparison between Client JSON and DB Truth */
export function PriceTamperScene({ isVuln, playing }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      {/* Left: Client Payload */}
      <rect x="34" y="44" width="210" height="132" rx="10" fill="#171a21" stroke="#ea580c" strokeWidth="1.5" />
      <text x="139" y="70" textAnchor="middle" fill="#fdba74" fontSize="10" fontFamily="ui-monospace, monospace">CLIENT JSON (UNTRUSTED)</text>
      <text x="54" y="102" fill="#e5e5e5" fontSize="11.5" fontFamily="ui-monospace, monospace">{`{`}</text>
      <text x="68" y="122" fill="#fb923c" fontSize="11.5" fontFamily="ui-monospace, monospace">  &quot;unitPrice&quot;: 0.01,</text>
      <text x="68" y="142" fill="#fb923c" fontSize="11.5" fontFamily="ui-monospace, monospace">  &quot;qty&quot;: -2</text>
      <text x="54" y="162" fill="#e5e5e5" fontSize="11.5" fontFamily="ui-monospace, monospace">{`}`}</text>

      {/* Center: Checkout Engine */}
      <rect x="296" y="64" width="168" height="92" rx="12" fill={isVuln ? '#26140c' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.75" />
      <text x="380" y="96" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="600">Checkout Engine</text>
      <text x="380" y="118" textAnchor="middle" fill={isVuln ? '#fdba74' : '#6ee7b7'} fontSize="10" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Total = $0.01 × -2' : 'Reads DB: $99.00'}
      </text>
      <text x="380" y="138" textAnchor="middle" fill={isVuln ? '#fb923c' : '#86efac'} fontSize="10.5" fontWeight="700" fontFamily="ui-monospace, monospace">
        {isVuln ? 'Charged: -$0.02!' : '400 Invalid qty'}
      </text>

      {/* Right: Authoritative Product DB */}
      <rect x="516" y="44" width="210" height="132" rx="10" fill="#111815" stroke="#10b981" strokeWidth="1.5" />
      <text x="621" y="70" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="ui-monospace, monospace">PRODUCT DB (TRUTH)</text>
      <text x="536" y="106" fill="#e5e5e5" fontSize="11.5" fontFamily="ui-monospace, monospace">sku: &quot;pro-plan&quot;</text>
      <text x="536" y="128" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">price: $99.00</text>
      <text x="536" y="150" fill="#a3a3a3" fontSize="10.5" fontFamily="ui-monospace, monospace">minQty: 1</text>

      {/* Connectors */}
      <line x1="244" y1="110" x2="296" y2="110" stroke={isVuln ? '#ea580c' : '#525252'} strokeWidth="2.5" strokeDasharray="5 5" className={isVuln ? dash(playing) : ''} />
      <line x1="516" y1="110" x2="464" y2="110" stroke={!isVuln ? '#10b981' : '#333'} strokeWidth="2.5" strokeDasharray="5 5" className={!isVuln ? dash(playing) : ''} />

      {playing && (
        <circle cx="380" cy="110" r="56" fill="none" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.2" className="animate-pulse-ring" />
      )}
    </svg>
  );
}

/* 8. SSRF Pivot — Sharp 90° L-turn downward behind the DMZ firewall! */
export function PivotSsrfScene({ isVuln, playing, id }: SceneProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      <defs>
        <path id={`${id}-l`} d="M 164 62 L 380 62 L 380 158 L 534 158" />
        <path id={`${id}-enter`} d="M 164 62 L 310 62" />
      </defs>

      {/* DMZ Horizontal Boundary */}
      <line x1="26" y1="114" x2="734" y2="114" stroke={isVuln ? 'rgba(234,88,12,0.4)' : '#10b981'} strokeWidth="1.8" strokeDasharray="6 6" />
      <text x="48" y="106" fill="#737373" fontSize="9.5" fontFamily="ui-monospace, monospace">PUBLIC DMZ</text>
      <text x="48" y="130" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="9.5" fontFamily="ui-monospace, monospace">PRIVATE VPC / INTERNAL ONLY</text>

      {/* Attacker */}
      <rect x="30" y="34" width="134" height="56" rx="10" fill="#171a21" stroke="#3f3f46" />
      <text x="97" y="58" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Attacker</text>
      <text x="97" y="75" textAnchor="middle" fill="#fdba74" fontSize="8.8" fontFamily="ui-monospace, monospace">url=169.254.169.254</text>

      {/* Public Web App (Pivot Point) */}
      <rect x="310" y="34" width="140" height="56" rx="10" fill="#171a21" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="380" y="58" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Public App Server</text>
      <text x="380" y="75" textAnchor="middle" fill="#a3a3a3" fontSize="8.8" fontFamily="ui-monospace, monospace">POST /import-url</text>

      {/* Internal Metadata Vault */}
      <rect x="534" y="130" width="194" height="62" rx="10" fill={isVuln ? '#2a1408' : '#111815'} stroke={isVuln ? '#ea580c' : '#263a31'} strokeWidth="1.5" />
      <text x="631" y="156" textAnchor="middle" fill={isVuln ? '#fdba74' : '#a3a3a3'} fontSize="11" fontWeight="600">169.254.169.254</text>
      <text x="631" y="174" textAnchor="middle" fill={isVuln ? '#fb923c' : '#86efac'} fontSize="9" fontFamily="ui-monospace, monospace">
        {isVuln ? 'IAM Keys Leaked!' : 'Unreachable (Blocked)'}
      </text>

      {/* L-turn Pivot Path */}
      <path d="M 164 62 L 310 62" fill="none" stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="2" strokeDasharray="6 6" className={dash(playing)} />
      {isVuln ? (
        <path d="M 380 90 L 380 158 L 534 158" fill="none" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="6 6" className={dash(playing)} />
      ) : (
        <g>
          <rect x="312" y="102" width="136" height="24" rx="12" fill="#062016" stroke="#10b981" strokeWidth="1.5" />
          <text x="380" y="117" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600" fontFamily="ui-monospace, monospace">
            Egress Block · 403
          </text>
        </g>
      )}

      {playing && (
        <circle r="4.8" fill={isVuln ? '#fb923c' : '#34d399'}>
          <animateMotion dur="2.1s" repeatCount="indefinite">
            <mpath href={`#${isVuln ? `${id}-l` : `${id}-enter`}`} />
          </animateMotion>
        </circle>
      )}
    </svg>
  );
}

/* 9. Security Headers — 5 Vertical Defense Shields ricocheting attacks */
export function ShieldStackScene({ isVuln, playing }: SceneProps) {
  const shields = ['HSTS', 'nosniff', 'X-Frame', 'CSP', 'CORS'];
  return (
    <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto select-none">
      {/* Threats incoming */}
      {['Downgrade', 'MIME Sniff', 'Clickjack', 'Inline XSS', 'Evil Origin'].map((t, i) => {
        const y = 38 + i * 36;
        return (
          <g key={t}>
            <text x="30" y={y + 4} fill="#fda4af" fontSize="9.5" fontFamily="ui-monospace, monospace">{t}</text>
            <line
              x1="120"
              y1={y}
              x2={isVuln ? 590 : 352}
              y2={y}
              stroke={isVuln ? '#ea580c' : '#10b981'}
              strokeWidth="1.8"
              strokeDasharray="5 6"
              className={dash(playing)}
            />
            {!isVuln && (
              <circle cx="352" cy={y} r="4" fill="#34d399" />
            )}
          </g>
        );
      })}

      {/* 5 Vertical Header Shields */}
      {shields.map((s, i) => {
        const y = 24 + i * 36;
        return (
          <g key={s} opacity={isVuln ? 0.25 : 1}>
            <rect x="366" y={y} width="108" height="26" rx="5" fill={isVuln ? '#1a120d' : '#082016'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
            <text x="420" y={y + 17} textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="10" fontWeight="600" fontFamily="ui-monospace, monospace">
              {s}
            </text>
          </g>
        );
      })}

      {/* Browser */}
      <rect x="594" y="42" width="136" height="136" rx="12" fill={isVuln ? '#26140c' : '#111815'} stroke={isVuln ? '#ea580c' : '#10b981'} strokeWidth="1.5" />
      <text x="662" y="102" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Browser</text>
      <text x="662" y="122" textAnchor="middle" fill={isVuln ? '#fb923c' : '#6ee7b7'} fontSize="10" fontFamily="ui-monospace, monospace">
        {isVuln ? '0 / 100 Exposed' : '100 / 100 Safe'}
      </text>
    </svg>
  );
}

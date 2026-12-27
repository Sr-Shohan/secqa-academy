'use client';

import { useState } from 'react';
import {
  Database,
  FileCode2,
  Globe,
  Laptop,
  Mail,
  Pause,
  Play,
  Server,
  ShieldCheck,
  ShieldOff,
  Terminal,
  UserRound,
  Waypoints,
} from 'lucide-react';
import { DiagramSpec, NodeIconKind } from '@/data/diagrams';

function NodeGlyph({ icon, className }: { icon: NodeIconKind; className?: string }) {
  const cls = className ?? 'h-5 w-5';
  switch (icon) {
    case 'attacker':
      return <Terminal className={cls} />;
    case 'browser':
      return <Laptop className={cls} />;
    case 'victim':
      return <UserRound className={cls} />;
    case 'proxy':
      return <Waypoints className={cls} />;
    case 'api':
      return <Server className={cls} />;
    case 'db':
      return <Database className={cls} />;
    case 'cloud':
      return <Globe className={cls} />;
    case 'mail':
      return <Mail className={cls} />;
    case 'file':
      return <FileCode2 className={cls} />;
    case 'dns':
      return <Globe className={cls} />;
    default:
      return <Server className={cls} />;
  }
}

export function SecurityDiagram({
  spec,
  defaultMode = 'vulnerable',
}: {
  spec: DiagramSpec;
  defaultMode?: 'vulnerable' | 'secure';
}) {
  const [mode, setMode] = useState<'vulnerable' | 'secure'>(defaultMode);
  const [playing, setPlaying] = useState(true);

  const isVuln = mode === 'vulnerable';
  const strokeColor = isVuln ? '#ea580c' : '#10b981';
  const packetBg = isVuln ? '#fb923c' : '#34d399';
  const outcome = isVuln ? spec.vulnerableOutcome : spec.secureOutcome;

  return (
    <figure className="rounded-xl border border-neutral-800 bg-[#111318] overflow-hidden shadow-sm">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/90 bg-[#151821] px-4 py-2.5">
        <div className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Animated Attack &amp; Defense Flow
          </span>
          <h3 className="text-xs sm:text-[13px] font-semibold text-neutral-100 truncate">
            {spec.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-700 bg-neutral-900 px-2.5 py-1 font-mono text-[10px] text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors cursor-pointer"
            aria-label={playing ? 'Pause animation' : 'Play animation'}
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? 'Pause' : 'Play'}
          </button>

          <div className="inline-flex rounded-md border border-neutral-700 bg-neutral-950 p-0.5 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setMode('vulnerable')}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                isVuln ? 'bg-orange-600 text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Vulnerable
            </button>
            <button
              type="button"
              onClick={() => setMode('secure')}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                !isVuln ? 'bg-emerald-600 text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Secure
            </button>
          </div>
        </div>
      </div>

      {/* SVG Animated Architecture Canvas */}
      <div className="bg-diagram-dots px-3 py-5 sm:px-5 sm:py-6 overflow-x-auto">
        <svg
          key={`${spec.id}-${mode}-${playing ? 'play' : 'pause'}`}
          viewBox="0 0 760 220"
          className="w-full min-w-[600px] h-auto select-none"
          role="img"
          aria-label={spec.title}
        >
          <defs>
            <marker
              id={`arrow-${spec.id}-${mode}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={strokeColor} />
            </marker>
            <filter id={`glow-${spec.id}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <path id={`p-left-${spec.id}`} d="M 164 106 L 298 106" />
            <path id={`p-right-${spec.id}`} d="M 462 106 L 594 106" />
            <path id={`p-return-${spec.id}`} d="M 594 130 Q 380 186 164 130" />
            <path id={`p-bounce-${spec.id}`} d="M 462 106 L 516 106 L 474 128" />
          </defs>

          {/* Trust Boundary Zone */}
          <line
            x1="528"
            y1="26"
            x2="528"
            y2="196"
            stroke={isVuln ? 'rgba(234,88,12,0.35)' : 'rgba(16,185,129,0.45)'}
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <text
            x="264"
            y="24"
            textAnchor="middle"
            fill="#737373"
            fontSize="10"
            fontFamily="ui-monospace, monospace"
            letterSpacing="1.2"
          >
            {spec.trustLeftLabel.toUpperCase()}
          </text>
          <text
            x="644"
            y="24"
            textAnchor="middle"
            fill={isVuln ? '#fb923c' : '#34d399'}
            fontSize="10"
            fontFamily="ui-monospace, monospace"
            letterSpacing="1.2"
          >
            {spec.trustRightLabel.toUpperCase()}
          </text>

          {/* Segment 1: Left -> Middle */}
          <line
            x1="164"
            y1="106"
            x2="298"
            y2="106"
            stroke={strokeColor}
            strokeWidth="2"
            strokeDasharray="6 8"
            className={`animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`}
            markerEnd={`url(#arrow-${spec.id}-${mode})`}
          />

          {/* Packet label pill on Segment 1 */}
          <rect
            x="176"
            y="72"
            width="112"
            height="20"
            rx="4"
            fill="#0b0d11"
            stroke={isVuln ? 'rgba(234,88,12,0.45)' : 'rgba(16,185,129,0.4)'}
          />
          <text
            x="232"
            y="85"
            textAnchor="middle"
            fill={isVuln ? '#fdba74' : '#6ee7b7'}
            fontSize="9.2"
            fontFamily="ui-monospace, monospace"
          >
            {spec.packetLabel.length > 20
              ? spec.packetLabel.slice(0, 19) + '…'
              : spec.packetLabel}
          </text>

          {/* Segment 2: Middle -> Right (or Blocked at Trust Boundary) */}
          {isVuln ? (
            <line
              x1="462"
              y1="106"
              x2="594"
              y2="106"
              stroke={strokeColor}
              strokeWidth="2"
              strokeDasharray="6 8"
              className={`animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`}
              markerEnd={`url(#arrow-${spec.id}-${mode})`}
            />
          ) : (
            <>
              <line
                x1="462"
                y1="106"
                x2="516"
                y2="106"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 7"
                className={`animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`}
              />
              <line
                x1="528"
                y1="106"
                x2="594"
                y2="106"
                stroke="#262626"
                strokeWidth="1.5"
                strokeDasharray="3 5"
              />
            </>
          )}

          {/* Optional Return Leak Path in Vulnerable Mode */}
          {isVuln && spec.returnPath && (
            <path
              d="M 594 130 Q 380 188 164 130"
              fill="none"
              stroke="rgba(234,88,12,0.55)"
              strokeWidth="1.5"
              strokeDasharray="5 6"
              className={`animate-flow-dash ${!playing ? 'animate-flow-paused' : ''}`}
              markerEnd={`url(#arrow-${spec.id}-${mode})`}
            />
          )}

          {/* Animated Traveling Packets */}
          {playing && (
            <>
              <circle r="4.5" fill={packetBg} filter={`url(#glow-${spec.id})`}>
                <animateMotion dur="1.7s" repeatCount="indefinite">
                  <mpath href={`#p-left-${spec.id}`} />
                </animateMotion>
              </circle>

              {spec.multiPacket && (
                <>
                  <circle r="3.5" fill={packetBg} opacity="0.85">
                    <animateMotion dur="1.7s" begin="0.45s" repeatCount="indefinite">
                      <mpath href={`#p-left-${spec.id}`} />
                    </animateMotion>
                  </circle>
                  <circle r="3" fill={packetBg} opacity="0.7">
                    <animateMotion dur="1.7s" begin="0.9s" repeatCount="indefinite">
                      <mpath href={`#p-left-${spec.id}`} />
                    </animateMotion>
                  </circle>
                </>
              )}

              {isVuln ? (
                <circle r="4.5" fill="#fb923c" filter={`url(#glow-${spec.id})`}>
                  <animateMotion dur="1.7s" begin="0.85s" repeatCount="indefinite">
                    <mpath href={`#p-right-${spec.id}`} />
                  </animateMotion>
                </circle>
              ) : (
                <circle r="4.2" fill="#34d399" filter={`url(#glow-${spec.id})`}>
                  <animateMotion dur="1.6s" begin="0.6s" repeatCount="indefinite">
                    <mpath href={`#p-bounce-${spec.id}`} />
                  </animateMotion>
                </circle>
              )}

              {isVuln && spec.returnPath && (
                <circle r="3.8" fill="#fdba74" filter={`url(#glow-${spec.id})`}>
                  <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite">
                    <mpath href={`#p-return-${spec.id}`} />
                  </animateMotion>
                </circle>
              )}
            </>
          )}

          {/* Guard / Barrier Icon on Trust Boundary */}
          <g transform="translate(528, 106)">
            {playing && !isVuln && (
              <circle
                r="18"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
                className="animate-pulse-ring"
              />
            )}
            <circle
              r="16"
              fill={isVuln ? '#1a120d' : '#062016'}
              stroke={isVuln ? '#ea580c' : '#10b981'}
              strokeWidth="1.75"
            />
            <foreignObject x="-9" y="-9" width="18" height="18">
              <div className="flex h-full w-full items-center justify-center">
                {isVuln ? (
                  <ShieldOff className="h-3.5 w-3.5 text-orange-400" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                )}
              </div>
            </foreignObject>
          </g>

          {/* Barrier label below circle */}
          <rect
            x="466"
            y="130"
            width="124"
            height="19"
            rx="4"
            fill="#0b0d11"
            stroke={isVuln ? 'rgba(234,88,12,0.35)' : 'rgba(16,185,129,0.45)'}
          />
          <text
            x="528"
            y="142.5"
            textAnchor="middle"
            fill={isVuln ? '#fb923c' : '#6ee7b7'}
            fontSize="8.8"
            fontFamily="ui-monospace, monospace"
          >
            {isVuln ? 'NO ' + spec.barrierName.slice(0, 15) : spec.barrierName.slice(0, 19)}
          </text>

          {/* Secure Block Code Badge */}
          {!isVuln && (
            <g transform="translate(528, 66)">
              <rect
                x="-56"
                y="-11"
                width="112"
                height="20"
                rx="10"
                fill="#062016"
                stroke="#10b981"
                strokeWidth="1"
              />
              <text
                x="0"
                y="2"
                textAnchor="middle"
                fill="#6ee7b7"
                fontSize="9"
                fontWeight="600"
                fontFamily="ui-monospace, monospace"
              >
                {spec.secureOutcome.blockCode}
              </text>
            </g>
          )}

          {/* Left Node */}
          <g transform="translate(22, 66)">
            <rect
              width="140"
              height="80"
              rx="10"
              fill="#171a21"
              stroke="#303642"
              strokeWidth="1.25"
            />
            <foreignObject x="12" y="14" width="22" height="22">
              <div className="flex h-full w-full items-center justify-center rounded bg-neutral-800/90 text-neutral-200">
                <NodeGlyph icon={spec.leftNode.icon} className="h-3.5 w-3.5" />
              </div>
            </foreignObject>
            <text x="40" y="29" fill="#f5f5f5" fontSize="11.5" fontWeight="600">
              {spec.leftNode.label}
            </text>
            <text
              x="12"
              y="55"
              fill="#a3a3a3"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {spec.leftNode.sub}
            </text>
          </g>

          {/* Middle Node */}
          <g transform="translate(302, 66)">
            <rect
              width="158"
              height="80"
              rx="10"
              fill="#171a21"
              stroke={isVuln ? '#525252' : '#10b981'}
              strokeWidth="1.25"
            />
            <foreignObject x="12" y="14" width="22" height="22">
              <div className="flex h-full w-full items-center justify-center rounded bg-neutral-800/90 text-neutral-200">
                <NodeGlyph icon={spec.middleNode.icon} className="h-3.5 w-3.5" />
              </div>
            </foreignObject>
            <text x="40" y="29" fill="#f5f5f5" fontSize="11.5" fontWeight="600">
              {spec.middleNode.label}
            </text>
            <text
              x="12"
              y="55"
              fill="#a3a3a3"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {spec.middleNode.sub}
            </text>
          </g>

          {/* Right Node */}
          <g transform="translate(598, 66)">
            {playing && isVuln && (
              <rect
                x="-4"
                y="-4"
                width="148"
                height="88"
                rx="13"
                fill="none"
                stroke="#ea580c"
                strokeWidth="1.5"
                className="animate-pulse-ring"
              />
            )}
            <rect
              width="140"
              height="80"
              rx="10"
              fill={isVuln ? '#1d120c' : '#111815'}
              stroke={isVuln ? '#ea580c' : '#263a31'}
              strokeWidth="1.5"
            />
            <foreignObject x="12" y="14" width="22" height="22">
              <div
                className={`flex h-full w-full items-center justify-center rounded ${
                  isVuln ? 'bg-orange-500/20 text-orange-300' : 'bg-emerald-500/15 text-emerald-300'
                }`}
              >
                <NodeGlyph icon={spec.rightNode.icon} className="h-3.5 w-3.5" />
              </div>
            </foreignObject>
            <text x="40" y="29" fill="#f5f5f5" fontSize="11.5" fontWeight="600">
              {spec.rightNode.label}
            </text>
            <text
              x="12"
              y="55"
              fill={isVuln ? '#fdba74' : '#86efac'}
              fontSize="9.8"
              fontFamily="ui-monospace, monospace"
            >
              {spec.rightNode.sub}
            </text>
          </g>

          {/* Arrow status label bottom */}
          <text
            x="380"
            y="204"
            textAnchor="middle"
            fill={isVuln ? '#fb923c' : '#6ee7b7'}
            fontSize="10"
            fontFamily="ui-monospace, monospace"
          >
            {outcome.arrowLabel}
          </text>
        </svg>
      </div>

      {/* Live Status Caption Footer */}
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800/90 bg-[#0c0e13] px-4 py-3 text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
              isVuln
                ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {outcome.badge}
          </span>
          <span className="text-neutral-300">{outcome.detail}</span>
        </div>
        <span className="text-[11px] text-neutral-500">{spec.caption}</span>
      </figcaption>
    </figure>
  );
}

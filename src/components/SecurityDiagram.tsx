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
import {
  ClientBypassScene,
  CrossOriginCsrfScene,
  KeycardIdorScene,
  PivotSsrfScene,
  PriceTamperScene,
  ShieldStackScene,
  SyntaxSplitScene,
  TokenForgeScene,
  TriangleXssScene,
} from '@/components/diagrams/ScenesCore';
import {
  FanoutReconScene,
  MitmProxyScene,
  OauthForkScene,
  OtpBurstScene,
  ParallelRaceScene,
  PipelineGateScene,
  RadarPortsScene,
  SstiEvalScene,
  TriageFlowScene,
} from '@/components/diagrams/ScenesAdvanced';

function NodeGlyph({ icon, className }: { icon: NodeIconKind; className?: string }) {
  const cls = className ?? 'h-4 w-4';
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

function renderScene(spec: DiagramSpec, isVuln: boolean, playing: boolean) {
  const props = { isVuln, playing, id: `${spec.id}-${isVuln ? 'v' : 's'}` };
  switch (spec.variant) {
    case 'client-bypass':
      return <ClientBypassScene {...props} />;
    case 'token-forge':
      return <TokenForgeScene {...props} />;
    case 'keycard-idor':
      return <KeycardIdorScene {...props} />;
    case 'syntax-split':
      return <SyntaxSplitScene {...props} />;
    case 'triangle-xss':
      return <TriangleXssScene {...props} />;
    case 'cross-origin-csrf':
      return <CrossOriginCsrfScene {...props} />;
    case 'price-tamper':
      return <PriceTamperScene {...props} />;
    case 'pivot-ssrf':
      return <PivotSsrfScene {...props} />;
    case 'shield-stack':
      return <ShieldStackScene {...props} />;
    case 'pipeline-gate':
      return <PipelineGateScene {...props} />;
    case 'fanout-recon':
      return <FanoutReconScene {...props} />;
    case 'radar-ports':
      return <RadarPortsScene {...props} />;
    case 'oauth-fork':
      return <OauthForkScene {...props} />;
    case 'ssti-eval':
      return <SstiEvalScene {...props} />;
    case 'parallel-race':
      return <ParallelRaceScene {...props} />;
    case 'otp-burst':
      return <OtpBurstScene {...props} />;
    case 'triage-flow':
      return <TriageFlowScene {...props} />;
    case 'mitm-proxy':
      return <MitmProxyScene {...props} />;
  }
}

function MobileVerticalDiagram({
  spec,
  isVuln,
  playing,
}: {
  spec: DiagramSpec;
  isVuln: boolean;
  playing: boolean;
}) {
  const accentLine = isVuln ? 'border-orange-500/70' : 'border-emerald-500/70';
  const dotBg = isVuln ? 'bg-orange-400' : 'bg-emerald-400';

  return (
    <div className="sm:hidden flex flex-col items-center gap-0 py-1">
      {/* Zone Label Top */}
      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500 mb-2">
        {spec.trustLeftLabel}
      </span>

      {/* Node 1: Left */}
      <div className="w-full flex items-center gap-3 rounded-lg border border-neutral-700/90 bg-[#171a21] px-3.5 py-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-neutral-800 text-neutral-200">
          <NodeGlyph icon={spec.leftNode.icon} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-neutral-100 leading-tight">
            {spec.leftNode.label}
          </div>
          <div className="font-mono text-[10px] text-neutral-400 truncate">
            {spec.leftNode.sub}
          </div>
        </div>
      </div>

      {/* Animated Vertical Connector 1 + Payload Pill */}
      <div className="relative flex flex-col items-center justify-center h-11 w-full">
        <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed ${accentLine}`} />
        {playing && (
          <span
            className={`absolute left-1/2 -translate-x-1/2 h-2 w-2 rounded-full shadow-sm animate-drop-dot ${dotBg}`}
          />
        )}
        <span
          className={`relative z-10 rounded-full border bg-[#0b0d11] px-2.5 py-0.5 font-mono text-[10px] max-w-[90%] truncate ${
            isVuln
              ? 'border-orange-500/50 text-orange-200'
              : 'border-emerald-500/50 text-emerald-200'
          }`}
        >
          {spec.packetLabel}
        </span>
      </div>

      {/* Node 2: Middle */}
      <div
        className={`w-full flex items-center gap-3 rounded-lg border bg-[#171a21] px-3.5 py-2.5 ${
          isVuln ? 'border-neutral-600' : 'border-emerald-500/60'
        }`}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-neutral-800 text-neutral-200">
          <NodeGlyph icon={spec.middleNode.icon} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-neutral-100 leading-tight">
            {spec.middleNode.label}
          </div>
          <div className="font-mono text-[10px] text-neutral-400 truncate">
            {spec.middleNode.sub}
          </div>
        </div>
      </div>

      {/* Animated Trust Boundary + Guard */}
      <div className="relative flex flex-col items-center justify-center h-14 w-full">
        <div
          className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed ${
            isVuln ? 'border-orange-500/60' : 'border-emerald-500/60'
          }`}
        />
        {playing && (
          <span
            className={`absolute left-1/2 -translate-x-1/2 h-2 w-2 rounded-full ${dotBg} ${
              isVuln ? 'animate-drop-dot' : 'animate-bounce-dot'
            }`}
          />
        )}
        <div
          className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold ${
            isVuln
              ? 'border-orange-500 bg-[#1d120c] text-orange-300'
              : 'border-emerald-500 bg-[#062016] text-emerald-300'
          }`}
        >
          {isVuln ? (
            <ShieldOff className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="truncate max-w-[200px]">
            {isVuln ? `No ${spec.barrierName}` : spec.secureOutcome.blockCode}
          </span>
        </div>
      </div>

      {/* Zone Label Bottom */}
      <span
        className={`font-mono text-[9px] uppercase tracking-[0.16em] mb-1.5 ${
          isVuln ? 'text-orange-400' : 'text-emerald-400'
        }`}
      >
        {spec.trustRightLabel}
      </span>

      {/* Node 3: Right / Target */}
      <div
        className={`w-full flex items-center gap-3 rounded-lg border px-3.5 py-2.5 ${
          isVuln
            ? 'border-orange-500/80 bg-[#1f120c]'
            : 'border-emerald-500/40 bg-[#101815]'
        }`}
      >
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
            isVuln
              ? 'bg-orange-500/20 text-orange-300'
              : 'bg-emerald-500/15 text-emerald-300'
          }`}
        >
          <NodeGlyph icon={spec.rightNode.icon} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-neutral-100 leading-tight">
            {spec.rightNode.label}
          </div>
          <div
            className={`font-mono text-[10px] truncate ${
              isVuln ? 'text-orange-300' : 'text-emerald-300'
            }`}
          >
            {isVuln ? spec.vulnerableOutcome.arrowLabel : spec.secureOutcome.arrowLabel}
          </div>
        </div>
      </div>
    </div>
  );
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
  const outcome = isVuln ? spec.vulnerableOutcome : spec.secureOutcome;

  return (
    <figure className="w-full rounded-xl border border-neutral-800 bg-[#111318] overflow-hidden shadow-sm">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/90 bg-[#151821] px-4 py-3">
        <div className="min-w-0 flex-1 basis-56">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Visual Mechanism &middot; {spec.variant.replace('-', ' ')}
          </span>
          <h3 className="text-xs sm:text-[13px] font-semibold text-neutral-100 leading-snug mt-0.5">
            {spec.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-700 bg-neutral-900 px-2.5 py-1.5 sm:py-1 font-mono text-[10px] text-neutral-300 hover:border-neutral-500 hover:text-white transition-colors cursor-pointer"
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

      {/* Responsive Animated Scene: crisp vertical stack on mobile, full bespoke SVG on sm+ */}
      <div className="bg-diagram-dots px-4 py-4 sm:px-5 sm:py-6">
        <MobileVerticalDiagram spec={spec} isVuln={isVuln} playing={playing} />
        <div
          key={`${spec.id}-${mode}-${playing ? 'play' : 'pause'}`}
          className="hidden sm:block w-full overflow-hidden"
        >
          {renderScene(spec, isVuln, playing)}
        </div>
      </div>

      {/* Live Outcome Caption Footer */}
      <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-neutral-800/90 bg-[#0c0e13] px-4 py-3 text-xs">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <span
            className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider mt-0.5 sm:mt-0 ${
              isVuln
                ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {outcome.badge}
          </span>
          <span className="text-neutral-300 leading-snug">{outcome.detail}</span>
        </div>
        <span className="text-[11px] text-neutral-500 leading-snug">{spec.caption}</span>
      </figcaption>
    </figure>
  );
}

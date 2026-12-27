'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { DiagramSpec } from '@/data/diagrams';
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
    <figure className="rounded-xl border border-neutral-800 bg-[#111318] overflow-hidden shadow-sm">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/90 bg-[#151821] px-4 py-2.5">
        <div className="min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Visual Mechanism &middot; {spec.variant.replace('-', ' ')}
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

      {/* Bespoke Animated SVG Scene */}
      <div className="bg-diagram-dots px-3 py-4 sm:px-5 sm:py-6 overflow-x-auto no-scrollbar">
        <div className="sm:hidden text-center font-mono text-[9px] uppercase tracking-widest text-neutral-500 mb-2">
          ← Swipe diagram →
        </div>
        <div key={`${spec.id}-${mode}-${playing ? 'play' : 'pause'}`}>
          {renderScene(spec, isVuln, playing)}
        </div>
      </div>

      {/* Live Outcome Caption Footer */}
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

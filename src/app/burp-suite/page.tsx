'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Flame,
  Lightbulb,
  ShieldCheck,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { BURP_SECTIONS } from '@/data/burpPath';
import { BurpScreenshot } from '@/components/burp/BurpScreenshot';
import { CopyButton } from '@/components/CopyButton';

export default function BurpSuitePage() {
  const [activeSlug, setActiveSlug] = useState(BURP_SECTIONS[0].slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#1A130D] via-[#0D1322] to-[#080D1A] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300 mb-3">
              <Flame className="h-3.5 w-3.5" />
              <span>Dedicated Burp Suite Learning Path (QA &amp; Bug Bounty)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Burp Suite Step-by-Step Mastery
            </h1>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Learn Burp Suite from zero to confident daily use—with step-by-step setup, annotated UI screenshots, and real HTTP request/response examples for QA testing and Bug Bounty hunting.
            </p>
          </div>

          <Link
            href="/playground?lab=idor"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors"
          >
            <Terminal className="h-4 w-4" />
            Practice IDOR in Playground
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-4 space-y-1">
            <h2 className="px-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">
              Burp Suite Path
            </h2>
            {BURP_SECTIONS.map((sec) => {
              const active = sec.slug === activeSlug;
              return (
                <a
                  key={sec.slug}
                  href={`#${sec.slug}`}
                  onClick={() => setActiveSlug(sec.slug)}
                  className={`block rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {sec.title}
                </a>
              );
            })}
          </div>
        </aside>

        {/* Sections */}
        <div className="lg:col-span-9 space-y-10">
          {BURP_SECTIONS.map((sec) => (
            <section
              key={sec.slug}
              id={sec.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    {sec.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">{sec.subtitle}</p>
                </div>
                {sec.shortcut && (
                  <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
                    {sec.shortcut}
                  </span>
                )}
              </div>

              {/* Why it matters */}
              <div className="rounded-xl border border-slate-800 bg-[#070B16] p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Why This Matters
                </span>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                  {sec.whyItMatters}
                </p>
              </div>

              {/* Annotated Screenshot */}
              <BurpScreenshot
                type={sec.screenshotType}
                caption={sec.screenshotCaption}
              />

              {/* Step-by-step Guide */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-400">
                  <ShieldCheck className="h-4 w-4" />
                  Step-by-Step Guide
                </h3>
                <div className="space-y-2.5">
                  {sec.steps.map((s, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-800/80 bg-[#070B16] p-4"
                    >
                      <div className="text-sm font-semibold text-white">{s.step}</div>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {s.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Request / Response Example */}
              <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Real Example
                    </span>
                    <h3 className="text-sm font-semibold text-white mt-0.5">
                      {sec.realExample.scenario}
                    </h3>
                  </div>
                  <CopyButton text={sec.realExample.request} label="Copy Request" />
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 mb-1.5">
                      HTTP Request
                    </span>
                    <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-cyan-300 leading-relaxed">
                      {sec.realExample.request}
                    </pre>
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 mb-1.5">
                      HTTP Response
                    </span>
                    <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300 leading-relaxed">
                      {sec.realExample.response}
                    </pre>
                  </div>
                </div>

                <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/15 p-3 text-xs text-emerald-200 flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>
                    <strong>Takeaway: </strong>
                    {sec.realExample.takeaway}
                  </span>
                </div>
              </div>

              {/* Pro Tips */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-950/10 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Lightbulb className="h-4 w-4" />
                  QA &amp; Bug Bounty Pro Tips
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                  {sec.proTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

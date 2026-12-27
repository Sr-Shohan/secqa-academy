'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BURP_SECTIONS } from '@/data/burpPath';
import { BurpScreenshot } from '@/components/burp/BurpScreenshot';
import { SecurityDiagram } from '@/components/SecurityDiagram';
import { BURP_OVERVIEW_DIAGRAM } from '@/data/diagrams';
import { CopyButton } from '@/components/CopyButton';

export default function BurpSuitePage() {
  const [activeSlug, setActiveSlug] = useState(BURP_SECTIONS[0].slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange-600">
            Field Guide &middot; Proxy / Repeater / Intruder
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-neutral-950">
            Burp Suite Step-by-Step
          </h1>
          <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
            Practical Burp Suite workflow for QA engineers and Bug Bounty hunters—from listener setup to Repeater IDOR checks, with annotated UI views and real HTTP transcripts.
          </p>
        </div>

        <Link
          href="/playground?lab=idor"
          className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 bg-white px-3.5 py-2 text-xs font-medium text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
        >
          Practice IDOR Lab
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      {/* Animated MITM Proxy Architecture Diagram */}
      <SecurityDiagram spec={BURP_OVERVIEW_DIAGRAM} />

      {/* Mobile Quick Section Switcher */}
      <div className="lg:hidden">
        <label className="block font-mono text-[10px] uppercase tracking-wider text-neutral-400 mb-1.5">
          Jump to Burp Section
        </label>
        <select
          value={activeSlug}
          onChange={(e) => {
            const slug = e.target.value;
            setActiveSlug(slug);
            document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950"
        >
          {BURP_SECTIONS.map((sec) => (
            <option key={sec.slug} value={sec.slug}>
              {sec.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 space-y-1 border-l border-neutral-200 pl-3">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-400 mb-3">
              Sections
            </span>
            {BURP_SECTIONS.map((sec) => {
              const active = sec.slug === activeSlug;
              return (
                <a
                  key={sec.slug}
                  href={`#${sec.slug}`}
                  onClick={() => setActiveSlug(sec.slug)}
                  className={`block py-1 text-xs transition-colors ${
                    active
                      ? 'text-neutral-950 font-semibold'
                      : 'text-neutral-500 hover:text-neutral-950'
                  }`}
                >
                  {sec.title}
                </a>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-14">
          {BURP_SECTIONS.map((sec) => (
            <section
              key={sec.slug}
              id={sec.slug}
              className="scroll-mt-20 border-b border-neutral-200 pb-14 last:border-b-0 space-y-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950">
                    {sec.title}
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600">{sec.subtitle}</p>
                </div>
                {sec.shortcut && (
                  <span className="font-mono text-[11px] text-neutral-600 border border-neutral-300 bg-white px-2.5 py-1 rounded">
                    {sec.shortcut}
                  </span>
                )}
              </div>

              <p className="text-[15px] text-neutral-700 prose-measure border-l-2 border-orange-600 pl-4">
                {sec.whyItMatters}
              </p>

              {/* Annotated Burp UI Mockup */}
              <BurpScreenshot
                type={sec.screenshotType}
                caption={sec.screenshotCaption}
              />

              {/* Steps */}
              <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                {sec.steps.map((s, idx) => (
                  <div key={idx} className="py-4">
                    <div className="text-[15px] font-semibold text-neutral-950">{s.step}</div>
                    <p className="mt-1.5 text-sm text-neutral-600 prose-measure">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Real HTTP Transcript */}
              <div className="rounded-lg border border-neutral-200 bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-orange-600">
                      Real HTTP Transcript
                    </span>
                    <h3 className="text-sm font-semibold text-neutral-950 mt-0.5">
                      {sec.realExample.scenario}
                    </h3>
                  </div>
                  <CopyButton text={sec.realExample.request} label="Copy Request" />
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                      Request
                    </span>
                    <pre className="overflow-x-auto rounded-md bg-[#141416] p-3.5 font-mono text-xs text-neutral-200 leading-relaxed">
                      {sec.realExample.request}
                    </pre>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                      Response
                    </span>
                    <pre className="overflow-x-auto rounded-md bg-[#141416] p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">
                      {sec.realExample.response}
                    </pre>
                  </div>
                </div>

                <p className="text-xs text-neutral-700">
                  <strong className="text-neutral-950">Takeaway: </strong>
                  {sec.realExample.takeaway}
                </p>
              </div>

              {/* Tips */}
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  Field Notes
                </span>
                <ul className="list-disc list-inside space-y-1 text-xs text-neutral-600">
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

'use client';

import Link from 'next/link';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

const OBSERVATORY_TAGS = [
  '10th — 96.80%',
  '12th — 90.80%',
  'Sem 1 — 8.73 SGPA',
  'Sem 2 — 8.57 SGPA',
  'Year 2 · Sem 3 (Ongoing)',
  'GCOEN COMSA · Technical Co-Head',
] as const;

const CHRONOLOGY_FACTS = [
  {
    label: 'School & Higher Secondary',
    value: '10th — 96.80% · 12th — 90.80%',
  },
  {
    label: 'Undergraduate SGPAs',
    value: 'Semester 1: 8.73 SGPA · Semester 2: 8.57 SGPA',
  },
  {
    label: 'Current & Collaborative',
    value: 'Year 2 Sem 3 · GCOEN COMSA (Oct 2026 – Jun 2027)',
  },
  {
    label: 'Future Direction',
    value: 'Aspiring AI/ML Engineer (Intelligent Systems)',
  },
] as const;

export function CelestialObservatoryPreviewSection() {
  return (
    <ChamberFrame
      id="observatory"
      chamberNumber="02"
      label="Academic & Career Timeline"
      title="Celestial Observatory"
      purpose="Education, career timeline & future goals"
      accentHex="#72D6F2"
      futureChamberNote="Celestial Observatory Preview"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <RevealOnScroll className="lg:col-span-7">
          <div className="space-y-6 border-l-2 border-[#72D6F2]/55 pl-6">
            <p className="text-base leading-relaxed text-[#f2efe8]/92 sm:text-lg">
              An interactive 3D constellation timeline tracing verified school and
              undergraduate milestones, hackathon exposure, and future direction towards
              AI/ML engineering.
            </p>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#72D6F2] uppercase">
                Verified Chronological Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {OBSERVATORY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[rgba(114,214,242,0.22)] bg-[#080d1b]/80 px-3 py-1.5 text-xs text-[#f2efe8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/chambers/celestial-observatory"
                className="inline-block border border-[#72D6F2] bg-[#72D6F2]/16 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase transition-all hover:bg-[#72D6F2]/28"
              >
                Enter Celestial Observatory &rarr;
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right: Chronology Folio */}
        <RevealOnScroll className="lg:col-span-5" delayMs={100}>
          <div className="relative border border-[#72D6F2]/35 bg-[#101a35]/80 p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[rgba(114,214,242,0.16)] pb-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#72D6F2] uppercase">
                Chronology Folio
              </span>
              <span className="font-mono text-[10px] text-[#8caef6] uppercase">
                9 Milestones
              </span>
            </div>

            <dl className="divide-y divide-[rgba(114,214,242,0.12)]">
              {CHRONOLOGY_FACTS.map((fact) => (
                <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#8caef6] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#f2efe8]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealOnScroll>
      </div>
    </ChamberFrame>
  );
}

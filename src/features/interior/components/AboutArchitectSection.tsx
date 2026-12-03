'use client';

import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/content/portfolio';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

export function AboutArchitectSection() {
  const { aboutArchitect } = PORTFOLIO_DATA;

  return (
    <ChamberFrame
      id="about"
      chamberNumber="03"
      label="Architect Overview"
      title={aboutArchitect.title}
      purpose={aboutArchitect.subtitle}
      accentHex="#b89a68"
      futureChamberNote="Hall of Identity Preview"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <RevealOnScroll className="lg:col-span-7">
          <div className="space-y-6 border-l-2 border-[#b89a68]/55 pl-6">
            <p className="text-base leading-relaxed text-[#f2efe8]/92 sm:text-lg">
              {aboutArchitect.bio}
            </p>

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#b89a68] uppercase">
                Verified Areas of Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {aboutArchitect.interests.map((interest) => (
                  <span
                    key={interest}
                    className="border border-[rgba(225,215,195,0.16)] bg-[#0d0f12]/75 px-3 py-1.5 text-xs text-[#f2efe8]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/chambers/hall-of-identity"
                className="inline-block border border-[#b89a68] bg-[#b89a68]/16 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase transition-all hover:bg-[#b89a68]/28"
              >
                Enter Hall of Identity &rarr;
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right: Archival Manuscript & Education Preview */}
        <RevealOnScroll className="lg:col-span-5" delayMs={100}>
          <div className="relative border border-[#b89a68]/35 bg-[#14181d]/85 p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[rgba(225,215,195,0.1)] pb-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#b89a68] uppercase">
                Archival Folio
              </span>
              <span className="font-mono text-[10px] text-[#788995] uppercase">
                RTMNU &bull; 2029
              </span>
            </div>

            <dl className="divide-y divide-[rgba(225,215,195,0.08)]">
              {aboutArchitect.facts.map((fact) => (
                <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#788995] uppercase">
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

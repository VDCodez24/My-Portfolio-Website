'use client';

import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/content/portfolio';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

export function CurrentExplorationsSection() {
  const { explorations } = PORTFOLIO_DATA;

  return (
    <ChamberFrame
      id="explorations"
      chamberNumber="05"
      label="Learning & Research"
      title={explorations.title}
      purpose={explorations.subtitle}
      accentHex="#4fa8a0"
      futureChamberNote="Experimental Laboratory Preview"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {explorations.groups.map((group, idx) => (
          <RevealOnScroll key={group.id} delayMs={idx * 70}>
            <article className="group flex h-full flex-col justify-between border border-[#4fa8a0]/35 bg-[#12171e]/82 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:border-[#4fa8a0] hover:bg-[#171f27] hover:shadow-[0_0_34px_rgba(79,168,160,0.24)]">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#4fa8a0]/55 bg-[#0d0f12] text-[#4fa8a0] shadow-[0_0_16px_rgba(79,168,160,0.25)] transition-transform duration-300 group-hover:scale-110">
                      <ChamberSymbol slug="experimental-laboratory" className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#4fa8a0] uppercase">
                      {group.number} &bull; Track
                    </span>
                  </div>
                  <span className="border border-[#4fa8a0]/45 bg-[#4fa8a0]/14 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#f2efe8] uppercase">
                    {group.status}
                  </span>
                </div>

                <h3
                  className="mt-3 text-xl font-medium text-[#f2efe8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#aaa69c]">
                  {group.summary}
                </p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-[rgba(225,215,195,0.08)] pt-4">
                {group.topics.map((topic) => (
                  <li
                    key={topic}
                    className="border border-[rgba(225,215,195,0.12)] bg-[#0d0f12]/75 px-2.5 py-1 font-mono text-[11px] text-[#f2efe8]/90"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
          </RevealOnScroll>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/chambers/experimental-laboratory"
          className="border border-[#4fa8a0]/60 bg-[#4fa8a0]/12 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase transition-colors hover:bg-[#4fa8a0]/24"
        >
          Explore Experimental Laboratory &rarr;
        </Link>
      </div>
    </ChamberFrame>
  );
}

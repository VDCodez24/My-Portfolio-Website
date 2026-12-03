'use client';

import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/content/portfolio';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

export function MilestonesSection() {
  const { milestones } = PORTFOLIO_DATA;

  return (
    <ChamberFrame
      id="recognition"
      chamberNumber="06"
      label="Credentials & Awards"
      title={milestones.title}
      purpose="Hall of Recognition Preview — Verified competitions & credentials."
      accentHex="#c2a36a"
      futureChamberNote="Hall of Recognition Preview"
    >
      {/* Alternating Constellation Timeline */}
      <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-[2px] before:bg-gradient-to-b before:from-transparent before:via-[#c2a36a]/70 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
        {milestones.items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          return (
            <RevealOnScroll key={item.id} delayMs={idx * 65}>
              <div className="relative flex flex-col pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0">
                {/* Pulsing Star Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[9px] flex h-4 w-4 items-center justify-center md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-[#c2a36a]/35" />
                  <span className="relative h-3 w-3 rotate-45 border border-[#f2efe8] bg-[#c2a36a] shadow-[0_0_14px_#c2a36a]" />
                </span>

                <div
                  className={`${
                    isLeft ? 'md:col-start-1' : 'md:col-start-2'
                  }`}
                >
                  <article className="group flex flex-col justify-between gap-3 border border-[#c2a36a]/35 bg-[#14181d]/84 p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[#c2a36a] hover:bg-[#1a1f27] hover:shadow-[0_0_34px_rgba(194,163,106,0.24)]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#c2a36a]/50 bg-[#0d0f12] text-[#c2a36a] shadow-[0_0_14px_rgba(194,163,106,0.22)] transition-transform duration-300 group-hover:scale-110">
                          <ChamberSymbol
                            slug={item.category === 'Achievement' ? 'hall-of-recognition' : 'recruiters-dossier'}
                            className="h-5 w-5"
                          />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#c2a36a] uppercase">
                            {item.category} &bull; {item.period}
                          </span>
                          <h3
                            className="text-base font-medium text-[#f2efe8] sm:text-lg"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {item.verificationUrl && (
                        <a
                          href={item.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 border border-[#c2a36a]/60 bg-[#c2a36a]/15 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#f2efe8] uppercase hover:bg-[#c2a36a]/30"
                        >
                          Verify &#8599;
                        </a>
                      )}
                    </div>

                    <p className="font-mono text-[11px] tracking-[0.06em] text-[#8ba9c6] uppercase">
                      {item.issuerOrEvent}
                    </p>
                  </article>
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/chambers/hall-of-recognition"
          className="border border-[#c2a36a]/60 bg-[#c2a36a]/14 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase shadow-[0_0_20px_rgba(194,163,106,0.18)] transition-all hover:bg-[#c2a36a]/28"
        >
          Explore Hall of Recognition &rarr;
        </Link>
      </div>
    </ChamberFrame>
  );
}

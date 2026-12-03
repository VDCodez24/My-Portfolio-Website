'use client';

import Link from 'next/link';
import { CHAMBERS } from '@/config/chambers.config';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { ChamberFrame } from './ChamberFrame';
import { RevealOnScroll } from './RevealOnScroll';

export function ChamberDirectory() {
  return (
    <ChamberFrame
      id="chambers"
      chamberNumber="07"
      label="The Nine Entrances"
      title="The Chamber Directory"
      purpose="Select any chamber to enter its dedicated space."
      accentHex="#93a8c8"
      futureChamberNote="9 Independent Routes"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CHAMBERS.map((chamber, idx) => (
          <RevealOnScroll key={chamber.slug} delayMs={idx * 45}>
            <Link
              href={`/chambers/${chamber.slug}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden border bg-[#13171e]/85 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.015]"
              style={{
                borderColor: `${chamber.accentHex}38`,
                boxShadow: `0 0 28px -12px ${chamber.accentHex}30`,
              }}
            >
              {/* Hover Glow Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
                style={{ backgroundColor: chamber.accentHex }}
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] tracking-[0.22em] uppercase"
                    style={{ color: chamber.accentHex }}
                  >
                    Chamber {chamber.number}
                  </span>
                  <span
                    className="border px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] uppercase"
                    style={{
                      borderColor: `${chamber.accentHex}45`,
                      color: chamber.implemented ? '#f2efe8' : '#788995',
                      backgroundColor: chamber.implemented ? `${chamber.accentHex}22` : 'transparent',
                    }}
                  >
                    {chamber.implemented ? 'Open' : `Step ${chamber.stepNumber}`}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center border bg-[#0d0f12] transition-transform duration-300 group-hover:scale-110"
                    style={{
                      borderColor: `${chamber.accentHex}66`,
                      color: chamber.accentHex,
                      boxShadow: `0 0 18px -4px ${chamber.accentHex}55`,
                    }}
                  >
                    <ChamberSymbol slug={chamber.slug} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-medium text-[#f2efe8] transition-colors group-hover:text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {chamber.name}
                    </h3>
                    <p className="text-[11px] text-[#788995]">{chamber.subtitle}</p>
                  </div>
                </div>
              </div>

              <span
                className="relative mt-5 font-mono text-[10px] tracking-[0.18em] uppercase transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: chamber.accentHex }}
              >
                Enter Chamber &rarr;
              </span>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </ChamberFrame>
  );
}

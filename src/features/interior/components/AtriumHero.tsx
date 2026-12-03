'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/content/portfolio';

export function AtriumHero() {
  const { identity } = PORTFOLIO_DATA;
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 pt-28 pb-16 sm:px-8 lg:pt-24"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Identity & Primary Actions */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div className="mb-4 flex items-center gap-3">
            <span
              className="h-2 w-2 rounded-full bg-[#b89a68] shadow-[0_0_12px_#b89a68]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#b89a68] uppercase">
              01 &bull; The Grand Welcome
            </span>
          </div>

          <h1
            id="welcome-heading"
            className="text-4xl leading-tight font-medium tracking-[0.08em] text-[#f2efe8] uppercase drop-shadow-[0_0_24px_rgba(184,154,104,0.18)] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {identity.publicName}
          </h1>

          <p className="mt-3 text-sm font-medium tracking-[0.2em] text-[#788995] uppercase sm:text-base">
            {identity.headline}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed font-normal text-[#f2efe8] sm:text-xl">
            {identity.heroStatement}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#aaa69c] sm:text-base">
            {identity.heroSubtext}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('creations')}
              className="cursor-pointer border border-[#b89a68] bg-[#b89a68]/18 px-6 py-3 text-xs font-medium tracking-[0.22em] text-[#f2efe8] uppercase shadow-[0_0_24px_rgba(184,154,104,0.2)] transition-all duration-200 hover:bg-[#b89a68]/30 active:scale-[0.99]"
            >
              Explore My Work
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('archive-map')}
              className="cursor-pointer border border-[#788995]/55 bg-[#14181d]/80 px-6 py-3 text-xs font-medium tracking-[0.22em] text-[#f2efe8] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#b89a68]"
            >
              Explore My Journey
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('chambers')}
              className="cursor-pointer border border-[rgba(225,215,195,0.2)] px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#aaa69c] uppercase transition-colors hover:border-[#b89a68]/70 hover:text-[#f2efe8]"
            >
              Explore Chambers
            </button>

            {identity.resumePath && (
              <a
                href={identity.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[rgba(225,215,195,0.2)] px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#b89a68] uppercase transition-colors hover:border-[#b89a68] hover:text-[#f2efe8]"
              >
                Download Resume
              </a>
            )}
          </div>

          {/* Direct Entry Cards for Implemented Chambers */}
          <div className="mt-7 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/chambers/hall-of-identity"
              className="group border border-[#b89a68]/45 bg-[#14181d]/82 p-3.5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b89a68] hover:shadow-[0_0_24px_-8px_rgba(184,154,104,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#b89a68] uppercase">
                  Chamber 01 &bull; Open
                </span>
                <span className="text-xs text-[#b89a68] transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </div>
              <p
                className="mt-1 text-sm font-medium text-[#f2efe8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Hall of Identity
              </p>
              <p className="mt-0.5 text-[11px] text-[#aaa69c]">
                Personal story, about me &amp; background
              </p>
            </Link>

            <Link
              href="/chambers/celestial-observatory"
              className="group border border-[#72D6F2]/45 bg-[#101A35]/80 p-3.5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#72D6F2] hover:shadow-[0_0_24px_-8px_rgba(114,214,242,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#72D6F2] uppercase">
                  Chamber 02 &bull; Open
                </span>
                <span className="text-xs text-[#72D6F2] transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </div>
              <p
                className="mt-1 text-sm font-medium text-[#f2efe8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Celestial Observatory
              </p>
              <p className="mt-0.5 text-[11px] text-[#AAB8CA]">
                Education, career timeline &amp; future goals
              </p>
            </Link>
          </div>
        </div>

        {/* Right: Approved Real Portrait in Architectural Frame */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[335px] sm:max-w-[365px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-t-full bg-[#b89a68]/18 opacity-70 blur-2xl"
            />
            <div
              className="relative overflow-hidden border border-[#b89a68]/45 bg-[#14181d]/90 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-md"
              style={{ borderTopLeftRadius: '150px', borderTopRightRadius: '150px' }}
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden border border-[#b89a68]/45 bg-[#1b2026]"
                style={{ borderTopLeftRadius: '138px', borderTopRightRadius: '138px' }}
              >
                {!imgError ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={identity.portraitPath}
                    alt={`Portrait of ${identity.fullName}`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <span
                      className="flex h-20 w-20 items-center justify-center border border-[#b89a68]/50 bg-[#14181d] text-2xl font-medium tracking-[0.2em] text-[#b89a68]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {identity.monogram}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0f12]/55 via-transparent to-transparent"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#aaa69c] uppercase">
                  {identity.location}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#b89a68] uppercase">
                  GCOEN &bull; CSE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

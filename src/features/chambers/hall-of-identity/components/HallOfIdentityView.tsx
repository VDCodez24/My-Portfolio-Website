'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { HALL_OF_IDENTITY_CONFIG } from '@/config/hallOfIdentity.config';
import { CHAMBERS } from '@/config/chambers.config';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { RevealOnScroll } from '@/features/interior/components/RevealOnScroll';
import { ScrollProgress } from '@/features/interior/components/ScrollProgress';
import { HallOfIdentityScene } from './HallOfIdentityScene';

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function ThresholdDivider({ accent = '#b89a68' }: { accent?: string }) {
  return (
    <div className="my-12 flex items-center gap-4" aria-hidden="true">
      <div
        className="h-[1px] flex-1"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}70, transparent)` }}
      />
      <span className="relative flex h-3 w-3 items-center justify-center">
        <span
          className="absolute h-3 w-3 animate-ping rounded-full opacity-40"
          style={{ backgroundColor: accent }}
        />
        <span
          className="relative h-2.5 w-2.5 rotate-45 border"
          style={{ borderColor: accent, boxShadow: `0 0 12px ${accent}` }}
        />
      </span>
      <div
        className="h-[1px] flex-1"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}70, transparent)` }}
      />
    </div>
  );
}

export function HallOfIdentityView() {
  const scrollProgressRef = useRef<number>(0);
  const targetBearingAngleRef = useRef<number>(0);

  const [activeBearingId, setActiveBearingId] = useState<string>(
    HALL_OF_IDENTITY_CONFIG.personalCompass.bearings[0].id,
  );
  const [manuscriptOpen, setManuscriptOpen] = useState<boolean>(false);
  const [portraitNoteOpen, setPortraitNoteOpen] = useState<boolean>(false);
  const [chambersMenuOpen, setChambersMenuOpen] = useState<boolean>(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!manuscriptOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setManuscriptOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [manuscriptOpen]);

  const handleSelectBearing = (id: string, angleRad: number) => {
    setActiveBearingId(id);
    targetBearingAngleRef.current = angleRad;
  };

  const scrollToStory = () => {
    const el = document.getElementById('manuscript-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const {
    chamber,
    identityRecord,
    personalStory,
    portraitAlcove,
    academicArchive,
    personalCompass,
  } = HALL_OF_IDENTITY_CONFIG;

  const activeBearing =
    personalCompass.bearings.find((b) => b.id === activeBearingId) ??
    personalCompass.bearings[0];

  const compassDeg = Math.round((activeBearing.angleRad * 180) / Math.PI);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b0d11] text-[#f2efe8]">
      {/* Independent 3D Hall of Identity Scene */}
      <HallOfIdentityScene
        scrollProgressRef={scrollProgressRef}
        targetBearingAngleRef={targetBearingAngleRef}
        portraitFocus={portraitNoteOpen}
        reducedMotion={reducedMotion}
      />

      {/* Restrained Warm Archive Vignette keeping 3D artefacts glowing through */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(184, 154, 104, 0.06) 0%, rgba(11, 13, 17, 0.34) 68%, rgba(11, 13, 17, 0.78) 100%)',
        }}
      />

      <ScrollProgress />

      {/* Preserved Global Archive Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[rgba(225,215,195,0.12)] bg-[#0b0d11]/88 backdrop-blur-md">
        <nav
          aria-label="Chamber Navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
        >
          <div className="flex items-center gap-4">
            <Link
              href="/atrium"
              className="flex items-center gap-2.5 text-[#f2efe8] transition-colors hover:text-[#b89a68]"
            >
              <span
                className="flex h-8 w-8 items-center justify-center border border-[#b89a68]/60 bg-[#14181d] text-xs font-semibold tracking-[0.16em] text-[#b89a68] shadow-[0_0_14px_rgba(184,154,104,0.22)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                VD
              </span>
              <span className="hidden text-[11px] font-medium tracking-[0.2em] uppercase sm:inline">
                Grand Atrium
              </span>
            </Link>

            <span className="text-[#788995]" aria-hidden="true">
              /
            </span>

            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#b89a68] uppercase">
                {chamber.name}
              </p>
              <p className="hidden text-[11px] text-[#aaa69c] sm:block">{chamber.navLabel}</p>
            </div>
          </div>

          <div className="relative flex items-center gap-3">
            <button
              type="button"
              onClick={() => setChambersMenuOpen((prev) => !prev)}
              aria-expanded={chambersMenuOpen}
              className="cursor-pointer border border-[rgba(225,215,195,0.2)] bg-[#14181d] px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#f2efe8] uppercase transition-all hover:border-[#b89a68] hover:shadow-[0_0_16px_rgba(184,154,104,0.2)]"
            >
              Chambers (01/09)
            </button>
            <Link
              href="/chambers/celestial-observatory"
              className="hidden border border-[#b89a68]/65 bg-[#b89a68]/16 px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#f2efe8] uppercase shadow-[0_0_16px_rgba(184,154,104,0.2)] transition-all hover:bg-[#b89a68]/28 sm:inline-block"
            >
              Next: Observatory &rarr;
            </Link>

            {chambersMenuOpen && (
              <div className="absolute top-12 right-0 z-50 w-64 border border-[rgba(225,215,195,0.18)] bg-[#11151c]/96 p-3 shadow-2xl backdrop-blur-md">
                <p className="mb-2 px-2 font-mono text-[10px] tracking-[0.2em] text-[#b89a68] uppercase">
                  Archive Chambers
                </p>
                <ul className="space-y-1">
                  {CHAMBERS.map((c) => {
                    const isCurrent = c.slug === 'hall-of-identity';
                    return (
                      <li key={c.slug}>
                        <Link
                          href={`/chambers/${c.slug}`}
                          onClick={() => setChambersMenuOpen(false)}
                          className={`flex items-center justify-between px-2.5 py-1.5 text-xs transition-colors ${
                            isCurrent
                              ? 'bg-[#b89a68]/20 text-[#f2efe8]'
                              : 'text-[#aaa69c] hover:bg-[#1b2026] hover:text-[#f2efe8]'
                          }`}
                        >
                          <span>
                            {c.number}. {c.name}
                          </span>
                          {isCurrent && (
                            <span className="font-mono text-[9px] text-[#b89a68] uppercase">
                              Active
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8">
        {/* COMPOSITION 01 — THE IDENTITY ENTRANCE */}
        <section
          id="identity-entrance"
          aria-labelledby="identity-entrance-heading"
          className="grid min-h-[84vh] grid-cols-1 items-center gap-10 pb-8 lg:grid-cols-12"
        >
          <div className="relative overflow-hidden border border-[#b89a68]/45 bg-[#0f131a]/76 p-7 shadow-[0_0_60px_-14px_rgba(184,154,104,0.3)] backdrop-blur-md sm:p-10 lg:col-span-7">
            <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#b89a68]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#b89a68]" />

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#b89a68] shadow-[0_0_12px_#b89a68]" />
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#b89a68] uppercase">
                {chamber.name} &bull; {chamber.subtitle}
              </p>
            </div>

            <h1
              id="identity-entrance-heading"
              className="mt-4 text-4xl font-medium tracking-[0.1em] text-[#f2efe8] uppercase drop-shadow-[0_0_24px_rgba(184,154,104,0.22)] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {identityRecord.publicName}
            </h1>

            <p className="mt-3 text-sm font-medium tracking-[0.2em] text-[#8ba9c6] uppercase sm:text-base">
              {identityRecord.headline}
            </p>

            <p className="mt-5 text-lg leading-relaxed text-[#f2efe8]">
              {identityRecord.intro}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#aaa69c] sm:text-base">
              {identityRecord.supporting}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToStory}
                className="cursor-pointer border border-[#b89a68] bg-[#b89a68]/20 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase shadow-[0_0_24px_rgba(184,154,104,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b89a68]/34 hover:shadow-[0_0_32px_rgba(184,154,104,0.42)]"
              >
                Explore My Story
              </button>
              <Link
                href="/atrium"
                className="border border-[#8ba9c6]/45 bg-[#0d0f12]/75 px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#d9dce2] uppercase transition-all hover:border-[#8ba9c6] hover:shadow-[0_0_20px_rgba(139,169,198,0.24)]"
              >
                Return to Grand Atrium
              </Link>
            </div>
          </div>

          {/* Right: Glowing Arched Entrance Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="group relative w-full max-w-[325px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-t-full bg-[#b89a68]/22 opacity-75 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative border border-[#b89a68]/50 bg-[#12151c]/88 p-3 shadow-[0_24px_65px_rgba(0,0,0,0.78),0_0_36px_rgba(184,154,104,0.22)] transition-transform duration-300 group-hover:-translate-y-1">
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden border border-[#b89a68]/55 bg-[#1b2026]"
                  style={{ borderTopLeftRadius: '132px', borderTopRightRadius: '132px' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portraitAlcove.imagePath}
                    alt={portraitAlcove.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.16em] text-[#aaa69c] uppercase">
                  <span>{identityRecord.location}</span>
                  <span className="text-[#b89a68]">GCOEN &bull; 2029</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ThresholdDivider accent="#b89a68" />

        {/* COMPOSITION 02 — THE MANUSCRIPT GALLERY */}
        <section
          id="manuscript-gallery"
          aria-labelledby="manuscript-heading"
          className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12"
        >
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

          <div className="lg:col-span-7">
            <RevealOnScroll>
              <div className="relative overflow-hidden border border-[#b89a68]/45 bg-[#10141c]/78 p-7 shadow-[0_0_54px_-16px_rgba(184,154,104,0.28)] backdrop-blur-md transition-all duration-300 hover:border-[#b89a68]/80 sm:p-9">
                <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#b89a68]" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#b89a68]" />

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(225,215,195,0.12)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#b89a68]/55 bg-[#0d0f12] text-[#b89a68] shadow-[0_0_16px_rgba(184,154,104,0.25)]">
                      <ChamberSymbol slug="hall-of-identity" className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.24em] text-[#b89a68] uppercase">
                        02 &bull; {personalStory.subheading}
                      </p>
                      <h2
                        id="manuscript-heading"
                        className="mt-0.5 text-2xl font-medium tracking-[0.06em] text-[#f2efe8] uppercase sm:text-3xl"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {personalStory.heading}
                      </h2>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setManuscriptOpen(true)}
                    className="cursor-pointer border border-[#b89a68]/70 bg-[#b89a68]/16 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#f2efe8] uppercase shadow-[0_0_18px_rgba(184,154,104,0.2)] transition-all hover:bg-[#b89a68]/30"
                  >
                    Open Manuscript Reader
                  </button>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#f2efe8]/92 sm:text-[17px]">
                  {personalStory.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {personalStory.highlights.map((item) => (
                    <li
                      key={item}
                      className="border border-[#b89a68]/25 border-l-2 border-l-[#b89a68] bg-[#0b0d12]/75 px-3.5 py-2.5 text-xs text-[#d9dce2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b89a68]/65 hover:shadow-[0_0_18px_rgba(184,154,104,0.16)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <ThresholdDivider accent="#8ba9c6" />

        {/* COMPOSITION 03 — THE PORTRAIT ALCOVE */}
        <section
          id="portrait-alcove"
          aria-labelledby="portrait-heading"
          className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12"
        >
          <RevealOnScroll className="lg:col-span-5">
            <div className="group relative mx-auto max-w-[335px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-full bg-[#8ba9c6]/18 opacity-75 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative border border-[#b89a68]/55 bg-[#12151c]/90 p-3 shadow-[0_24px_65px_rgba(0,0,0,0.8),0_0_32px_rgba(139,169,198,0.18)] transition-transform duration-300 group-hover:-translate-y-1">
                <div
                  className="relative aspect-[3/4] w-full overflow-hidden border border-[#b89a68]/50 bg-[#1b2026]"
                  style={{ borderTopLeftRadius: '132px', borderTopRightRadius: '132px' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portraitAlcove.imagePath}
                    alt={portraitAlcove.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 px-2 pb-1 text-center">
                  <p
                    className="text-sm font-medium tracking-[0.12em] text-[#f2efe8] uppercase"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {portraitAlcove.captionTitle}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#b89a68] uppercase">
                    {portraitAlcove.captionSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="lg:col-span-7" delayMs={90}>
            <div className="relative border border-[#8ba9c6]/38 bg-[#10141c]/78 p-7 shadow-[0_0_50px_-16px_rgba(139,169,198,0.24)] backdrop-blur-md sm:p-9">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#8ba9c6] uppercase">
                03 &bull; Identity Record
              </p>
              <h2
                id="portrait-heading"
                className="mt-2 text-2xl font-medium tracking-[0.06em] text-[#f2efe8] uppercase sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {portraitAlcove.heading}
              </h2>

              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#8ba9c6]/25 bg-[#0b0d12]/75 p-4 transition-all hover:-translate-y-0.5 hover:border-[#8ba9c6]/60">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-[#788995] uppercase">
                    Full Name
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#f2efe8]">
                    {identityRecord.fullName}
                  </dd>
                </div>
                <div className="border border-[#8ba9c6]/25 bg-[#0b0d12]/75 p-4 transition-all hover:-translate-y-0.5 hover:border-[#8ba9c6]/60">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-[#788995] uppercase">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#f2efe8]">
                    {identityRecord.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setPortraitNoteOpen((prev) => !prev)}
                  className="cursor-pointer border border-[#b89a68]/55 bg-[#b89a68]/12 px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#b89a68] uppercase transition-all hover:border-[#b89a68] hover:text-[#f2efe8] hover:shadow-[0_0_16px_rgba(184,154,104,0.24)]"
                >
                  {portraitNoteOpen ? 'Hide Archival Note' : 'Focus 3D Portrait Alcove'}
                </button>
                {portraitNoteOpen && (
                  <p className="mt-3 border-l-2 border-[#b89a68] pl-4 text-xs leading-relaxed text-[#d9dce2]">
                    {portraitAlcove.note}
                  </p>
                )}
              </div>
            </div>
          </RevealOnScroll>
        </section>

        <ThresholdDivider accent="#c2a36a" />

        {/* COMPOSITION 04 — THE ACADEMIC ARCHIVE */}
        <section id="academic-archive" aria-labelledby="academic-heading" className="py-14">
          <RevealOnScroll>
            <div className="relative overflow-hidden border border-[#c2a36a]/40 bg-[#10141c]/78 p-7 shadow-[0_0_54px_-16px_rgba(194,163,106,0.24)] backdrop-blur-md sm:p-10">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#c2a36a] uppercase">
                04 &bull; Educational Identity
              </p>
              <h2
                id="academic-heading"
                className="mt-2 text-2xl font-medium tracking-[0.06em] text-[#f2efe8] uppercase sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {academicArchive.heading}
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {academicArchive.cards.map((card) => (
                  <div
                    key={card.label}
                    className="group relative border border-[#c2a36a]/28 bg-[#0b0d12]/80 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-[#c2a36a] hover:shadow-[0_0_26px_rgba(194,163,106,0.24)]"
                  >
                    <span className="block h-[2px] w-8 bg-[#c2a36a] transition-all duration-300 group-hover:w-full" />
                    <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-[#788995] uppercase">
                      {card.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#f2efe8]">{card.value}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs text-[#aaa69c]">{academicArchive.note}</p>
            </div>
          </RevealOnScroll>
        </section>

        <ThresholdDivider accent="#b89a68" />

        {/* COMPOSITION 05 — THE PERSONAL COMPASS */}
        <section id="personal-compass" aria-labelledby="compass-heading" className="py-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-7">
              <div className="relative overflow-hidden border border-[#b89a68]/45 bg-[#10141c]/82 p-7 shadow-[0_0_60px_-14px_rgba(184,154,104,0.3)] backdrop-blur-md sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.24em] text-[#b89a68] uppercase">
                      05 &bull; {personalCompass.subheading}
                    </p>
                    <h2
                      id="compass-heading"
                      className="mt-2 text-2xl font-medium tracking-[0.06em] text-[#f2efe8] uppercase sm:text-3xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {personalCompass.heading}
                    </h2>
                  </div>

                  {/* Live Synchronized HUD Compass Rose */}
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#b89a68]/55 bg-[#0b0d12] shadow-[0_0_24px_rgba(184,154,104,0.28)]"
                  >
                    <svg
                      viewBox="0 0 48 48"
                      className="h-10 w-10 transition-transform duration-500 ease-out"
                      style={{ transform: `rotate(${compassDeg}deg)` }}
                    >
                      <circle cx="24" cy="24" r="20" fill="none" stroke="#b89a68" strokeOpacity="0.45" strokeWidth="1.2" />
                      <polygon points="24,6 28,24 24,20 20,24" fill="#b89a68" />
                      <polygon points="24,42 28,24 24,28 20,24" fill="#788995" />
                      <circle cx="24" cy="24" r="2.5" fill="#f2efe8" />
                    </svg>
                  </div>
                </div>

                {/* Five Concise Interest Bearings */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {personalCompass.bearings.map((bearing) => {
                    const active = bearing.id === activeBearing.id;
                    return (
                      <button
                        key={bearing.id}
                        type="button"
                        onClick={() => handleSelectBearing(bearing.id, bearing.angleRad)}
                        className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                          active
                            ? '-translate-y-0.5 border-[#b89a68] bg-[#b89a68]/24 text-[#f2efe8] shadow-[0_0_22px_rgba(184,154,104,0.34)]'
                            : 'border-[rgba(225,215,195,0.16)] bg-[#0b0d12]/75 text-[#aaa69c] hover:-translate-y-0.5 hover:border-[#b89a68]/65 hover:text-[#f2efe8]'
                        }`}
                      >
                        {bearing.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 border-l-2 border-[#b89a68] bg-[#0b0d12]/78 p-4 shadow-[0_0_24px_rgba(184,154,104,0.12)]">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#b89a68] uppercase">
                    Active Bearing &bull; {activeBearing.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#f2efe8]/92">
                    {activeBearing.summary}
                  </p>
                </div>

                {/* Future Direction */}
                <div className="mt-7 border-t border-[rgba(225,215,195,0.1)] pt-6">
                  <p className="font-mono text-xs tracking-[0.22em] text-[#8ba9c6] uppercase">
                    {personalCompass.futureDirection.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#f2efe8]/90">
                    {personalCompass.futureDirection.line}
                  </p>
                </div>

                {/* Continuation Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[rgba(225,215,195,0.1)] pt-6">
                  <Link
                    href="/atrium"
                    className="border border-[rgba(225,215,195,0.24)] bg-[#0d0f12] px-5 py-3 text-xs font-medium tracking-[0.2em] text-[#aaa69c] uppercase transition-all hover:border-[#b89a68] hover:text-[#f2efe8]"
                  >
                    &larr; Return to Grand Atrium
                  </Link>
                  <Link
                    href="/chambers/celestial-observatory"
                    className="border border-[#8ba9c6] bg-[#8ba9c6]/18 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase shadow-[0_0_24px_rgba(139,169,198,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#8ba9c6]/30 hover:shadow-[0_0_30px_rgba(139,169,198,0.38)]"
                  >
                    Continue to Celestial Observatory &rarr;
                  </Link>
                </div>
                <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#788995] uppercase">
                  Explore my academic and career journey
                </p>
              </div>
            </RevealOnScroll>

            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
          </div>
        </section>
      </main>

      {/* Accessible Manuscript Reader Modal */}
      {manuscriptOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manuscript-reader-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d11]/88 p-4 backdrop-blur-md"
          onClick={() => setManuscriptOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto border border-[#b89a68]/55 bg-[#12151c] p-7 shadow-[0_0_60px_rgba(184,154,104,0.24)] sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(225,215,195,0.14)] pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#b89a68] uppercase">
                  Archival Manuscript
                </p>
                <h3
                  id="manuscript-reader-title"
                  className="mt-1 text-2xl font-medium text-[#f2efe8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {identityRecord.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setManuscriptOpen(false)}
                className="cursor-pointer border border-[rgba(225,215,195,0.2)] px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#aaa69c] uppercase hover:border-[#b89a68] hover:text-[#f2efe8]"
              >
                Close
              </button>
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#f2efe8]/92">
              {personalStory.summary}
            </p>
            <ul className="mt-5 space-y-2 border-t border-[rgba(225,215,195,0.1)] pt-4 text-sm text-[#aaa69c]">
              {personalStory.highlights.map((h) => (
                <li key={h}>&bull; {h}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

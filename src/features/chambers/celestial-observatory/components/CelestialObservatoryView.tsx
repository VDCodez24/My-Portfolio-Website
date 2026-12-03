'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CHAMBERS } from '@/config/chambers.config';
import {
  CELESTIAL_OBSERVATORY_CONFIG,
  getCategoryAccentHex,
  OBSERVATORY_MILESTONES,
  type ChronoMilestone,
} from '@/config/celestialObservatory.config';
import { CelestialObservatoryScene } from './CelestialObservatoryScene';

type PlaybackSpeed = 0.5 | 1 | 1.5;

const SPEED_INTERVAL_MS: Record<PlaybackSpeed, number> = {
  0.5: 5600,
  1: 3600,
  1.5: 2300,
};

function StatusBadge({ statusLabel }: { statusLabel: ChronoMilestone['statusLabel'] }) {
  const styles =
    statusLabel === 'COMPLETED'
      ? 'border-[#72D6F2]/45 bg-[#72D6F2]/12 text-[#72D6F2]'
      : statusLabel === 'ONGOING'
        ? 'border-[#9586E9]/55 bg-[#9586E9]/16 text-[#c5baff]'
        : 'border-[#F2F6FF]/55 bg-[#F2F6FF]/12 text-[#F2F6FF]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase ${styles}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {statusLabel}
    </span>
  );
}

export function CelestialObservatoryView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [guidedOpen, setGuidedOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [chamberMenuOpen, setChamberMenuOpen] = useState(false);

  const scrollProgressRef = useRef(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineSectionRef = useRef<HTMLElement | null>(null);
  const programmaticScrollUntilRef = useRef(0);
  const chamberMenuRef = useRef<HTMLDivElement | null>(null);

  const totalMilestones = OBSERVATORY_MILESTONES.length;
  const activeMilestone = OBSERVATORY_MILESTONES[activeIndex];

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Close chamber switcher menu on outside click or Escape
  useEffect(() => {
    if (!chamberMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (chamberMenuRef.current && !chamberMenuRef.current.contains(e.target as Node)) {
        setChamberMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    return () => window.removeEventListener('mousedown', handlePointerDown);
  }, [chamberMenuOpen]);

  const scrollToMilestoneCard = useCallback(
    (index: number) => {
      const targetEl = cardRefs.current[index];
      if (!targetEl) return;
      programmaticScrollUntilRef.current = Date.now() + 900;
      targetEl.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    },
    [reducedMotion]
  );

  // Shared selector used by cards, 3D stars, Journey at a Glance, and Guided Mode
  const selectMilestone = useCallback(
    (index: number, options?: { pauseAutoplay?: boolean; scrollIntoView?: boolean }) => {
      const clamped = Math.max(0, Math.min(totalMilestones - 1, index));
      setActiveIndex(clamped);
      if (options?.pauseAutoplay) {
        setIsPlaying(false);
      }
      if (options?.scrollIntoView) {
        scrollToMilestoneCard(clamped);
      }
    },
    [scrollToMilestoneCard, totalMilestones]
  );

  // Sync scroll position -> scrollProgressRef & active milestone in Scroll Mode
  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      // Do not override guided programmatic scroll while it is settling
      if (Date.now() < programmaticScrollUntilRef.current) return;

      const viewportCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      // Only track cards when timeline is near/in viewport
      if (minDistance < window.innerHeight * 0.75) {
        setActiveIndex(closestIdx);
      }
    };

    const onScroll = () => {
      if (Date.now() >= programmaticScrollUntilRef.current && isPlaying) {
        // Manual scroll immediately pauses guided autoplay
        setIsPlaying(false);
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    const onManualInput = () => {
      if (isPlaying) {
        setIsPlaying(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onManualInput, { passive: true });
    window.addEventListener('touchstart', onManualInput, { passive: true });

    updateFromScroll();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onManualInput);
      window.removeEventListener('touchstart', onManualInput);
    };
  }, [isPlaying]);

  // Guided Mode Autoplay Timer
  useEffect(() => {
    if (!guidedOpen || !isPlaying) return;
    const intervalMs = SPEED_INTERVAL_MS[playbackSpeed];

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= totalMilestones - 1) {
          setIsPlaying(false);
          return prev;
        }
        const next = prev + 1;
        scrollToMilestoneCard(next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [guidedOpen, isPlaying, playbackSpeed, scrollToMilestoneCard, totalMilestones]);

  // Escape key pauses/exits guided mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (chamberMenuOpen) {
          setChamberMenuOpen(false);
        } else if (isPlaying) {
          setIsPlaying(false);
        } else if (guidedOpen) {
          setGuidedOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chamberMenuOpen, guidedOpen, isPlaying]);

  const handleStartGuidedJourney = () => {
    setGuidedOpen(true);
    setIsPlaying(false);
    selectMilestone(0, { scrollIntoView: true });
  };

  const handlePlayToggle = () => {
    if (!guidedOpen) setGuidedOpen(true);
    if (!isPlaying && activeIndex >= totalMilestones - 1) {
      selectMilestone(0, { scrollIntoView: true });
    }
    setIsPlaying((prev) => !prev);
  };

  const handleTimelineKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectMilestone(activeIndex + 1, { pauseAutoplay: true, scrollIntoView: true });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectMilestone(activeIndex - 1, { pauseAutoplay: true, scrollIntoView: true });
    } else if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement;
      if (target.tagName !== 'BUTTON' && target.tagName !== 'A' && target.tagName !== 'INPUT') {
        e.preventDefault();
        const id = activeMilestone.id;
        setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
      }
    }
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToTimeline = () => {
    timelineSectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const progressPercent =
    totalMilestones > 1 ? Math.round((activeIndex / (totalMilestones - 1)) * 100) : 0;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080D1B] text-[#F2F6FF]">
      {/* Persistent Synchronised 3D Observatory Canvas */}
      <CelestialObservatoryScene
        activeIndex={activeIndex}
        hoveredIndex={hoveredIndex}
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
        onSelectMilestone={(idx) =>
          selectMilestone(idx, { pauseAutoplay: true, scrollIntoView: true })
        }
        onHoverMilestone={setHoveredIndex}
      />

      {/* Subtle vignette for text legibility over 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_32%,rgba(8,13,27,0.72)_100%)]"
      />

      {/* Global Chamber Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#72D6F2]/20 bg-[#080D1B]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/atrium"
              className="border border-[#9D8966]/50 bg-[#9D8966]/12 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#F2F6FF] uppercase transition-colors hover:border-[#72D6F2] hover:bg-[#72D6F2]/15 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
            >
              &larr; Grand Atrium
            </Link>
            <div className="hidden sm:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#72D6F2] uppercase">
                Chamber 02/09 &bull; Celestial Observatory
              </p>
              <p className="text-[11px] text-[#AAB8CA]">
                Education, Career Timeline &amp; Future Goals
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (guidedOpen) {
                  setIsPlaying(false);
                  setGuidedOpen(false);
                } else {
                  handleStartGuidedJourney();
                }
              }}
              className="border border-[#72D6F2]/55 bg-[#72D6F2]/14 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F2F6FF] uppercase transition-colors hover:bg-[#72D6F2]/25 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
            >
              {guidedOpen ? 'Exit Guided Mode' : 'Start Journey'}
            </button>

            <div ref={chamberMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={chamberMenuOpen}
                onClick={() => setChamberMenuOpen((o) => !o)}
                className="border border-[#AAB8CA]/30 bg-[#101A35]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#AAB8CA] uppercase transition-colors hover:border-[#72D6F2] hover:text-[#F2F6FF] focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
              >
                Chambers (02/09)
              </button>

              {chamberMenuOpen && (
                <nav
                  aria-label="Chamber Directory Navigation"
                  className="absolute right-0 mt-2 w-72 border border-[#72D6F2]/30 bg-[#080D1B]/96 p-2 shadow-2xl backdrop-blur-lg"
                >
                  {CHAMBERS.map((chamber) => {
                    const isCurrent = chamber.slug === 'celestial-observatory';
                    return (
                      <Link
                        key={chamber.slug}
                        href={`/chambers/${chamber.slug}`}
                        onClick={() => setChamberMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                          isCurrent
                            ? 'bg-[#72D6F2]/18 text-[#F2F6FF]'
                            : 'text-[#AAB8CA] hover:bg-[#101A35] hover:text-[#F2F6FF]'
                        }`}
                      >
                        <span>
                          <span className="mr-2 font-mono text-[10px] text-[#72D6F2]">
                            {chamber.number}
                          </span>
                          {chamber.name}
                        </span>
                        <span className="text-[10px] text-[#8CAEF6]">
                          {isCurrent ? 'Here' : chamber.implemented ? 'Open' : `Step ${chamber.stepNumber}`}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layer */}
      <main className="relative z-20 mx-auto max-w-6xl px-4 pb-28 sm:px-6">
        {/* COMPOSITION 01 — THE CELESTIAL ARRIVAL */}
        <section
          aria-labelledby="observatory-heading"
          className="flex min-h-[76vh] flex-col items-center justify-center py-16 text-center"
        >
          <div className="max-w-3xl border border-[#72D6F2]/28 bg-[#080D1B]/72 p-7 shadow-[0_0_60px_-20px_rgba(114,214,242,0.28)] backdrop-blur-md sm:p-10">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#72D6F2] uppercase">
              Chamber 02 &bull; Academic &amp; Career Journey
            </p>
            <h1
              id="observatory-heading"
              className="mt-3 text-3xl font-semibold tracking-[0.08em] text-[#F2F6FF] uppercase sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {CELESTIAL_OBSERVATORY_CONFIG.chamber.name}
            </h1>
            <p className="mt-1.5 font-mono text-xs tracking-[0.2em] text-[#8CAEF6] uppercase">
              ({CELESTIAL_OBSERVATORY_CONFIG.chamber.friendlyLabel})
            </p>
            <p className="mt-5 text-lg font-medium text-[#F2F6FF] sm:text-xl">
              &ldquo;{CELESTIAL_OBSERVATORY_CONFIG.chamber.statement}&rdquo;
            </p>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#AAB8CA]">
              {CELESTIAL_OBSERVATORY_CONFIG.chamber.introDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={scrollToTimeline}
                className="border border-[#72D6F2]/70 bg-[#72D6F2]/20 px-6 py-2.5 font-mono text-xs font-medium tracking-[0.18em] text-[#F2F6FF] uppercase transition-all hover:bg-[#72D6F2]/30 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
              >
                Explore My Journey
              </button>
              <button
                type="button"
                onClick={handleStartGuidedJourney}
                className="border border-[#9586E9]/65 bg-[#9586E9]/18 px-6 py-2.5 font-mono text-xs font-medium tracking-[0.18em] text-[#F2F6FF] uppercase transition-all hover:bg-[#9586E9]/30 focus-visible:outline-2 focus-visible:outline-[#9586E9]"
              >
                Start Guided Journey
              </button>
              <Link
                href="/atrium"
                className="border border-[#9D8966]/50 bg-[#101A35]/75 px-5 py-2.5 font-mono text-xs tracking-[0.18em] text-[#AAB8CA] uppercase transition-colors hover:border-[#9D8966] hover:text-[#F2F6FF] focus-visible:outline-2 focus-visible:outline-[#9D8966]"
              >
                Return to Grand Atrium
              </Link>
            </div>
          </div>
        </section>

        {/* QUICK-EXPLORE EXPERIENCE — JOURNEY AT A GLANCE */}
        <section
          aria-labelledby="glance-heading"
          className="mb-16 border border-[#8CAEF6]/25 bg-[#101A35]/78 p-5 backdrop-blur-md sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8CAEF6]/20 pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#72D6F2] uppercase">
                Quick-Explore Index
              </p>
              <h2
                id="glance-heading"
                className="mt-1 text-lg font-medium tracking-[0.08em] text-[#F2F6FF] uppercase sm:text-xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                JOURNEY AT A GLANCE
              </h2>
            </div>
            <button
              type="button"
              onClick={scrollToTimeline}
              className="border border-[#72D6F2]/45 bg-[#72D6F2]/12 px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#72D6F2] uppercase transition-colors hover:bg-[#72D6F2]/22 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
            >
              Show Full Journey &darr;
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {OBSERVATORY_MILESTONES.map((milestone, idx) => {
              const isSelected = idx === activeIndex;
              const accent = getCategoryAccentHex(milestone.category);
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() =>
                    selectMilestone(idx, { pauseAutoplay: true, scrollIntoView: true })
                  }
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`flex items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#72D6F2] ${
                    isSelected
                      ? 'bg-[#252C60]/75 text-[#F2F6FF]'
                      : 'bg-[#080D1B]/65 text-[#AAB8CA] hover:bg-[#101A35] hover:text-[#F2F6FF]'
                  }`}
                  style={{
                    borderColor: isSelected ? accent : `${accent}35`,
                  }}
                >
                  <span className="flex items-center gap-2.5 text-xs font-medium">
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: accent }}
                    >
                      {milestone.numberLabel}
                    </span>
                    <span>{milestone.quickLabel}</span>
                  </span>
                  <span
                    className="shrink-0 font-mono text-[9px] tracking-[0.12em] uppercase"
                    style={{ color: accent }}
                  >
                    {milestone.statusLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* MODE TWO — INTERACTIVE GUIDED JOURNEY CONTROL PANEL */}
        <section
          aria-labelledby="guided-heading"
          className="sticky top-[57px] z-30 mb-12 border border-[#72D6F2]/35 bg-[#080D1B]/92 p-4 shadow-[0_12px_40px_-14px_rgba(8,13,27,0.95)] backdrop-blur-md sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  id="guided-heading"
                  className="font-mono text-xs font-semibold tracking-[0.2em] text-[#72D6F2] uppercase"
                >
                  EXPLORE THE JOURNEY
                </h2>
                <span className="border border-[#8CAEF6]/35 bg-[#101A35] px-2 py-0.5 font-mono text-[10px] text-[#AAB8CA]">
                  {activeMilestone.numberLabel} / {String(totalMilestones).padStart(2, '0')} &bull;{' '}
                  {activeMilestone.shortTitle}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#AAB8CA]">
                An interactive exploration of my academic and professional milestones.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!guidedOpen ? (
                <button
                  type="button"
                  onClick={handleStartGuidedJourney}
                  className="border border-[#72D6F2]/70 bg-[#72D6F2]/20 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#F2F6FF] uppercase transition-colors hover:bg-[#72D6F2]/30 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
                >
                  Start Journey
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    aria-label="Previous milestone"
                    disabled={activeIndex === 0}
                    onClick={() =>
                      selectMilestone(activeIndex - 1, {
                        pauseAutoplay: true,
                        scrollIntoView: true,
                      })
                    }
                    className="border border-[#AAB8CA]/35 bg-[#101A35] px-3 py-1.5 font-mono text-[11px] text-[#F2F6FF] uppercase transition-colors hover:border-[#72D6F2] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
                  >
                    &larr; Prev
                  </button>

                  <button
                    type="button"
                    aria-label={isPlaying ? 'Pause Journey' : 'Play Journey'}
                    onClick={handlePlayToggle}
                    className="border border-[#72D6F2]/70 bg-[#72D6F2]/22 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#F2F6FF] uppercase transition-colors hover:bg-[#72D6F2]/35 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
                  >
                    {isPlaying
                      ? 'Pause Journey'
                      : activeIndex > 0 && activeIndex < totalMilestones - 1
                        ? 'Resume'
                        : 'Play Journey'}
                  </button>

                  <button
                    type="button"
                    aria-label="Next milestone"
                    disabled={activeIndex === totalMilestones - 1}
                    onClick={() =>
                      selectMilestone(activeIndex + 1, {
                        pauseAutoplay: true,
                        scrollIntoView: true,
                      })
                    }
                    className="border border-[#AAB8CA]/35 bg-[#101A35] px-3 py-1.5 font-mono text-[11px] text-[#F2F6FF] uppercase transition-colors hover:border-[#72D6F2] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
                  >
                    Next &rarr;
                  </button>

                  {/* Speed selector */}
                  <div
                    role="group"
                    aria-label="Playback speed"
                    className="flex items-center border border-[#AAB8CA]/25 bg-[#101A35]"
                  >
                    {([0.5, 1, 1.5] as PlaybackSpeed[]).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`px-2 py-1.5 font-mono text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-[#72D6F2] ${
                          playbackSpeed === spd
                            ? 'bg-[#72D6F2]/25 text-[#F2F6FF]'
                            : 'text-[#AAB8CA] hover:text-[#F2F6FF]'
                        }`}
                      >
                        {spd}&times;
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setGuidedOpen(false);
                    }}
                    className="border border-[#9D8966]/45 bg-[#9D8966]/14 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#AAB8CA] uppercase transition-colors hover:text-[#F2F6FF] focus-visible:outline-2 focus-visible:outline-[#9D8966]"
                  >
                    Exit
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Progress Scrubber & Timeline Progress Indicator */}
          <div className="mt-3 flex items-center gap-3">
            <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#8CAEF6] uppercase">
              Progress {progressPercent}%
            </span>
            <input
              type="range"
              aria-label="Timeline progress scrubber"
              min={0}
              max={totalMilestones - 1}
              step={1}
              value={activeIndex}
              onChange={(e) =>
                selectMilestone(Number(e.target.value), {
                  pauseAutoplay: true,
                  scrollIntoView: true,
                })
              }
              className="h-1.5 w-full cursor-pointer accent-[#72D6F2]"
            />
          </div>
        </section>

        {/* COMPOSITION 02 — THE CHRONO-CONSTELLATION TIMELINE (MODE ONE) */}
        <section
          ref={timelineSectionRef}
          aria-labelledby="timeline-heading"
          tabIndex={0}
          onKeyDown={handleTimelineKeyDown}
          className="mb-24 outline-none focus-visible:ring-1 focus-visible:ring-[#72D6F2]/50"
        >
          <div className="mb-10 text-center">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#72D6F2] uppercase">
              Chronological Star Path
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 text-2xl font-medium tracking-[0.08em] text-[#F2F6FF] uppercase sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              THE CHRONO-CONSTELLATION TIMELINE
            </h2>
            <p className="mt-2 text-xs text-[#AAB8CA]">
              Scroll naturally or use Left/Right arrows to inspect each milestone star.
            </p>
          </div>

          {/* Desktop & Mobile Responsive Constellation Rail */}
          <div className="relative">
            {/* Central luminous axis on desktop, left rail on mobile */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-[#72D6F2]/70 via-[#9586E9]/60 to-[#F2F6FF]/65 md:left-1/2 md:-translate-x-1/2"
            />

            <ol className="space-y-8 md:space-y-12">
              {OBSERVATORY_MILESTONES.map((milestone, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                const isHovered = idx === hoveredIndex;
                const isRightSide = idx % 2 === 1;
                const accent = getCategoryAccentHex(milestone.category);
                const isExpanded = Boolean(expandedIds[milestone.id]);

                return (
                  <li
                    key={milestone.id}
                    className="relative pl-11 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
                  >
                    {/* Star Node Marker on Axis */}
                    <button
                      type="button"
                      aria-label={`Select milestone ${milestone.numberLabel}: ${milestone.shortTitle}`}
                      onClick={() =>
                        selectMilestone(idx, {
                          pauseAutoplay: true,
                          scrollIntoView: true,
                        })
                      }
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`absolute top-6 left-4 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border transition-all focus-visible:outline-2 focus-visible:outline-[#72D6F2] md:top-1/2 md:left-1/2 md:-translate-y-1/2 ${
                        isActive
                          ? 'scale-125 bg-[#080D1B]'
                          : isHovered
                            ? 'scale-110 bg-[#101A35]'
                            : 'bg-[#080D1B]'
                      }`}
                      style={{
                        borderColor: accent,
                        boxShadow: isActive
                          ? `0 0 22px 2px ${accent}88`
                          : isCompleted
                            ? `0 0 12px -2px ${accent}55`
                            : 'none',
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            isActive || isCompleted || milestone.status === 'ongoing'
                              ? accent
                              : '#AAB8CA',
                        }}
                      />
                    </button>

                    {/* Spacer column on desktop for alternating layout */}
                    {isRightSide && <div className="hidden md:block" />}

                    {/* Milestone DOM Information Card */}
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      onClick={() =>
                        selectMilestone(idx, { pauseAutoplay: true })
                      }
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`cursor-pointer border p-5 backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? 'bg-[#101A35]/92 shadow-[0_0_38px_-14px_rgba(114,214,242,0.5)]'
                          : 'bg-[#080D1B]/82 hover:bg-[#101A35]/88'
                      }`}
                      style={{
                        borderColor: isActive ? accent : `${accent}38`,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-[11px] tracking-[0.2em] uppercase"
                          style={{ color: accent }}
                        >
                          Milestone {milestone.numberLabel} &bull; {milestone.stageLabel}
                        </span>
                        <StatusBadge statusLabel={milestone.statusLabel} />
                      </div>

                      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                        <h3
                          className="text-lg font-medium text-[#F2F6FF] sm:text-xl"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {milestone.shortTitle}
                        </h3>
                        <span
                          className="font-mono text-base font-semibold sm:text-lg"
                          style={{ color: accent }}
                        >
                          {milestone.primaryMetric}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#AAB8CA]">
                        {milestone.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpanded(milestone.id);
                          }}
                          className="font-mono text-[10px] tracking-[0.16em] text-[#8CAEF6] uppercase hover:text-[#72D6F2] focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
                        >
                          {isExpanded ? 'Hide Details −' : 'More Details +'}
                        </button>

                        {milestone.crossLink && (
                          <Link
                            href={milestone.crossLink.href}
                            onClick={(e) => e.stopPropagation()}
                            className="font-mono text-[10px] tracking-[0.16em] text-[#9586E9] uppercase hover:text-[#F2F6FF]"
                          >
                            {milestone.crossLink.label} &rarr;
                          </Link>
                        )}
                      </div>

                      {isExpanded && (
                        <ul className="mt-3 space-y-1.5 border-t border-[#8CAEF6]/20 pt-3 text-xs text-[#AAB8CA]">
                          {milestone.details.map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: accent }}
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* COMPOSITION 03 — THE ACADEMIC CONSTELLATION */}
        <section
          aria-labelledby="academic-heading"
          className="mb-20 border border-[#72D6F2]/30 bg-[#101A35]/78 p-6 backdrop-blur-md sm:p-8"
        >
          <div className="border-b border-[#72D6F2]/20 pb-5">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#72D6F2] uppercase">
              Verified Educational Progression
            </p>
            <h2
              id="academic-heading"
              className="mt-1.5 text-2xl font-medium tracking-[0.08em] text-[#F2F6FF] uppercase sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {CELESTIAL_OBSERVATORY_CONFIG.academicConstellation.heading}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CELESTIAL_OBSERVATORY_CONFIG.academicConstellation.clusters.map((cluster) => (
              <div
                key={cluster.id}
                className="border border-[#72D6F2]/28 bg-[#080D1B]/78 p-4"
              >
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8CAEF6] uppercase">
                  {cluster.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-[#72D6F2]">
                  {cluster.metric}
                </p>
                <h3 className="mt-1.5 text-sm font-medium text-[#F2F6FF]">
                  {cluster.title}
                </h3>
                <p className="mt-1 text-xs text-[#AAB8CA]">{cluster.meta}</p>
              </div>
            ))}
          </div>

          {/* Accurate Numerical SGPA Scale Comparison (0–10 Scale) */}
          <div className="mt-7 border border-[#8CAEF6]/25 bg-[#080D1B]/72 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-mono text-xs tracking-[0.18em] text-[#F2F6FF] uppercase">
                Semester SGPA Comparison (10-Point Scale)
              </h3>
              <span className="text-[11px] text-[#AAB8CA]">
                Individual semester SGPAs — not cumulative CGPA. Sem 3 is ongoing.
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {CELESTIAL_OBSERVATORY_CONFIG.academicConstellation.sgpaComparison.map((sem) => {
                const widthPct = (sem.sgpa / 10) * 100;
                return (
                  <div key={sem.label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#F2F6FF]">{sem.label}</span>
                      <span className="font-mono font-semibold text-[#72D6F2]">
                        {sem.sgpa.toFixed(2)} / 10.00 SGPA
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden bg-[#101A35]">
                      <div
                        className="h-full bg-gradient-to-r from-[#8CAEF6] to-[#72D6F2]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMPOSITION 04 — PROFESSIONAL JOURNEY */}
        <section
          aria-labelledby="professional-heading"
          className="mb-20 border border-[#9586E9]/35 bg-[#101A35]/78 p-6 backdrop-blur-md sm:p-8"
        >
          <div className="border-b border-[#9586E9]/22 pb-5">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#9586E9] uppercase">
              Leadership &amp; Collaborative Exposure
            </p>
            <h2
              id="professional-heading"
              className="mt-1.5 text-2xl font-medium tracking-[0.08em] text-[#F2F6FF] uppercase sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {CELESTIAL_OBSERVATORY_CONFIG.professionalJourney.heading}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CELESTIAL_OBSERVATORY_CONFIG.professionalJourney.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[#9586E9]/35 bg-[#080D1B]/78 p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9586E9] uppercase">
                      {item.period}
                    </span>
                    <StatusBadge statusLabel={item.status} />
                  </div>
                  <h3
                    className="mt-3 text-lg font-medium text-[#F2F6FF]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.organisation} &mdash; {item.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB8CA]">
                    {item.description}
                  </p>
                </div>

                {'links' in item && item.links && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[#9586E9]/20 pt-3">
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="font-mono text-[10px] tracking-[0.16em] text-[#9586E9] uppercase hover:text-[#F2F6FF]"
                      >
                        {link.label} &rarr;
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* COMPOSITION 05 — THE NEXT HORIZON */}
        <section
          aria-labelledby="horizon-heading"
          className="border border-[#F2F6FF]/35 bg-[#080D1B]/85 p-7 text-center backdrop-blur-md sm:p-10"
        >
          <span className="inline-block border border-[#72D6F2]/55 bg-[#72D6F2]/12 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#72D6F2] uppercase">
            {CELESTIAL_OBSERVATORY_CONFIG.nextHorizon.badge}
          </span>
          <h2
            id="horizon-heading"
            className="mt-4 text-2xl font-semibold tracking-[0.1em] text-[#F2F6FF] uppercase sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {CELESTIAL_OBSERVATORY_CONFIG.nextHorizon.heading}
          </h2>
          <p className="mt-2 font-mono text-sm tracking-[0.16em] text-[#8CAEF6] uppercase">
            {CELESTIAL_OBSERVATORY_CONFIG.nextHorizon.supportingTitle}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#AAB8CA]">
            {CELESTIAL_OBSERVATORY_CONFIG.nextHorizon.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {CELESTIAL_OBSERVATORY_CONFIG.nextHorizon.focusAreas.map((area) => (
              <span
                key={area}
                className="border border-[#8CAEF6]/30 bg-[#101A35]/80 px-3 py-1 text-xs text-[#F2F6FF]"
              >
                {area}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/chambers/knowledge-sanctum"
              className="border border-[#72D6F2]/70 bg-[#72D6F2]/20 px-6 py-3 font-mono text-xs font-medium tracking-[0.18em] text-[#F2F6FF] uppercase transition-colors hover:bg-[#72D6F2]/30 focus-visible:outline-2 focus-visible:outline-[#72D6F2]"
            >
              Continue to Knowledge Sanctum (Skills &amp; Technical Knowledge) &rarr;
            </Link>
            <Link
              href="/atrium"
              className="border border-[#9D8966]/55 bg-[#101A35]/80 px-5 py-3 font-mono text-xs tracking-[0.18em] text-[#AAB8CA] uppercase transition-colors hover:border-[#9D8966] hover:text-[#F2F6FF] focus-visible:outline-2 focus-visible:outline-[#9D8966]"
            >
              Return to Grand Atrium
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

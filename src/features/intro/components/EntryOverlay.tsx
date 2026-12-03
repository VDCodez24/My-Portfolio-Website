'use client';

import type { IntroPhase } from '../types/intro.types';

interface EntryOverlayProps {
  phase: IntroPhase;
  entryOverlayRef: React.RefObject<HTMLDivElement | null>;
  onEnter: () => void;
  onSkip: () => void;
  onResetView: () => void;
}

export function EntryOverlay({
  phase,
  entryOverlayRef,
  onEnter,
  onSkip,

}: EntryOverlayProps) {
  return (
    <>
      {phase === 'idle' && (
        <div
          ref={entryOverlayRef}
          className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-between px-4 py-7 sm:px-8 sm:py-10"
        >
          {/* Minimal Welcome Heading above the central dome */}
          <header className="flex flex-col items-center text-center">
            <h1
              className="text-2xl font-medium tracking-[0.32em] text-[#d9dce2] uppercase drop-shadow-[0_2px_16px_rgba(5,10,20,0.9)] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              WELCOME
            </h1>
          </header>

          {/* Accessible Entrance Control aligned with the gate */}
          <div className="flex flex-col items-center pb-2 sm:pb-4">
            <button
              type="button"
              onClick={onEnter}
              aria-label="Click to enter Sefirah Castle"
              className="pointer-events-auto cursor-pointer border border-[#c7d4e5]/35 bg-[#0b1527]/80 px-8 py-3 text-xs font-medium tracking-[0.28em] text-[#c7d4e5] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#c2a36a]/85 hover:bg-[#14243b]/90 hover:text-[#f2e6d0] hover:shadow-[0_0_24px_rgba(194,163,106,0.22)] active:scale-[0.98]"
            >
              Click to Enter
            </button>
          </div>
        </div>
      )}

      {phase === 'entering' && (
        <div className="pointer-events-none fixed inset-x-0 bottom-8 z-40 flex justify-center px-6">
          <button
            type="button"
            onClick={onSkip}
            className="pointer-events-auto cursor-pointer border border-[#65717d]/60 bg-[#050a14]/80 px-5 py-2 text-[11px] font-medium tracking-[0.22em] text-[#c7d4e5] uppercase backdrop-blur-md transition-colors hover:border-[#c2a36a]/80 hover:text-[#f2e6d0]"
          >
            Skip Intro
          </button>
        </div>
      )}
    </>
  );
}

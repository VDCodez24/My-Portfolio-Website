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
  onResetView,
}: EntryOverlayProps) {
  return (
    <>
      {phase === 'idle' && (
        <div
          ref={entryOverlayRef}
          className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-between px-4 py-7 sm:px-8 sm:py-10"
        >
          {/* Refined Welcome Heading above the central dome */}
          <header className="flex flex-col items-center text-center">
            <h1
              className="text-2xl font-medium tracking-[0.32em] text-[#d9dce2] uppercase drop-shadow-[0_2px_16px_rgba(5,10,20,0.9)] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              WELCOME
            </h1>
            <p className="mt-2 text-[10px] font-normal tracking-[0.34em] text-[#c7d4e5]/75 uppercase sm:text-xs">
              An Ancient Realm Beyond Time
            </p>
          </header>

          {/* Bottom Entrance Control & Discreet Interaction Hint */}
          <div className="flex flex-col items-center gap-4 pb-1 sm:pb-2">
            <button
              type="button"
              onClick={onEnter}
              aria-label="Click to enter Sefirah Castle"
              className="pointer-events-auto cursor-pointer border border-[#c7d4e5]/35 bg-[#0b1527]/80 px-8 py-3 text-xs font-medium tracking-[0.28em] text-[#c7d4e5] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#c2a36a]/85 hover:bg-[#14243b]/90 hover:text-[#f2e6d0] hover:shadow-[0_0_24px_rgba(194,163,106,0.22)] active:scale-[0.98]"
            >
              Click to Enter
            </button>

            <p className="text-[10px] tracking-[0.26em] text-[#c7d4e5]/60 uppercase">
              Drag to Explore &bull; Scroll to Zoom
            </p>
          </div>

          {/* Discreet Reset Camera Control */}
          <button
            type="button"
            onClick={onResetView}
            aria-label="Reset camera to default front view"
            className="pointer-events-auto fixed right-4 bottom-4 cursor-pointer border border-[#c7d4e5]/25 bg-[#050a14]/70 px-3 py-1.5 text-[10px] tracking-[0.2em] text-[#c7d4e5]/75 uppercase backdrop-blur-sm transition-colors hover:border-[#c2a36a]/70 hover:text-[#f2e6d0] sm:right-6 sm:bottom-6"
          >
            Reset View
          </button>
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

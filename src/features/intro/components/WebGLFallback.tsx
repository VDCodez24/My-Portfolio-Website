'use client';

import type { IntroPhase } from '../types/intro.types';

interface WebGLFallbackProps {
  phase: IntroPhase;
  onEnter: () => void;
  onReplay: () => void;
}

export function WebGLFallback({ phase, onEnter, onReplay }: WebGLFallbackProps) {
  return (
    <div className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#202832_0%,#090d13_78%)] px-6 text-center">
      {phase !== 'revealed' ? (
        <div className="max-w-lg space-y-6">
          <p className="text-[11px] font-medium tracking-[0.35em] text-[#8ba9c6] uppercase">
            Static Architectural Fallback
          </p>
          <h1
            className="text-3xl font-medium tracking-[0.2em] text-[#d9dce2] uppercase sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Sefirah Castle
          </h1>
          <p className="text-sm leading-relaxed text-[#b7c1cb]">
            Hardware-accelerated 3D rendering is unavailable in this browser context. You may still
            proceed into the Grand Hall destination.
          </p>
          <button
            type="button"
            onClick={onEnter}
            className="cursor-pointer border border-[#8ba9c6]/60 bg-[#090d13]/80 px-8 py-3.5 text-xs font-medium tracking-[0.26em] text-[#d9dce2] uppercase transition-colors hover:border-[#8ba9c6] hover:bg-[#202832]"
          >
            Click to Enter
          </button>
        </div>
      ) : (
        <div className="max-w-xl space-y-5 border border-[#65717d]/35 bg-[#0b0f14]/85 p-8 backdrop-blur-md">
          <p className="text-[11px] tracking-[0.3em] text-[#8ba9c6] uppercase">
            Destination Reached
          </p>
          <h2
            className="text-2xl font-medium tracking-[0.18em] text-[#d9dce2] uppercase sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            The Grand Hall
          </h2>
          <p className="text-sm leading-relaxed text-[#b7c1cb]">
            You have arrived inside the Grand Hall of Sefirah Castle. A 3D WebGL-capable browser
            will render the full vaulted rotunda, fluted pillars, and central dais.
          </p>
          <button
            type="button"
            onClick={onReplay}
            className="cursor-pointer border border-[#65717d]/60 px-5 py-2 text-[11px] tracking-[0.2em] text-[#b7c1cb] uppercase hover:border-[#8ba9c6] hover:text-[#d9dce2]"
          >
            Replay Entrance
          </button>
        </div>
      )}
    </div>
  );
}

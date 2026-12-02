'use client';

import { useCallback, useState } from 'react';
import { WorldCanvas } from '@/features/world';
import { useIntroSequence } from '../hooks/useIntroSequence';
import { EntryOverlay } from './EntryOverlay';
import { FogTransition } from './FogTransition';
import { QuoteOverlay } from './QuoteOverlay';
import { WebGLFallback } from './WebGLFallback';

export function IntroExperience() {
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [resetCounter, setResetCounter] = useState(0);

  const {
    phase,
    activeQuote,
    reducedMotion,
    timelineValuesRef,
    fogLayerRef,
    quoteLayerRef,
    entryOverlayRef,
    startEntrance,
    skipIntro,
    replayIntro,
  } = useIntroSequence();

  const handleWebGLUnavailable = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const handleResetView = useCallback(() => {
    setResetCounter((c) => c + 1);
  }, []);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#050a14]">
      {webglUnavailable ? (
        <WebGLFallback phase={phase} onEnter={startEntrance} onReplay={replayIntro} />
      ) : (
        <>
          <WorldCanvas
            phase={phase}
            timelineValuesRef={timelineValuesRef}
            reducedMotion={reducedMotion}
            resetCounter={resetCounter}
            onGateActivate={startEntrance}
            onWebGLUnavailable={handleWebGLUnavailable}
          />
          {/* Subtle atmospheric vignette keeping the center sharp */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-10"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 56%, rgba(5, 10, 20, 0.45) 100%)',
            }}
          />
          <EntryOverlay
            phase={phase}
            entryOverlayRef={entryOverlayRef}
            onEnter={startEntrance}
            onSkip={skipIntro}
            onResetView={handleResetView}
          />
        </>
      )}

      <FogTransition fogLayerRef={fogLayerRef} />
      <QuoteOverlay quoteLayerRef={quoteLayerRef} quote={activeQuote} />
    </main>
  );
}

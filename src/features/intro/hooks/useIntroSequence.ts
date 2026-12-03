'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { INTRO_CONFIG } from '@/config/intro.config';
import { chooseRandomQuote } from '@/content/quotes';
import type { IntroPhase, IntroTimelineValues } from '../types/intro.types';

const INITIAL_VALUES: IntroTimelineValues = {
  doorProgress: 0,
  cameraProgress: 0,
  fogOpacity: 0,
  quoteOpacity: 0,
  overlayWithdraw: 0,
};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useIntroSequence() {
  const [phase, setPhase] = useState<IntroPhase>('idle');
  const [interiorReady, setInteriorReady] = useState<boolean>(false);
  const [activeQuote, setActiveQuote] = useState<string>('');
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const timelineValuesRef = useRef<IntroTimelineValues>({ ...INITIAL_VALUES });
  const fogLayerRef = useRef<HTMLDivElement | null>(null);
  const quoteLayerRef = useRef<HTMLDivElement | null>(null);
  const entryOverlayRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lastQuoteRef = useRef<string | null>(null);
  const lockRef = useRef<boolean>(false);

  const syncDomFromValues = useCallback(() => {
    const v = timelineValuesRef.current;
    if (fogLayerRef.current) {
      fogLayerRef.current.style.opacity = String(v.fogOpacity);
      fogLayerRef.current.style.pointerEvents = v.fogOpacity > 0.02 ? 'auto' : 'none';
    }
    if (quoteLayerRef.current) {
      quoteLayerRef.current.style.opacity = String(v.quoteOpacity);
    }
    if (entryOverlayRef.current) {
      entryOverlayRef.current.style.opacity = String(1 - v.overlayWithdraw);
      entryOverlayRef.current.style.transform = `translateY(${v.overlayWithdraw * 10}px)`;
    }
  }, []);

  const cleanupTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cleanupTimeline();
  }, [cleanupTimeline]);

  const startEntrance = useCallback(() => {
    if (lockRef.current || phase !== 'idle') return;
    lockRef.current = true;

    const quote = chooseRandomQuote(lastQuoteRef.current);
    lastQuoteRef.current = quote;
    setActiveQuote(quote);
    setPhase('entering');

    cleanupTimeline();
    const vals = timelineValuesRef.current;

    if (reducedMotion) {
      setInteriorReady(true);
      const tl = gsap.timeline({
        onUpdate: syncDomFromValues,
        onComplete: () => {
          vals.doorProgress = 1;
          vals.cameraProgress = 1;
          vals.fogOpacity = 0;
          vals.quoteOpacity = 0;
          vals.overlayWithdraw = 1;
          syncDomFromValues();
          setPhase('revealed');
        },
      });
      tl.to(vals, {
        overlayWithdraw: 1,
        doorProgress: 1,
        cameraProgress: 1,
        duration: INTRO_CONFIG.timing.reducedMotionFadeSec,
        ease: 'power2.out',
      });
      timelineRef.current = tl;
      return;
    }

    const t = INTRO_CONFIG.timing;
    const tl = gsap.timeline({
      onUpdate: syncDomFromValues,
      onComplete: () => {
        vals.fogOpacity = 0;
        vals.quoteOpacity = 0;
        syncDomFromValues();
        setPhase('revealed');
      },
    });

    // 0.0 - 0.25s: Withdraw entry title & button
    tl.to(
      vals,
      {
        overlayWithdraw: 1,
        duration: t.ackEndSec,
        ease: 'power2.out',
      },
      0,
    );

    // 0.1 - 1.2s: Heavy gates swing open on hinge pivots
    tl.to(
      vals,
      {
        doorProgress: 1,
        duration: t.doorEndSec - t.doorStartSec,
        ease: 'power2.inOut',
      },
      t.doorStartSec,
    );

    // 0.3 - 4.2s: Camera advances through threshold into Grand Hall
    tl.to(
      vals,
      {
        cameraProgress: 1,
        duration: t.cameraEndSec - t.cameraStartSec,
        ease: 'power2.inOut',
      },
      t.cameraStartSec,
    );

    // 0.0 - 1.2s: Dense gray smoke fog accumulates to cover the entire screen
    tl.to(
      vals,
      {
        fogOpacity: 1,
        duration: t.fogPeakSec - t.fogInStartSec,
        ease: 'power2.inOut',
      },
      t.fogInStartSec,
    );

    // 1.2 - 1.55s: Random quote fades in over the gray smoke (displayed 1.2 - 3.0s)
    tl.to(
      vals,
      {
        quoteOpacity: 1,
        duration: t.quoteInEndSec - t.quoteInStartSec,
        ease: 'power1.out',
      },
      t.quoteInStartSec,
    );

    // 2.6s: Behind opaque gray smoke, swap in InteriorHomepage so it reveals seamlessly as smoke clears
    tl.call(() => setInteriorReady(true), undefined, 2.6);

    // 3.0 - 3.7s: Quote fades out smoothly along with the dissipating smoke
    tl.to(
      vals,
      {
        quoteOpacity: 0,
        duration: t.quoteOutEndSec - t.quoteHoldEndSec,
        ease: 'sine.out',
      },
      t.quoteHoldEndSec,
    );

    // 3.0 - 4.6s: Gray smoke slowly dissipates to reveal the Grand Hall
    tl.to(
      vals,
      {
        fogOpacity: 0,
        duration: t.fogOutEndSec - t.fogOutStartSec,
        ease: 'sine.inOut',
      },
      t.fogOutStartSec,
    );

    timelineRef.current = tl;
  }, [cleanupTimeline, phase, reducedMotion, syncDomFromValues]);

  const skipIntro = useCallback(() => {
    cleanupTimeline();
    const vals = timelineValuesRef.current;
    vals.overlayWithdraw = 1;
    vals.doorProgress = 1;
    vals.cameraProgress = 1;
    vals.fogOpacity = 0;
    vals.quoteOpacity = 0;
    syncDomFromValues();
    lockRef.current = true;
    setInteriorReady(true);
    setPhase('revealed');
  }, [cleanupTimeline, syncDomFromValues]);

  const replayIntro = useCallback(() => {
    cleanupTimeline();
    Object.assign(timelineValuesRef.current, INITIAL_VALUES);
    syncDomFromValues();
    lockRef.current = false;
    setInteriorReady(false);
    setPhase('idle');
  }, [cleanupTimeline, syncDomFromValues]);

  return {
    phase,
    interiorReady,
    activeQuote,
    reducedMotion,
    timelineValuesRef,
    fogLayerRef,
    quoteLayerRef,
    entryOverlayRef,
    startEntrance,
    skipIntro,
    replayIntro,
  };
}

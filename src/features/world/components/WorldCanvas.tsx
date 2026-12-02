'use client';

import React, { Component, Suspense, useEffect, useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import { INTRO_CONFIG } from '@/config/intro.config';
import type { IntroPhase, IntroTimelineValues } from '@/features/intro/types/intro.types';
import { CastleModel } from './CastleModel';
import { WorldCamera } from './WorldCamera';
import { WorldLighting } from './WorldLighting';
import { CelestialSky } from './CelestialSky';
import { CelestialMoon } from './CelestialMoon';
import { FloatingFoundation } from './FloatingFoundation';
import { DistantRuins } from './DistantRuins';
import { CelestialAtmosphere } from './CelestialAtmosphere';

interface WorldCanvasProps {
  phase: IntroPhase;
  timelineValuesRef: React.MutableRefObject<IntroTimelineValues>;
  reducedMotion: boolean;
  resetCounter: number;
  onGateActivate: () => void;
  onWebGLUnavailable: () => void;
}

class CanvasErrorBoundary extends Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};

function subscribeResize(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

export function WorldCanvas({
  phase,
  timelineValuesRef,
  reducedMotion,
  resetCounter,
  onGateActivate,
  onWebGLUnavailable,
}: WorldCanvasProps) {
  const isMobile = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false,
  );
  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    detectWebGLSupport,
    () => true,
  );

  useEffect(() => {
    if (!webglSupported) {
      onWebGLUnavailable();
    }
  }, [webglSupported, onWebGLUnavailable]);

  if (!webglSupported) {
    return null;
  }

  return (
    <CanvasErrorBoundary onError={onWebGLUnavailable}>
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <Canvas
          dpr={isMobile ? INTRO_CONFIG.quality.dprMobile : INTRO_CONFIG.quality.dprDesktop}
          camera={{
            position: [
              INTRO_CONFIG.camera.exteriorStart.x,
              INTRO_CONFIG.camera.exteriorStart.y,
              INTRO_CONFIG.camera.exteriorStart.z,
            ],
            fov: isMobile ? INTRO_CONFIG.camera.fovMobile : INTRO_CONFIG.camera.fovDesktop,
            near: 0.25,
            far: 260,
          }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMappingExposure: 1.08,
          }}
        >
          <WorldLighting phase={phase} timelineValuesRef={timelineValuesRef} />
          <WorldCamera
            phase={phase}
            timelineValuesRef={timelineValuesRef}
            reducedMotion={reducedMotion}
            resetCounter={resetCounter}
          />

          {/* Complete 360-degree Celestial Environment (kept separate from CastleModel) */}
          <CelestialSky reducedMotion={reducedMotion} />
          <CelestialMoon castleHeight={35.4} />
          <FloatingFoundation
            castleWidth={53.0}
            castleDepth={48.2}
            reducedMotion={reducedMotion}
          />
          <DistantRuins castleRadius={26.5} />
          <CelestialAtmosphere
            phase={phase}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />

          {/* Preserved Sefirah Castle GLB */}
          <Suspense fallback={null}>
            <CastleModel
              phase={phase}
              timelineValuesRef={timelineValuesRef}
              onGateActivate={onGateActivate}
            />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

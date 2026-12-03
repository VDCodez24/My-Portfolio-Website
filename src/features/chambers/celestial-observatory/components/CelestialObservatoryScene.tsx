'use client';

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OBSERVATORY_MILESTONES } from '@/config/celestialObservatory.config';
import { ObservatoryDome } from './ObservatoryDome';
import { CosmicSky } from './CosmicSky';
import { StarSeekerTelescope } from './StarSeekerTelescope';
import { ChronoConstellation } from './ChronoConstellation';

interface CelestialObservatorySceneProps {
  activeIndex: number;
  hoveredIndex: number | null;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onSelectMilestone: (index: number) => void;
  onHoverMilestone: (index: number | null) => void;
}

function canUseWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function ObservatoryCameraRig({
  activeIndexRef,
  hoveredIndexRef,
  scrollProgressRef,
  reducedMotion,
}: {
  activeIndexRef: React.MutableRefObject<number>;
  hoveredIndexRef: React.MutableRefObject<number | null>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const focusLightRef = useRef<THREE.PointLight>(null);
  const targetPosRef = useRef(new THREE.Vector3(0, 1.2, 8.8));
  const lookAtTargetRef = useRef(new THREE.Vector3(0, 0.5, -2.5));

  useFrame((state, delta) => {
    const focusIdx =
      hoveredIndexRef.current !== null ? hoveredIndexRef.current : activeIndexRef.current;
    const clampedIdx = Math.max(
      0,
      Math.min(OBSERVATORY_MILESTONES.length - 1, focusIdx)
    );
    const starPos = OBSERVATORY_MILESTONES[clampedIdx].position3D;
    const scrollShift = scrollProgressRef.current;

    // Gentle framing that keeps both telescope & active star visible
    targetPosRef.current.set(
      starPos[0] * 0.28,
      0.8 + scrollShift * 1.35 + starPos[1] * 0.18,
      8.8 - scrollShift * 1.1
    );
    lookAtTargetRef.current.set(
      starPos[0] * 0.42,
      starPos[1] * 0.55 + 0.15,
      starPos[2] * 0.65
    );

    const damp = reducedMotion ? 1 : Math.min(1, delta * 2.6);
    state.camera.position.lerp(targetPosRef.current, damp);
    state.camera.lookAt(lookAtTargetRef.current);

    if (focusLightRef.current) {
      focusLightRef.current.position.set(starPos[0], starPos[1] + 0.8, starPos[2] + 1.2);
      focusLightRef.current.intensity = hoveredIndexRef.current !== null ? 5.5 : 3.8;
    }
  });

  return (
    <pointLight
      ref={focusLightRef}
      color="#72D6F2"
      intensity={3.8}
      distance={14}
      decay={1.8}
    />
  );
}

export function CelestialObservatoryScene({
  activeIndex,
  hoveredIndex,
  scrollProgressRef,
  reducedMotion,
  onSelectMilestone,
  onHoverMilestone,
}: CelestialObservatorySceneProps) {
  const webglReady = useSyncExternalStore(
    () => () => {},
    () => canUseWebGL(),
    () => true
  );
  const [viewportTier, setViewportTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const activeIndexRef = useRef(activeIndex);
  const hoveredIndexRef = useRef(hoveredIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    hoveredIndexRef.current = hoveredIndex;
  }, [hoveredIndex]);

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 640) setViewportTier('mobile');
      else if (w < 1024) setViewportTier('tablet');
      else setViewportTier('desktop');
    };
    const rafId = window.requestAnimationFrame(updateTier);
    window.addEventListener('resize', updateTier);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateTier);
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080D1B]"
      >
        <div
          className="absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(114,214,242,0.14), rgba(37,44,96,0.22) 38%, rgba(8,13,27,0.98) 78%)',
          }}
        />
      </div>
    );
  }

  const simplified = viewportTier !== 'desktop';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0"
    >
      <Canvas
        dpr={simplified ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 1.2, 8.8], fov: simplified ? 54 : 46, near: 0.1, far: 90 }}
        gl={{ antialias: !simplified, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#080D1B']} />
        <fog attach="fog" args={['#080D1B', 26, 78]} />

        <ambientLight intensity={0.45} color="#8CAEF6" />
        <directionalLight position={[6, 11, 7]} intensity={1.15} color="#F2F6FF" />
        <pointLight position={[-5, 3, 4]} intensity={2.4} color="#9586E9" distance={18} />
        <pointLight position={[4, -1, 3]} intensity={1.8} color="#9D8966" distance={14} />

        <Suspense fallback={null}>
          <ObservatoryCameraRig
            activeIndexRef={activeIndexRef}
            hoveredIndexRef={hoveredIndexRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />
          <CosmicSky
            simplified={simplified}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
          <ObservatoryDome simplified={simplified} reducedMotion={reducedMotion} />
          <StarSeekerTelescope
            activeIndexRef={activeIndexRef}
            simplified={simplified}
            reducedMotion={reducedMotion}
          />
          <ChronoConstellation
            activeIndex={activeIndex}
            hoveredIndex={hoveredIndex}
            simplified={simplified}
            reducedMotion={reducedMotion}
            onSelectMilestone={onSelectMilestone}
            onHoverMilestone={onHoverMilestone}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

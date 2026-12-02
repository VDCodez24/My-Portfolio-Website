'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { INTRO_CONFIG } from '@/config/intro.config';
import type { IntroPhase, IntroTimelineValues } from '@/features/intro/types/intro.types';

interface WorldCameraProps {
  phase: IntroPhase;
  timelineValuesRef: React.MutableRefObject<IntroTimelineValues>;
  reducedMotion: boolean;
  resetCounter: number;
}

export function WorldCamera({ phase, timelineValuesRef, resetCounter }: WorldCameraProps) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3());
  const posVec = useRef(new THREE.Vector3());
  const enterStartPosRef = useRef(
    new THREE.Vector3(
      INTRO_CONFIG.camera.exteriorStart.x,
      INTRO_CONFIG.camera.exteriorStart.y,
      INTRO_CONFIG.camera.exteriorStart.z,
    ),
  );

  // Capture whatever 360-degree angle the user orbited to when Enter begins, or reset on demand
  useEffect(() => {
    if (phase === 'idle') {
      camera.position.set(
        INTRO_CONFIG.camera.exteriorStart.x,
        INTRO_CONFIG.camera.exteriorStart.y,
        INTRO_CONFIG.camera.exteriorStart.z,
      );
      camera.lookAt(
        INTRO_CONFIG.camera.exteriorTarget.x,
        INTRO_CONFIG.camera.exteriorTarget.y,
        INTRO_CONFIG.camera.exteriorTarget.z,
      );
    } else if (phase === 'entering') {
      enterStartPosRef.current.copy(camera.position);
    }
  }, [phase, camera, resetCounter]);

  const extTarget = useMemo(
    () =>
      new THREE.Vector3(
        INTRO_CONFIG.camera.exteriorTarget.x,
        INTRO_CONFIG.camera.exteriorTarget.y,
        INTRO_CONFIG.camera.exteriorTarget.z,
      ),
    [],
  );

  const hallTarget = useMemo(
    () =>
      new THREE.Vector3(
        INTRO_CONFIG.camera.grandHallTarget.x,
        INTRO_CONFIG.camera.grandHallTarget.y,
        INTRO_CONFIG.camera.grandHallTarget.z,
      ),
    [],
  );

  const approachPos = useMemo(
    () =>
      new THREE.Vector3(
        INTRO_CONFIG.camera.approachStairs.x,
        INTRO_CONFIG.camera.approachStairs.y,
        INTRO_CONFIG.camera.approachStairs.z,
      ),
    [],
  );

  const thresholdPos = useMemo(
    () =>
      new THREE.Vector3(
        INTRO_CONFIG.camera.thresholdPass.x,
        INTRO_CONFIG.camera.thresholdPass.y,
        INTRO_CONFIG.camera.thresholdPass.z,
      ),
    [],
  );

  const landingPos = useMemo(
    () =>
      new THREE.Vector3(
        INTRO_CONFIG.camera.grandHallLanding.x,
        INTRO_CONFIG.camera.grandHallLanding.y,
        INTRO_CONFIG.camera.grandHallLanding.z,
      ),
    [],
  );

  useFrame(() => {
    if (phase === 'entering') {
      const p = THREE.MathUtils.clamp(timelineValuesRef.current.cameraProgress, 0, 1);
      const curve = new THREE.CatmullRomCurve3(
        [enterStartPosRef.current, approachPos, thresholdPos, landingPos],
        false,
        'catmullrom',
        0.45,
      );
      curve.getPointAt(p, posVec.current);
      camera.position.copy(posVec.current);

      targetVec.current.lerpVectors(extTarget, hallTarget, Math.min(1, p * 1.25));
      camera.lookAt(targetVec.current);
    }
  });

  if (phase === 'idle') {
    return (
      <OrbitControls
        makeDefault
        target={[
          INTRO_CONFIG.camera.exteriorTarget.x,
          INTRO_CONFIG.camera.exteriorTarget.y,
          INTRO_CONFIG.camera.exteriorTarget.z,
        ]}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={20}
        maxDistance={115}
        minPolarAngle={0.05}
        maxPolarAngle={Math.PI - 0.05}
      />
    );
  }

  if (phase === 'revealed') {
    return (
      <OrbitControls
        makeDefault
        target={[
          INTRO_CONFIG.camera.grandHallTarget.x,
          INTRO_CONFIG.camera.grandHallTarget.y,
          INTRO_CONFIG.camera.grandHallTarget.z,
        ]}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minDistance={2.5}
        maxDistance={18.0}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.56}
      />
    );
  }

  return null;
}

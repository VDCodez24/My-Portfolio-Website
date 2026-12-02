'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { INTRO_CONFIG } from '@/config/intro.config';
import type { IntroPhase, IntroTimelineValues } from '@/features/intro/types/intro.types';

interface CastleModelProps {
  phase: IntroPhase;
  timelineValuesRef: React.MutableRefObject<IntroTimelineValues>;
  onGateActivate: () => void;
}

export function CastleModel({ phase, timelineValuesRef, onGateActivate }: CastleModelProps) {
  const gltf = useGLTF(INTRO_CONFIG.model.castleGlbPath);
  const [hovered, setHovered] = useState(false);

  const leftPivotRef = useRef<THREE.Object3D | null>(null);
  const rightPivotRef = useRef<THREE.Object3D | null>(null);
  const doorMeshesRef = useRef<THREE.Mesh[]>([]);

  const clonedScene = useMemo(() => {
    const root = gltf.scene.clone(true);
    return root;
  }, [gltf.scene]);

  useEffect(() => {
    leftPivotRef.current = clonedScene.getObjectByName('Door_Left_Pivot') ?? null;
    rightPivotRef.current = clonedScene.getObjectByName('Door_Right_Pivot') ?? null;

    const meshes: THREE.Mesh[] = [];
    const leftMesh = clonedScene.getObjectByName('Door_Left_Mesh');
    const rightMesh = clonedScene.getObjectByName('Door_Right_Mesh');

    [leftMesh, rightMesh].forEach((obj) => {
      if (obj && (obj as THREE.Mesh).isMesh) {
        meshes.push(obj as THREE.Mesh);
      }
    });
    doorMeshesRef.current = meshes;
  }, [clonedScene]);

  useEffect(() => {
    document.body.style.cursor = hovered && phase === 'idle' ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, phase]);

  useFrame(() => {
    const progress = timelineValuesRef.current.doorProgress;
    if (leftPivotRef.current) {
      leftPivotRef.current.rotation.y = INTRO_CONFIG.doors.leftOpenAngleRad * progress;
    }
    if (rightPivotRef.current) {
      rightPivotRef.current.rotation.y = INTRO_CONFIG.doors.rightOpenAngleRad * progress;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (phase !== 'idle') return;
    if (e.object.name.startsWith('Door_') || e.object.name === 'Gate_HitArea') {
      e.stopPropagation();
      setHovered(true);
    }
  };

  const handlePointerOut = () => {
    if (hovered) setHovered(false);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (phase !== 'idle') return;
    if (e.object.name.startsWith('Door_') || e.object.name === 'Gate_HitArea') {
      e.stopPropagation();
      setHovered(false);
      onGateActivate();
    }
  };

  return (
    <group>
      <primitive
        object={clonedScene}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />

      {/* Reliable invisible hit-box aligned with the 9.2x8.2 DU arched double gates */}
      {phase === 'idle' && (
        <mesh
          name="Gate_HitArea"
          position={[0, 20.6, 16.0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <boxGeometry args={[9.4, 8.4, 1.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

useGLTF.preload(INTRO_CONFIG.model.castleGlbPath);

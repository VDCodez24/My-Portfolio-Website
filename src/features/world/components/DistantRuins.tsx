'use client';

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface RuinTransform {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  ry: number;
  tiltX: number;
  tiltZ: number;
}

function applyRuinMatrices(mesh: THREE.InstancedMesh | null, list: readonly RuinTransform[]) {
  if (!mesh) return;
  const dummy = new THREE.Object3D();
  for (let idx = 0; idx < list.length; idx++) {
    const item = list[idx];
    dummy.position.set(item.x, item.y, item.z);
    dummy.rotation.set(item.tiltX, item.ry, item.tiltZ);
    dummy.scale.set(item.sx, item.sy, item.sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(idx, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

interface DistantRuinsProps {
  castleRadius?: number;
}

export function DistantRuins({ castleRadius = 26.5 }: DistantRuinsProps) {
  const pillarsRef = useRef<THREE.InstancedMesh | null>(null);
  const platformsRef = useRef<THREE.InstancedMesh | null>(null);
  const obelisksRef = useRef<THREE.InstancedMesh | null>(null);
  const goldBandsRef = useRef<THREE.InstancedMesh | null>(null);

  const { pillars, platforms, obelisks, goldBands } = useMemo(() => {
    const rng = seededRandom(424242);
    const pillarList: RuinTransform[] = [];
    const platformList: RuinTransform[] = [];
    const obeliskList: RuinTransform[] = [];
    const bandList: RuinTransform[] = [];

    // Layer B: Middle-distance 360° pillars, broken columns, and floating platforms
    const midCount = 22;
    for (let i = 0; i < midCount; i++) {
      const angle = (i / midCount) * Math.PI * 2 + (rng() - 0.5) * 0.18;
      const dist = castleRadius * (1.75 + rng() * 0.95); // ~46..72 DU
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;

      // Keep the front entrance & staircase corridor (+Z, |X| < 24) unobstructed
      if (z > 16 && Math.abs(x) < 25) continue;

      const baseY = -2 + (rng() - 0.5) * 18;
      const platW = 3.2 + rng() * 3.8;
      const platH = 1.2 + rng() * 1.4;
      platformList.push({
        x,
        y: baseY,
        z,
        sx: platW,
        sy: platH,
        sz: platW,
        ry: rng() * Math.PI,
        tiltX: (rng() - 0.5) * 0.08,
        tiltZ: (rng() - 0.5) * 0.08,
      });

      const pillarH = 6.0 + rng() * 10.5;
      const pillarR = 0.75 + rng() * 0.65;
      pillarList.push({
        x,
        y: baseY + platH * 0.5 + pillarH * 0.5,
        z,
        sx: pillarR,
        sy: pillarH,
        sz: pillarR,
        ry: rng() * Math.PI,
        tiltX: (rng() - 0.5) * 0.06,
        tiltZ: (rng() - 0.5) * 0.06,
      });

      if (i % 2 === 0) {
        bandList.push({
          x,
          y: baseY + platH * 0.5 + pillarH * 0.78,
          z,
          sx: pillarR * 1.15,
          sy: 0.25,
          sz: pillarR * 1.15,
          ry: 0,
          tiltX: 0,
          tiltZ: 0,
        });
      }
    }

    // Layer C: Distant floating obelisks & ancient island silhouettes
    const farCount = 16;
    for (let i = 0; i < farCount; i++) {
      const angle = (i / farCount) * Math.PI * 2 + 0.14 + (rng() - 0.5) * 0.15;
      const dist = castleRadius * (3.1 + rng() * 1.4); // ~82..120 DU
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      if (z > 28 && Math.abs(x) < 34) continue;

      const baseY = -10 + rng() * 32;
      const obH = 12 + rng() * 18;
      const obW = 1.8 + rng() * 2.0;

      obeliskList.push({
        x,
        y: baseY + obH * 0.5,
        z,
        sx: obW,
        sy: obH,
        sz: obW,
        ry: rng() * Math.PI,
        tiltX: (rng() - 0.5) * 0.05,
        tiltZ: (rng() - 0.5) * 0.05,
      });

      platformList.push({
        x,
        y: baseY - 1.5,
        z,
        sx: obW * 2.6,
        sy: 3.2,
        sz: obW * 2.6,
        ry: rng() * Math.PI,
        tiltX: 0,
        tiltZ: 0,
      });
    }

    return {
      pillars: pillarList,
      platforms: platformList,
      obelisks: obeliskList,
      goldBands: bandList,
    };
  }, [castleRadius]);

  useEffect(() => {
    applyRuinMatrices(pillarsRef.current, pillars);
    applyRuinMatrices(platformsRef.current, platforms);
    applyRuinMatrices(obelisksRef.current, obelisks);
    applyRuinMatrices(goldBandsRef.current, goldBands);
  }, [pillars, platforms, obelisks, goldBands]);

  return (
    <group name="Distant_360_Ruins" raycast={() => null}>
      {/* Weathered blue-grey architectural pillars */}
      <instancedMesh ref={pillarsRef} args={[undefined, undefined, pillars.length]}>
        <cylinderGeometry args={[0.85, 1.0, 1, 8]} />
        <meshStandardMaterial color="#2c3a4c" roughness={0.86} metalness={0.08} />
      </instancedMesh>

      {/* Floating stone platforms & island bases */}
      <instancedMesh ref={platformsRef} args={[undefined, undefined, platforms.length]}>
        <cylinderGeometry args={[1, 0.45, 1, 7]} />
        <meshStandardMaterial color="#1a222e" roughness={0.92} metalness={0.05} />
      </instancedMesh>

      {/* Distant towering obelisks */}
      <instancedMesh ref={obelisksRef} args={[undefined, undefined, obelisks.length]}>
        <coneGeometry args={[1, 1, 4]} />
        <meshStandardMaterial color="#232f40" roughness={0.88} metalness={0.07} />
      </instancedMesh>

      {/* Restrained antique-gold accent bands */}
      <instancedMesh ref={goldBandsRef} args={[undefined, undefined, goldBands.length]}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial color="#9c8052" roughness={0.45} metalness={0.7} />
      </instancedMesh>
    </group>
  );
}

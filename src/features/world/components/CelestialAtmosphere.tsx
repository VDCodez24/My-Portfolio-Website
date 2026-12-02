'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { IntroPhase } from '@/features/intro/types/intro.types';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uReducedMotion;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    float twinkle = uReducedMotion > 0.5 ? 0.85 : (0.62 + 0.38 * sin(uTime * 1.4 + aPhase));
    vAlpha = twinkle;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (280.0 / max(-mvPos.z, 1.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor, soft * vAlpha);
  }
`;

function createSoftCloudTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(175, 192, 214, 0.34)');
  grad.addColorStop(0.42, 'rgba(92, 114, 142, 0.18)');
  grad.addColorStop(0.75, 'rgba(38, 59, 85, 0.06)');
  grad.addColorStop(1.0, 'rgba(20, 36, 59, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface CelestialAtmosphereProps {
  phase: IntroPhase;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function CelestialAtmosphere({
  phase,
  isMobile,
  reducedMotion,
}: CelestialAtmosphereProps) {
  const starMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const dustPointsRef = useRef<THREE.Points | null>(null);
  const cloudGroupRef = useRef<THREE.Group | null>(null);

  const starCount = isMobile ? 380 : 850;
  const dustCount = isMobile ? 80 : 200;
  const cloudCount = isMobile ? 22 : 42;

  // 1. Distant Stars Geometry
  const starGeo = useMemo(() => {
    const rng = seededRandom(112233);
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);
    const colors = new Float32Array(starCount * 3);

    const silver = new THREE.Color('#C7D4E5');
    const ice = new THREE.Color('#8BA9C6');
    const warmGold = new THREE.Color('#D4BA8A');

    for (let i = 0; i < starCount; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = 155 + rng() * 25;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      sizes[i] = rng() > 0.9 ? 2.4 + rng() * 1.4 : 0.9 + rng() * 1.1;
      phases[i] = rng() * Math.PI * 2;

      const c = rng() > 0.88 ? warmGold : rng() > 0.45 ? silver : ice;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [starCount]);

  // 2. Floating Celestial Dust (Near & Mid Atmosphere)
  const { dustGeo, dustBasePositions } = useMemo(() => {
    const rng = seededRandom(778899);
    const positions = new Float32Array(dustCount * 3);
    const base = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);

    const silver = new THREE.Color('#C7D4E5');
    const gold = new THREE.Color('#C2A36A');

    for (let i = 0; i < dustCount; i++) {
      const ang = rng() * Math.PI * 2;
      const r = 18 + rng() * 44;
      const x = Math.cos(ang) * r;
      const y = 3 + rng() * 36;
      const z = Math.sin(ang) * r;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const c = rng() > 0.32 ? silver : gold;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { dustGeo: geo, dustBasePositions: base };
  }, [dustCount]);

  // 3. Layered Soft Cloud Ring around & below Floating Foundation
  const cloudTex = useMemo(() => createSoftCloudTexture(), []);
  const clouds = useMemo(() => {
    const rng = seededRandom(554433);
    const list: { x: number; y: number; z: number; scale: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < cloudCount; i++) {
      const ang = (i / cloudCount) * Math.PI * 2 + (rng() - 0.5) * 0.2;
      const r = 29 + rng() * 34;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      const y = 1.5 + rng() * 9.5;
      // Keep the front staircase view clear
      if (z > 16 && Math.abs(x) < 20 && y > 5.5) continue;

      list.push({
        x,
        y,
        z,
        scale: 18 + rng() * 20,
        speed: (rng() - 0.5) * 0.04,
        opacity: 0.28 + rng() * 0.28,
      });
    }
    return list;
  }, [cloudCount]);

  useEffect(() => {
    return () => {
      starGeo.dispose();
      dustGeo.dispose();
      cloudTex?.dispose();
    };
  }, [starGeo, dustGeo, cloudTex]);

  const starUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (starMatRef.current) {
      starMatRef.current.uniforms.uTime.value = t;
      starMatRef.current.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
    }

    if (dustPointsRef.current && !reducedMotion) {
      const posAttr = dustPointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const isEntering = phase === 'entering';

      for (let i = 0; i < dustCount; i++) {
        const idx = i * 3;
        if (isEntering) {
          // Restrained inward drift toward the castle entrance (0, 20.5, 16)
          arr[idx] = THREE.MathUtils.lerp(arr[idx], 0, delta * 0.35);
          arr[idx + 1] = THREE.MathUtils.lerp(arr[idx + 1], 20.5, delta * 0.35);
          arr[idx + 2] = THREE.MathUtils.lerp(arr[idx + 2], 16.0, delta * 0.35);
        } else {
          arr[idx] = dustBasePositions[idx] + Math.sin(t * 0.18 + i) * 1.1;
          arr[idx + 1] = dustBasePositions[idx + 1] + Math.cos(t * 0.22 + i * 0.7) * 0.9;
          arr[idx + 2] = dustBasePositions[idx + 2] + Math.sin(t * 0.15 + i * 1.3) * 1.1;
        }
      }
      posAttr.needsUpdate = true;
    }

    if (cloudGroupRef.current && !reducedMotion) {
      cloudGroupRef.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <group name="Celestial_Atmosphere" raycast={() => null}>
      {/* Distant Twinkling Stars */}
      <points geometry={starGeo} frustumCulled={false}>
        <shaderMaterial
          ref={starMatRef}
          vertexShader={STAR_VERT}
          fragmentShader={STAR_FRAG}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Floating Silver & Muted-Gold Celestial Dust */}
      <points ref={dustPointsRef} geometry={dustGeo}>
        <pointsMaterial
          size={0.32}
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Layered Soft Atmospheric Clouds around & beneath the Floating Foundation */}
      {cloudTex && (
        <group ref={cloudGroupRef}>
          {clouds.map((c, idx) => (
            <sprite key={idx} position={[c.x, c.y, c.z]} scale={[c.scale, c.scale * 0.55, 1]}>
              <spriteMaterial
                map={cloudTex}
                transparent
                opacity={c.opacity}
                depthWrite={false}
              />
            </sprite>
          ))}
        </group>
      )}
    </group>
  );
}

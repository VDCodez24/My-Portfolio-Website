'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const MOON_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vLocalPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vLocalPos = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MOON_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    // Subtle lunar maria & crater texture
    float n1 = noise3(vLocalPos * 4.5);
    float n2 = noise3(vLocalPos * 11.0);
    float maria = smoothstep(0.35, 0.72, n1 * 0.7 + n2 * 0.3);

    vec3 brightSilver = vec3(0.780, 0.831, 0.898); // #C7D4E5
    vec3 mareGrey     = vec3(0.490, 0.560, 0.655);
    vec3 baseCol = mix(mareGrey, brightSilver, maria);

    // Soft atmospheric limb darkening + directional moonlight shading
    vec3 lightDir = normalize(vec3(-0.35, 0.45, 0.82));
    float diff = max(dot(normalize(vNormal), lightDir), 0.0) * 0.45 + 0.55;
    float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.5);

    vec3 col = baseCol * diff + vec3(0.55, 0.66, 0.80) * rim * 0.22;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float intensity = pow(max(0.0, 0.65 - dot(vNormal, vViewDir)), 2.4);
    gl_FragColor = vec4(vec3(0.58, 0.69, 0.83), intensity * 0.35);
  }
`;

interface CelestialMoonProps {
  /** Castle height in world units (35.4 DU) used to derive proportional moon placement */
  castleHeight?: number;
}

export function CelestialMoon({ castleHeight = 35.4 }: CelestialMoonProps) {
  const moonPos = useMemo<[number, number, number]>(
    () => [7.5, castleHeight * 1.18, -108],
    [castleHeight],
  );
  const moonRadius = castleHeight * 0.38; // ~13.45 DU

  return (
    <group name="Celestial_Moon_Group" position={moonPos}>
      {/* Textured Pale Silver Moon */}
      <mesh name="Celestial_Moon">
        <sphereGeometry args={[moonRadius, 48, 36]} />
        <shaderMaterial
          vertexShader={MOON_VERTEX_SHADER}
          fragmentShader={MOON_FRAGMENT_SHADER}
        />
      </mesh>

      {/* Soft Atmospheric Halo */}
      <mesh name="Celestial_Moon_Halo" scale={[1.38, 1.38, 1.38]}>
        <sphereGeometry args={[moonRadius, 32, 24]} />
        <shaderMaterial
          vertexShader={HALO_VERTEX_SHADER}
          fragmentShader={HALO_FRAGMENT_SHADER}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReducedMotion;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = dir.y; // -1 nadir .. +1 zenith

    vec3 deepMidnight = vec3(0.020, 0.039, 0.078);   // #050A14
    vec3 darkNavy     = vec3(0.043, 0.082, 0.153);   // #0B1527
    vec3 atmosBlue    = vec3(0.078, 0.141, 0.231);   // #14243B
    vec3 blueGrey     = vec3(0.149, 0.231, 0.333);   // #263B55
    vec3 violetHint   = vec3(0.255, 0.251, 0.365);   // #41405D

    // Vertical atmospheric gradient: brightest near horizon, darkest at zenith/nadir
    float horizonBand = exp(-abs(h - 0.05) * 4.2);
    vec3 col = mix(deepMidnight, darkNavy, smoothstep(-0.55, 0.15, h));
    col = mix(col, atmosBlue, horizonBand * 0.85);

    // Subtle directional glow toward the moon behind the castle (-Z, +Y)
    vec3 moonDir = normalize(vec3(0.08, 0.36, -0.93));
    float moonScatter = pow(max(dot(dir, moonDir), 0.0), 4.0);
    col = mix(col, blueGrey, moonScatter * 0.48);

    // Subtle celestial aurora in upper distant sky (restrained blue-grey, silver & muted violet)
    float t = uReducedMotion > 0.5 ? 0.0 : uTime * 0.035;
    float auroraBand = smoothstep(0.02, 0.24, h) * (1.0 - smoothstep(0.32, 0.72, h));
    vec2 uv = vec2(atan(dir.x, dir.z) * 1.8 + t, h * 4.5 - t * 0.5);
    float curtain = fbm(uv * 2.1);
    float curtain2 = fbm(uv * 3.4 + vec2(3.1, 1.7));
    float auroraMask = auroraBand * smoothstep(0.46, 0.78, curtain * 0.65 + curtain2 * 0.35);

    vec3 auroraCol = mix(blueGrey, violetHint, curtain2 * 0.65);
    col += auroraCol * auroraMask * 0.26;

    // Darken deep nadir smoothly
    col = mix(col, deepMidnight, smoothstep(-0.15, -0.85, h) * 0.85);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface CelestialSkyProps {
  reducedMotion: boolean;
}

export function CelestialSky({ reducedMotion }: CelestialSkyProps) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      matRef.current.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
    }
  });

  return (
    <mesh name="Celestial_Sky_Dome" scale={[195, 195, 195]} frustumCulled={false}>
      <sphereGeometry args={[1, 48, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SKY_VERTEX_SHADER}
        fragmentShader={SKY_FRAGMENT_SHADER}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}

'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OBSERVATORY_MILESTONES } from '@/config/celestialObservatory.config';

interface StarSeekerTelescopeProps {
  activeIndexRef: React.MutableRefObject<number>;
  simplified: boolean;
  reducedMotion: boolean;
}

const TELESCOPE_ORIGIN = new THREE.Vector3(0, -1.65, 2.2);

export function StarSeekerTelescope({
  activeIndexRef,
  simplified,
  reducedMotion,
}: StarSeekerTelescopeProps) {
  const azimuthRef = useRef<THREE.Group>(null);
  const altitudeRef = useRef<THREE.Group>(null);
  const lensGlowRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    if (!azimuthRef.current || !altitudeRef.current) return;

    const idx = Math.max(
      0,
      Math.min(OBSERVATORY_MILESTONES.length - 1, activeIndexRef.current)
    );
    const targetCoords = OBSERVATORY_MILESTONES[idx].position3D;

    const dx = targetCoords[0] - TELESCOPE_ORIGIN.x;
    const dy = targetCoords[1] - TELESCOPE_ORIGIN.y;
    const dz = targetCoords[2] - TELESCOPE_ORIGIN.z;

    const horizontalDist = Math.max(0.01, Math.hypot(dx, dz));
    // Subtle idle micro-sweep only when reducedMotion is false
    const idleSweep = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.45) * 0.025;
    const targetYaw = Math.atan2(-dx, -dz) + idleSweep;
    const targetPitch = Math.atan2(dy, horizontalDist);

    const dampFactor = reducedMotion ? 1 : Math.min(1, delta * 3.8);
    azimuthRef.current.rotation.y = THREE.MathUtils.lerp(
      azimuthRef.current.rotation.y,
      targetYaw,
      dampFactor
    );
    altitudeRef.current.rotation.x = THREE.MathUtils.lerp(
      altitudeRef.current.rotation.x,
      THREE.MathUtils.clamp(targetPitch, -0.35, 1.05),
      dampFactor
    );

    if (lensGlowRef.current) {
      const pulse = reducedMotion
        ? 0.85
        : 0.75 + Math.sin(state.clock.elapsedTime * 2.1) * 0.2;
      lensGlowRef.current.emissiveIntensity = pulse;
    }
  });

  return (
    <group position={[TELESCOPE_ORIGIN.x, -3.3, TELESCOPE_ORIGIN.z]}>
      {/* Architectural stone & metal base plinth */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.65, 1.95, 0.5, simplified ? 16 : 32]} />
        <meshStandardMaterial color="#101A35" roughness={0.55} metalness={0.62} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.045, 8, simplified ? 20 : 40]} />
        <meshStandardMaterial color="#9D8966" roughness={0.32} metalness={0.85} />
      </mesh>

      {/* Rotating observation platform & azimuth fork */}
      <group ref={azimuthRef} position={[0, 0.55, 0]}>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[1.25, 1.35, 0.24, simplified ? 16 : 32]} />
          <meshStandardMaterial color="#172447" roughness={0.44} metalness={0.74} />
        </mesh>

        {/* Central pier */}
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.38, 0.55, 0.95, simplified ? 12 : 24]} />
          <meshStandardMaterial color="#0f1830" roughness={0.5} metalness={0.68} />
        </mesh>

        {/* Twin fork arms */}
        <mesh position={[-0.56, 1.15, 0]} rotation={[0, 0, -0.14]}>
          <boxGeometry args={[0.16, 1.05, 0.34]} />
          <meshStandardMaterial color="#21315c" roughness={0.4} metalness={0.78} />
        </mesh>
        <mesh position={[0.56, 1.15, 0]} rotation={[0, 0, 0.14]}>
          <boxGeometry args={[0.16, 1.05, 0.34]} />
          <meshStandardMaterial color="#21315c" roughness={0.4} metalness={0.78} />
        </mesh>

        {/* Altitude pivot joints */}
        <mesh position={[-0.64, 1.58, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#9D8966" roughness={0.35} metalness={0.85} />
        </mesh>
        <mesh position={[0.64, 1.58, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.14, 16]} />
          <meshStandardMaterial color="#9D8966" roughness={0.35} metalness={0.85} />
        </mesh>

        {/* Optical tube assembly (aims along -Z when pitch=0) */}
        <group ref={altitudeRef} position={[0, 1.58, 0]}>
          {/* Rear counterweight housing */}
          <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.36, 0.32, 0.75, simplified ? 12 : 24]} />
            <meshStandardMaterial color="#101A35" roughness={0.48} metalness={0.72} />
          </mesh>

          {/* Main precision-machined optical barrel */}
          <mesh position={[0, 0, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.38, 1.95, simplified ? 16 : 32]} />
            <meshStandardMaterial color="#1d2c54" roughness={0.34} metalness={0.82} />
          </mesh>

          {/* Forward dew shield */}
          <mesh position={[0, 0, -1.58]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.47, 0.43, 0.52, simplified ? 16 : 32]} />
            <meshStandardMaterial color="#283c6e" roughness={0.3} metalness={0.84} />
          </mesh>

          {/* Brushed silver & antique brass calibration collars */}
          <mesh position={[0, 0, 0.12]}>
            <torusGeometry args={[0.41, 0.032, 8, 28]} />
            <meshStandardMaterial color="#AAB8CA" roughness={0.28} metalness={0.88} />
          </mesh>
          <mesh position={[0, 0, -0.95]}>
            <torusGeometry args={[0.42, 0.03, 8, 28]} />
            <meshStandardMaterial color="#9D8966" roughness={0.32} metalness={0.86} />
          </mesh>
          <mesh position={[0, 0, -1.82]}>
            <torusGeometry args={[0.47, 0.028, 8, 28]} />
            <meshStandardMaterial color="#9D8966" roughness={0.32} metalness={0.86} />
          </mesh>

          {/* Smoked glass objective lens + controlled cyan optical illumination */}
          <mesh position={[0, 0, -1.81]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.06, simplified ? 16 : 28]} />
            <meshPhysicalMaterial
              color="#72D6F2"
              transparent
              opacity={0.48}
              roughness={0.1}
              metalness={0.15}
            />
          </mesh>
          <mesh position={[0, 0, -1.72]}>
            <ringGeometry args={[0.16, 0.36, 24]} />
            <meshStandardMaterial
              ref={lensGlowRef}
              color="#72D6F2"
              emissive="#72D6F2"
              emissiveIntensity={0.85}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Secondary finder scope mounted above */}
          {!simplified && (
            <group position={[0.26, 0.48, -0.3]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.08, 0.07, 0.95, 14]} />
                <meshStandardMaterial color="#AAB8CA" roughness={0.32} metalness={0.85} />
              </mesh>
              <mesh position={[0, -0.14, 0.15]}>
                <boxGeometry args={[0.06, 0.22, 0.08]} />
                <meshStandardMaterial color="#9D8966" roughness={0.35} metalness={0.82} />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
}

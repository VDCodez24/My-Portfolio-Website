export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export const INTRO_CONFIG = {
  model: {
    castleGlbPath: '/models/castle/sefirah-castle-exterior.glb',
  },
  timing: {
    totalDurationSec: 5.0,
    ackEndSec: 0.3,
    doorStartSec: 0.2,
    doorEndSec: 1.5,
    cameraStartSec: 0.5,
    cameraEndSec: 4.5,
    fogInStartSec: 1.5,
    fogPeakSec: 2.4,
    quoteInStartSec: 2.0,
    quoteInEndSec: 2.5,
    quoteHoldEndSec: 3.9,
    quoteOutEndSec: 4.4,
    fogOutStartSec: 4.0,
    fogOutEndSec: 5.0,
    reducedMotionFadeSec: 0.45,
  },
  doors: {
    // Front faces +Z in Three.js, interior is -Z:
    // Left leaf at X=-4.6 swings inward (+Y rotation), Right leaf at X=+4.6 swings inward (-Y rotation)
    leftOpenAngleRad: 1.8326,  // +105 deg
    rightOpenAngleRad: -1.8326, // -105 deg
  },
  camera: {
    exteriorStart: { x: 0, y: 21.0, z: 56.0 } as Vec3Tuple,
    exteriorTarget: { x: 0, y: 17.5, z: 0.0 } as Vec3Tuple,
    approachStairs: { x: 0, y: 20.5, z: 30.0 } as Vec3Tuple,
    thresholdPass: { x: 0, y: 20.5, z: 16.0 } as Vec3Tuple,
    grandHallLanding: { x: 0, y: 20.0, z: 5.0 } as Vec3Tuple,
    grandHallTarget: { x: 0, y: 19.5, z: -10.0 } as Vec3Tuple,
    fovDesktop: 44,
    fovMobile: 58,
  },
  quality: {
    dprDesktop: [1, 2] as [number, number],
    dprMobile: [1, 1.5] as [number, number],
    particleCountDesktop: 100,
    particleCountMobile: 40,
  },
} as const;

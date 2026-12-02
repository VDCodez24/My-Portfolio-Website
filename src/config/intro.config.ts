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
    totalDurationSec: 4.6,
    ackEndSec: 0.25,
    doorStartSec: 0.1,
    doorEndSec: 1.2,
    cameraStartSec: 0.3,
    cameraEndSec: 4.2,
    fogInStartSec: 0.0,
    fogPeakSec: 1.2,
    quoteInStartSec: 1.2,
    quoteInEndSec: 1.55,
    quoteHoldEndSec: 3.0,
    quoteOutEndSec: 3.7,
    fogOutStartSec: 3.0,
    fogOutEndSec: 4.6,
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

export type IntroPhase = 'idle' | 'entering' | 'revealed';

export interface IntroTimelineValues {
  /** 0 = closed, 1 = fully swung open */
  doorProgress: number;
  /** 0 = exterior start, 1 = Grand Hall resting pose */
  cameraProgress: number;
  /** 0 = clear, 1 = full grey mist coverage */
  fogOpacity: number;
  /** 0 = hidden, 1 = fully visible */
  quoteOpacity: number;
  /** 0 = exterior UI visible, 1 = exterior UI withdrawn */
  overlayWithdraw: number;
}

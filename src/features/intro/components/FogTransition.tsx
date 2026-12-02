'use client';

interface FogTransitionProps {
  fogLayerRef: React.RefObject<HTMLDivElement | null>;
}

export function FogTransition({ fogLayerRef }: FogTransitionProps) {
  return (
    <div
      ref={fogLayerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(142, 152, 164, 0.92) 0%, rgba(74, 84, 96, 0.96) 48%, rgba(18, 24, 32, 0.99) 100%)',
      }}
    >
      <div
        className="fog-layer absolute -inset-12 opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at 30% 40%, rgba(183, 193, 203, 0.35), transparent 60%), radial-gradient(ellipse at 72% 62%, rgba(139, 169, 198, 0.28), transparent 58%)',
        }}
      />
    </div>
  );
}

'use client';

interface FogTransitionProps {
  fogLayerRef: React.RefObject<HTMLDivElement | null>;
}

export function FogTransition({ fogLayerRef }: FogTransitionProps) {
  return (
    <div
      ref={fogLayerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden opacity-0"
      style={{
        backgroundColor: '#5c6470',
        backgroundImage:
          'radial-gradient(circle at 50% 50%, rgba(124, 133, 146, 0.96) 0%, rgba(78, 86, 98, 0.99) 55%, rgba(42, 49, 59, 1) 100%)',
      }}
    >
      {/* Billowing smoke layer 1 */}
      <div
        className="fog-layer absolute -inset-24 opacity-85 blur-2xl"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 45% at 24% 38%, rgba(188, 196, 206, 0.55), transparent 70%), radial-gradient(ellipse 60% 50% at 76% 64%, rgba(162, 171, 184, 0.50), transparent 72%)',
        }}
      />

      {/* Billowing smoke layer 2 (counter-drifting) */}
      <div
        className="fog-layer-reverse absolute -inset-24 opacity-80 blur-3xl"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 50% 42% at 68% 28%, rgba(205, 212, 222, 0.48), transparent 68%), radial-gradient(ellipse 58% 48% at 32% 72%, rgba(145, 154, 168, 0.52), transparent 70%)',
        }}
      />

      {/* Dense core smoke veil */}
      <div
        className="fog-layer absolute -inset-16 opacity-70 blur-xl"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(168, 177, 189, 0.45) 0%, rgba(84, 92, 104, 0.35) 60%, transparent 100%)',
        }}
      />
    </div>
  );
}

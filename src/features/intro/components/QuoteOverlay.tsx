'use client';

interface QuoteOverlayProps {
  quoteLayerRef: React.RefObject<HTMLDivElement | null>;
  quote: string;
}

export function QuoteOverlay({ quoteLayerRef, quote }: QuoteOverlayProps) {
  return (
    <div
      ref={quoteLayerRef}
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-35 flex items-center justify-center px-6 opacity-0"
    >
      {quote && (
        <blockquote className="max-w-2xl text-center">
          <p
            className="text-xl leading-relaxed font-normal tracking-[0.06em] text-[#eef2f6] drop-shadow-[0_2px_16px_rgba(9,13,19,0.85)] sm:text-2xl md:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            &ldquo;{quote}&rdquo;
          </p>
        </blockquote>
      )}
    </div>
  );
}

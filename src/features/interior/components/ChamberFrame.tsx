'use client';

interface ChamberFrameProps {
  id: string;
  chamberNumber: string;
  label: string;
  title: string;
  purpose: string;
  accentHex: string;
  futureChamberNote?: string;
  children: React.ReactNode;
}

export function ChamberFrame({
  id,
  chamberNumber,
  label,
  title,
  purpose,
  accentHex,
  futureChamberNote,
  children,
}: ChamberFrameProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Glowing Chamber Threshold Divider */}
      <div className="mb-12 flex items-center gap-4" aria-hidden="true">
        <div
          className="h-[1px] flex-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentHex}66, transparent)`,
          }}
        />
        <span
          className="h-2.5 w-2.5 rotate-45 border"
          style={{
            borderColor: accentHex,
            boxShadow: `0 0 12px ${accentHex}aa`,
          }}
        />
        <div
          className="h-[1px] flex-1"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentHex}66, transparent)`,
          }}
        />
      </div>

      {/* Outer Architectural Chamber Portal Shell with Glowing Aura */}
      <div
        className="group/chamber relative overflow-hidden border bg-[#0f1319]/72 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 sm:p-10"
        style={{
          borderColor: `${accentHex}55`,
          boxShadow: `0 0 70px -14px ${accentHex}44, inset 0 0 48px -22px ${accentHex}30`,
        }}
      >
        {/* Corner Architectural Filigree Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2"
          style={{ borderColor: accentHex }}
        />

        {/* Ambient Chamber Top Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-56 w-3/4 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{ background: accentHex }}
        />

        {/* Chamber Header */}
        <div className="relative mb-10 flex flex-col justify-between gap-4 border-b border-[rgba(225,215,195,0.1)] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{
                  backgroundColor: accentHex,
                  boxShadow: `0 0 10px ${accentHex}`,
                }}
              />
              <p
                className="font-mono text-[11px] tracking-[0.28em] uppercase"
                style={{ color: accentHex }}
              >
                Chamber {chamberNumber} &bull; {label}
              </p>
            </div>
            <h2
              id={`${id}-heading`}
              className="mt-2 text-3xl font-medium tracking-[0.06em] text-[#f2efe8] uppercase sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#aaa69c] sm:text-base">
              {purpose}
            </p>
          </div>

          {futureChamberNote && (
            <span
              className="self-start border px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase md:self-end"
              style={{
                borderColor: `${accentHex}45`,
                color: accentHex,
                backgroundColor: `${accentHex}12`,
              }}
            >
              {futureChamberNote}
            </span>
          )}
        </div>

        <div className="relative">{children}</div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CHAMBERS, getChamberBySlug } from '@/config/chambers.config';

export function generateStaticParams() {
  return CHAMBERS.filter((c) => !c.implemented).map((c) => ({
    slug: c.slug,
  }));
}

export default async function ChamberPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chamber = getChamberBySlug(slug);
  if (!chamber) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0d0f12] px-6 py-16 text-center text-[#f2efe8]">
      <div
        className="w-full max-w-xl border bg-[#14181d]/90 p-8 backdrop-blur-md sm:p-10"
        style={{
          borderColor: `${chamber.accentHex}45`,
          boxShadow: `0 0 50px -15px ${chamber.accentHex}30`,
        }}
      >
        <p
          className="font-mono text-[11px] tracking-[0.26em] uppercase"
          style={{ color: chamber.accentHex }}
        >
          Chamber {chamber.number} &bull; Scheduled for Step {chamber.stepNumber}
        </p>
        <h1
          className="mt-3 text-3xl font-medium tracking-[0.06em] uppercase sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {chamber.name}
        </h1>
        <p className="mt-2 text-sm tracking-[0.14em] text-[#788995] uppercase">
          {chamber.subtitle}
        </p>
        <p className="mt-5 text-sm leading-relaxed text-[#aaa69c]">
          This dedicated chamber interior is reserved for Step {chamber.stepNumber} of The Grand
          Archive roadmap. All routes are connected and ready for its upcoming build.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/atrium"
            className="border border-[#b89a68]/60 bg-[#b89a68]/15 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase transition-colors hover:bg-[#b89a68]/28"
          >
            Return to Grand Atrium
          </Link>
          <Link
            href="/chambers/hall-of-identity"
            className="border border-[rgba(225,215,195,0.2)] px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#aaa69c] uppercase transition-colors hover:border-[#b89a68] hover:text-[#f2efe8]"
          >
            Visit Hall of Identity
          </Link>
        </div>
      </div>
    </main>
  );
}

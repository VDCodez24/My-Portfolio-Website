'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AboutArchitectSection } from './AboutArchitectSection';
import { AtriumFooter } from './AtriumFooter';
import { AtriumHero } from './AtriumHero';
import { CelestialArchiveMap } from './CelestialArchiveMap';
import { CelestialObservatoryPreviewSection } from './CelestialObservatoryPreviewSection';
import { ChamberDirectory } from './ChamberDirectory';
import { CurrentExplorationsSection } from './CurrentExplorationsSection';
import { FeaturedCreationsSection } from './FeaturedCreationsSection';
import { GrandAtriumScene } from './GrandAtriumScene';
import { InteriorNavigation } from './InteriorNavigation';
import { MilestonesSection } from './MilestonesSection';
import { ScrollProgress } from './ScrollProgress';

const SECTION_IDS = [
  'welcome',
  'archive-map',
  'about',
  'creations',
  'explorations',
  'recognition',
  'chambers',
  'contact',
] as const;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

export function InteriorHomepage() {
  const [activeSection, setActiveSection] = useState<string>('welcome');
  const scrollProgressRef = useRef<number>(0);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );

  // Centralized scroll controller (zero React re-renders per frame)
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track active section for global navigation
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0d0f12] text-[#f2efe8]">
      {/* Persistent Grand Atrium 3D Architecture & Celestial Orrery */}
      <GrandAtriumScene
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Restrained Atmospheric Vignette keeping typography crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 60% 30%, rgba(120, 137, 149, 0.05) 0%, rgba(13, 15, 18, 0.35) 62%, rgba(13, 15, 18, 0.78) 100%)',
        }}
      />

      <ScrollProgress />
      <InteriorNavigation activeSection={activeSection} />

      {/* Exact Seven Grand Atrium Sections in Authoritative Order */}
      <main className="relative z-10">
        <AtriumHero />
        <CelestialArchiveMap reducedMotion={reducedMotion} />
        <CelestialObservatoryPreviewSection />
        <AboutArchitectSection />
        <FeaturedCreationsSection />
        <CurrentExplorationsSection />
        <MilestonesSection />
        <ChamberDirectory />
      </main>

      <div className="relative z-10">
        <AtriumFooter />
      </div>
    </div>
  );
}

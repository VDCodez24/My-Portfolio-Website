'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { CHAMBERS } from '@/config/chambers.config';
import {
  GROWING_KNOWLEDGE_AREAS,
  KNOWLEDGE_BRANCHES,
  KNOWLEDGE_SANCTUM_CONFIG,
  KNOWLEDGE_SKILLS,
  type SkillCategoryId,
} from '@/config/knowledgeSanctum.config';
import { TechIcon } from '@/components/icons/TechIcons';
import { KnowledgeSanctumScene } from './KnowledgeSanctumScene';

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

export function KnowledgeSanctumView() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId | 'all'>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [chamberMenuOpen, setChamberMenuOpen] = useState(false);

  const chamberMenuRef = useRef<HTMLDivElement | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (chamberMenuOpen) setChamberMenuOpen(false);
        else if (selectedSkillId) setSelectedSkillId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chamberMenuOpen, selectedSkillId]);

  useEffect(() => {
    if (!chamberMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (chamberMenuRef.current && !chamberMenuRef.current.contains(e.target as Node)) {
        setChamberMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [chamberMenuOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const highlightedSkillIds = useMemo(() => {
    if (!normalizedQuery) return new Set<string>();
    return new Set(
      KNOWLEDGE_SKILLS.filter(
        (s) =>
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.shortName.toLowerCase().includes(normalizedQuery) ||
          s.whereUsed.toLowerCase().includes(normalizedQuery)
      ).map((s) => s.id)
    );
  }, [normalizedQuery]);

  const filteredSkills = useMemo(() => {
    return KNOWLEDGE_SKILLS.filter((s) => {
      if (activeCategory !== 'all' && s.branchId !== activeCategory) return false;
      if (normalizedQuery && !highlightedSkillIds.has(s.id)) return false;
      return true;
    });
  }, [activeCategory, highlightedSkillIds, normalizedQuery]);

  const selectedSkill = selectedSkillId
    ? KNOWLEDGE_SKILLS.find((s) => s.id === selectedSkillId) ?? null
    : null;
  const selectedBranch = selectedSkill
    ? KNOWLEDGE_BRANCHES.find((b) => b.id === selectedSkill.branchId) ?? null
    : null;

  const handleSelectSkill = useCallback((skillId: string) => {
    setSelectedSkillId((prev) => (prev === skillId ? null : skillId));
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#0e211b] text-[#F2EFE8]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(57, 214, 160, 0.12), transparent 70%)',
      }}
    >
      {/* Global Chamber Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#5be0a9]/25 bg-[#0e211b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/atrium"
              className="border border-[#A99168]/50 bg-[#A99168]/12 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#F2EFE8] uppercase transition-colors hover:border-[#39D6A0] hover:bg-[#39D6A0]/15"
            >
              &larr; Grand Atrium
            </Link>
            <Link
              href="/chambers/celestial-observatory"
              className="hidden border border-[#70DCCF]/35 bg-[#0D1C18]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#B4C8C1] uppercase transition-colors hover:border-[#70DCCF] hover:text-[#F2EFE8] sm:inline-block"
            >
              &larr; Celestial Observatory
            </Link>
            <div className="hidden md:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#39D6A0] uppercase">
                Chamber 03/09 &bull; Knowledge Sanctum
              </p>
              <p className="text-[11px] text-[#B4C8C1]">
                Skills &amp; Technical Knowledge
              </p>
            </div>
          </div>

          <div ref={chamberMenuRef} className="relative">
            <button
              type="button"
              aria-expanded={chamberMenuOpen}
              onClick={() => setChamberMenuOpen((o) => !o)}
              className="border border-[#B4C8C1]/30 bg-[#0D1C18]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#B4C8C1] uppercase transition-colors hover:border-[#39D6A0] hover:text-[#F2EFE8]"
            >
              Chambers (03/09)
            </button>

            {chamberMenuOpen && (
              <nav
                aria-label="Chamber Directory Navigation"
                className="absolute right-0 mt-2 w-72 border border-[#39D6A0]/30 bg-[#081310]/96 p-2 shadow-2xl backdrop-blur-lg"
              >
                {CHAMBERS.map((chamber) => {
                  const isCurrent = chamber.slug === 'knowledge-sanctum';
                  return (
                    <Link
                      key={chamber.slug}
                      href={`/chambers/${chamber.slug}`}
                      onClick={() => setChamberMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                        isCurrent
                          ? 'bg-[#39D6A0]/18 text-[#F2EFE8]'
                          : 'text-[#B4C8C1] hover:bg-[#0D1C18] hover:text-[#F2EFE8]'
                      }`}
                    >
                      <span>
                        <span className="mr-2 font-mono text-[10px] text-[#39D6A0]">
                          {chamber.number}
                        </span>
                        {chamber.name}
                      </span>
                      <span className="text-[10px] text-[#70DCCF]">
                        {isCurrent
                          ? 'Here'
                          : chamber.implemented
                            ? 'Open'
                            : `Step ${chamber.stepNumber}`}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 pb-20 sm:px-6">
        {/* Clean Chamber Header */}
        <section aria-labelledby="sanctum-heading" className="mb-6 text-center">
          <p className="font-mono text-[11px] tracking-[0.26em] text-[#39D6A0] uppercase">
            Chamber 03 &bull; Skills &amp; Technical Knowledge
          </p>
          <h1
            id="sanctum-heading"
            className="mt-2 text-3xl font-semibold tracking-[0.08em] text-[#F2EFE8] uppercase sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {KNOWLEDGE_SANCTUM_CONFIG.chamber.name}
          </h1>
          <p className="mt-1 font-mono text-xs tracking-[0.18em] text-[#70DCCF] uppercase">
            ({KNOWLEDGE_SANCTUM_CONFIG.chamber.friendlyLabel})
          </p>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#B4C8C1]">
            The Living Knowledge Tree stands in the foreground &mdash; click any hanging skill
            leaf to detach it and see where I have used it.
          </p>
        </section>

        {/* Compact Branch Filter + Search Bar */}
        <section
          aria-label="Branch Filters and Skill Search"
          className="mb-5 flex flex-col gap-3 border border-[#5be0a9]/30 bg-[#17382e]/74 p-4 backdrop-blur-md md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                activeCategory === 'all'
                  ? 'border-[#39D6A0] bg-[#39D6A0]/22 text-[#F2EFE8]'
                  : 'border-[#B4C8C1]/25 bg-[#081310]/80 text-[#B4C8C1] hover:border-[#39D6A0]/60'
              }`}
            >
              All ({KNOWLEDGE_SKILLS.length})
            </button>
            {KNOWLEDGE_BRANCHES.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => setActiveCategory(branch.id)}
                className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                  activeCategory === branch.id
                    ? 'border-[#39D6A0] bg-[#39D6A0]/22 text-[#F2EFE8]'
                    : 'border-[#B4C8C1]/25 bg-[#081310]/80 text-[#B4C8C1] hover:border-[#39D6A0]/60'
                }`}
              >
                {branch.number} &bull; {branch.shortName}
              </button>
            ))}
          </div>

          <div className="w-full md:w-56">
            <label htmlFor="skill-search" className="sr-only">
              Search skills
            </label>
            <input
              id="skill-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Python, C++, MySQL..."
              className="w-full border border-[#39D6A0]/35 bg-[#081310]/90 px-3 py-1.5 font-mono text-xs text-[#F2EFE8] placeholder:text-[#B4C8C1]/60 focus:border-[#39D6A0] focus:outline-none"
            />
          </div>
        </section>

        {/* FOREGROUND 3D LIVING KNOWLEDGE TREE STAGE */}
        <section aria-label="Interactive 3D Living Knowledge Tree" className="mb-6">
          <KnowledgeSanctumScene
            activeCategory={activeCategory}
            hoveredSkillId={hoveredSkillId}
            selectedSkillId={selectedSkillId}
            highlightedSkillIds={highlightedSkillIds}
            reducedMotion={reducedMotion}
            onSelectSkill={handleSelectSkill}
            onHoverSkill={setHoveredSkillId}
          />
        </section>

        {/* SIGNATURE FALLING-LEAF SKILL INFORMATION PANEL */}
        {selectedSkill && selectedBranch ? (
          <aside
            aria-label="Selected Skill Details"
            className="mb-8 border border-[#39D6A0]/55 bg-[#0D1C18]/92 p-5 shadow-[0_12px_40px_-14px_rgba(57,214,160,0.38)] sm:p-6"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center border bg-[#081310] p-2.5"
                  style={{
                    borderColor: `${selectedBranch.accentHex}75`,
                    boxShadow: `0 0 20px -6px ${selectedBranch.accentHex}65`,
                  }}
                >
                  <TechIcon iconKey={selectedSkill.iconKey} className="h-9 w-9" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: selectedBranch.accentHex }}
                    >
                      Branch {selectedBranch.number} &bull; {selectedBranch.name}
                    </span>
                    <span className="border border-[#70DCCF]/40 bg-[#155E46]/35 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-[#70DCCF] uppercase">
                      {selectedSkill.applicationStatus}
                    </span>
                  </div>

                  <h2
                    className="mt-1.5 text-xl font-semibold text-[#F2EFE8] sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {selectedSkill.name}
                  </h2>

                  <p className="mt-1 text-sm text-[#B4C8C1]">{selectedSkill.shortDescription}</p>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="border border-[#39D6A0]/25 bg-[#081310]/85 p-3">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#39D6A0] uppercase">
                        Where I Used It
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F2EFE8]">
                        {selectedSkill.whereUsed}
                      </p>
                    </div>

                    {selectedSkill.practicalHighlight && (
                      <div className="border border-[#70DCCF]/30 bg-[#081310]/85 p-3">
                        <p className="font-mono text-[10px] tracking-[0.16em] text-[#70DCCF] uppercase">
                          Practical Highlight
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#F2EFE8]">
                          {selectedSkill.practicalHighlight}
                        </p>
                      </div>
                    )}
                  </div>

                  {selectedSkill.relatedLink && (
                    <div className="mt-3">
                      {selectedSkill.relatedLink.external ? (
                        <a
                          href={selectedSkill.relatedLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-mono text-[11px] tracking-[0.14em] text-[#70DCCF] uppercase hover:text-[#F2EFE8]"
                        >
                          {selectedSkill.relatedLink.label} &nearr;
                        </a>
                      ) : (
                        <Link
                          href={selectedSkill.relatedLink.href}
                          className="inline-block font-mono text-[11px] tracking-[0.14em] text-[#70DCCF] uppercase hover:text-[#F2EFE8]"
                        >
                          {selectedSkill.relatedLink.label} &rarr;
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSkillId(null)}
                className="shrink-0 border border-[#A99168]/60 bg-[#A99168]/15 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#F2EFE8] uppercase transition-colors hover:bg-[#A99168]/30"
              >
                Return Leaf to Branch &times;
              </button>
            </div>
          </aside>
        ) : (
          <div className="mb-8 border border-[#39D6A0]/25 bg-[#0D1C18]/65 px-5 py-3.5 text-center text-xs text-[#B4C8C1]">
            Select any hanging leaf on the 3D tree above (or choose a skill pill below) to
            detach it and inspect where it was used.
          </div>
        )}

        {/* Compact Accessible Leaf Pills (Keyboard & Mobile Friendly) */}
        <section aria-label="Skill Leaves Index" className="mb-10">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkillId === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => handleSelectSkill(skill.id)}
                  onMouseEnter={() => setHoveredSkillId(skill.id)}
                  onMouseLeave={() => setHoveredSkillId(null)}
                  className={`flex items-center gap-2.5 border px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#39D6A0] bg-[#155E46]/45 text-[#F2EFE8]'
                      : 'border-[#39D6A0]/25 bg-[#0D1C18]/75 text-[#B4C8C1] hover:border-[#39D6A0]/65 hover:text-[#F2EFE8]'
                  }`}
                >
                  <TechIcon iconKey={skill.iconKey} className="h-5 w-5 shrink-0" />
                  <span className="truncate font-mono text-xs font-medium">
                    {skill.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* GROWING KNOWLEDGE — Future Learning Direction */}
        <section
          aria-labelledby="growing-heading"
          className="mb-10 border border-[#70DCCF]/35 bg-[#17382e]/74 p-5 backdrop-blur-md sm:p-6"
        >
          <div className="border-b border-[#70DCCF]/20 pb-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#70DCCF] uppercase">
              Focus Area / Developing
            </span>
            <h2
              id="growing-heading"
              className="mt-1 text-lg font-medium tracking-[0.08em] text-[#F2EFE8] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              GROWING KNOWLEDGE
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {GROWING_KNOWLEDGE_AREAS.map((area) => (
              <div
                key={area.id}
                className="border border-[#70DCCF]/30 bg-[#122b24]/75 p-3.5"
              >
                <h3 className="text-sm font-medium text-[#F2EFE8]">{area.title}</h3>
                <p className="mt-1 text-xs text-[#cde3da]">{area.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Chamber Footer Navigation */}
        <nav
          aria-label="Knowledge Sanctum Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-4 border-t border-[#39D6A0]/20 pt-8"
        >
          <Link
            href="/chambers/celestial-observatory"
            className="border border-[#70DCCF]/45 bg-[#0D1C18]/80 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#B4C8C1] uppercase transition-colors hover:border-[#70DCCF] hover:text-[#F2EFE8]"
          >
            &larr; Back to Celestial Observatory
          </Link>
          <Link
            href="/atrium"
            className="border border-[#A99168]/50 bg-[#0D1C18]/80 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#B4C8C1] uppercase transition-colors hover:border-[#A99168] hover:text-[#F2EFE8]"
          >
            Return to Grand Atrium
          </Link>
          <Link
            href="/chambers/creation-chamber"
            className="border border-[#39D6A0]/70 bg-[#39D6A0]/20 px-6 py-2.5 font-mono text-xs font-medium tracking-[0.16em] text-[#F2EFE8] uppercase transition-colors hover:bg-[#39D6A0]/32"
          >
            Continue to Creation Chamber (Projects &amp; Case Studies) &rarr;
          </Link>
        </nav>
      </main>
    </div>
  );
}

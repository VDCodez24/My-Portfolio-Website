'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PORTFOLIO_DATA, type PortfolioProject } from '@/content/portfolio';
import { ChamberSymbol } from '@/components/icons/ChamberSymbols';
import { ChamberFrame } from './ChamberFrame';
import { ProjectDetailModal } from './ProjectDetailModal';
import { RevealOnScroll } from './RevealOnScroll';

export function FeaturedCreationsSection() {
  const { featuredCreations } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <ChamberFrame
      id="creations"
      chamberNumber="04"
      label="Engineering Builds"
      title={featuredCreations.title}
      purpose="Creation Chamber Preview — Click any build to inspect full architecture."
      accentHex="#5ca4a9"
      futureChamberNote="Creation Chamber Preview"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {featuredCreations.items.map((project, idx) => (
          <RevealOnScroll key={project.id} delayMs={idx * 80}>
            <article className="group relative flex h-full flex-col justify-between border border-[#5ca4a9]/35 bg-[#12171e]/82 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:border-[#5ca4a9] hover:bg-[#171f28] hover:shadow-[0_0_38px_rgba(92,164,169,0.26)]">
              <div>
                {/* Glowing Artefact Icon + Status */}
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#5ca4a9]/55 bg-[#0d0f12] text-[#5ca4a9] shadow-[0_0_18px_rgba(92,164,169,0.28)] transition-transform duration-300 group-hover:scale-110">
                    <ChamberSymbol slug="creation-chamber" className="h-6 w-6" />
                  </div>
                  <span className="border border-[#5ca4a9]/40 bg-[#5ca4a9]/12 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#f2efe8] uppercase">
                    {project.status}
                  </span>
                </div>

                <h3
                  className="mt-5 text-xl font-medium tracking-[0.04em] text-[#f2efe8] transition-colors group-hover:text-[#5ca4a9]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#aaa69c]">
                  {project.tagline}
                </p>

                {project.outcome && (
                  <p className="mt-3 border-l-2 border-[#5ca4a9] pl-3 font-mono text-[11px] text-[#f2efe8]/90">
                    {project.outcome}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[rgba(225,215,195,0.14)] bg-[#0d0f12]/80 px-2 py-0.5 font-mono text-[10px] text-[#d9dce2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[rgba(225,215,195,0.08)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer border border-[#5ca4a9]/70 bg-[#5ca4a9]/16 px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-[#f2efe8] uppercase transition-all hover:bg-[#5ca4a9]/30 hover:shadow-[0_0_18px_rgba(92,164,169,0.35)]"
                >
                  Case Study
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[rgba(225,215,195,0.18)] px-3 py-2 text-[10px] font-medium tracking-[0.16em] text-[#aaa69c] uppercase hover:border-[#5ca4a9] hover:text-[#f2efe8]"
                  >
                    GitHub &#8599;
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[rgba(225,215,195,0.18)] px-3 py-2 text-[10px] font-medium tracking-[0.16em] text-[#aaa69c] uppercase hover:border-[#5ca4a9] hover:text-[#f2efe8]"
                  >
                    Live &#8599;
                  </a>
                )}
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          href="/chambers/creation-chamber"
          className="border border-[#5ca4a9]/60 bg-[#5ca4a9]/14 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#f2efe8] uppercase shadow-[0_0_20px_rgba(92,164,169,0.18)] transition-all hover:bg-[#5ca4a9]/28"
        >
          Explore Creation Chamber &rarr;
        </Link>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </ChamberFrame>
  );
}

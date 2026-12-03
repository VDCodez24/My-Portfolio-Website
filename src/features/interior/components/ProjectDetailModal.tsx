'use client';

import { useEffect } from 'react';
import type { PortfolioProject } from '@/content/portfolio';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0f12]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[rgba(225,215,195,0.18)] bg-[#14181d] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(225,215,195,0.12)] pb-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#b89a68] uppercase">
              {project.status} {project.team ? `• ${project.team}` : ''}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-medium tracking-[0.04em] text-[#f2efe8]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="cursor-pointer border border-[rgba(225,215,195,0.2)] px-3 py-1.5 text-xs tracking-[0.16em] text-[#aaa69c] uppercase hover:border-[#b89a68] hover:text-[#f2efe8]"
          >
            Close
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#f2efe8]/90">
          <div>
            <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#788995] uppercase">
              Problem
            </h4>
            <p className="mt-1.5 text-[#aaa69c]">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#788995] uppercase">
              Solution &amp; Architecture
            </h4>
            <p className="mt-1.5">{project.solution}</p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#788995] uppercase">
              My Contribution
            </h4>
            <p className="mt-1.5">{project.contribution}</p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#788995] uppercase">
              Key Highlights
            </h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[#aaa69c]">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {project.outcome && (
            <div className="border-l-2 border-[#b89a68] bg-[#1b2026] px-4 py-3">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#b89a68] uppercase">
                Verified Outcome
              </p>
              <p className="mt-1 text-sm text-[#f2efe8]">{project.outcome}</p>
            </div>
          )}

          {project.boundaryNote && (
            <p className="border border-[rgba(225,215,195,0.1)] bg-[#0d0f12]/70 p-3 text-xs text-[#aaa69c]">
              {project.boundaryNote}
            </p>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[rgba(225,215,195,0.14)] bg-[#1b2026] px-2.5 py-1 font-mono text-[11px] text-[#f2efe8]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 border-t border-[rgba(225,215,195,0.12)] pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#b89a68]/60 bg-[#b89a68]/12 px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#f2efe8] uppercase hover:bg-[#b89a68]/24"
                >
                  GitHub Repository &#8599;
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[rgba(225,215,195,0.2)] px-4 py-2 text-xs font-medium tracking-[0.18em] text-[#aaa69c] uppercase hover:border-[#b89a68] hover:text-[#f2efe8]"
                >
                  Live Demo &#8599;
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '@/content/portfolio';
import { BackToTop } from './BackToTop';

export function AtriumFooter() {
  const { identity, social } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="footer-contact-heading"
      className="relative mx-auto max-w-6xl border-t border-[rgba(225,215,195,0.12)] px-5 pt-14 pb-12 sm:px-8"
    >
      <div className="flex flex-col justify-between gap-8 border border-[rgba(225,215,195,0.14)] bg-[#14181d]/85 p-7 backdrop-blur-md lg:flex-row lg:items-center">
        <div>
          <p className="font-mono text-[10px] tracking-[0.24em] text-[#b89a68] uppercase">
            Direct Contact &bull; The Final Portal
          </p>
          <h2
            id="footer-contact-heading"
            className="mt-2 text-2xl font-medium text-[#f2efe8]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {identity.fullName}
          </h2>
          <p className="mt-1 text-sm text-[#aaa69c]">
            {identity.headline} &bull; {identity.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${identity.email}`}
            className="border border-[#b89a68] bg-[#b89a68]/15 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#f2efe8] uppercase transition-colors hover:bg-[#b89a68]/28"
          >
            {identity.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="cursor-pointer border border-[rgba(225,215,195,0.2)] bg-[#1b2026] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#aaa69c] uppercase hover:border-[#b89a68] hover:text-[#f2efe8]"
          >
            {copied ? 'Copied' : 'Copy Email'}
          </button>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[rgba(225,215,195,0.2)] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#f2efe8] uppercase hover:border-[#b89a68]"
          >
            GitHub &#8599;
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[rgba(225,215,195,0.2)] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#f2efe8] uppercase hover:border-[#b89a68]"
          >
            LinkedIn &#8599;
          </a>
          <Link
            href="/chambers/final-portal"
            className="border border-[#93a8c8]/50 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#93a8c8] uppercase hover:border-[#93a8c8] hover:text-[#f2efe8]"
          >
            Final Portal &rarr;
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-[#aaa69c]">
          &copy; {new Date().getFullYear()} {identity.fullName} &bull; The Grand Archive
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}

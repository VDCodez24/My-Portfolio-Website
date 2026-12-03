'use client';

import { useEffect, useState } from 'react';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'welcome', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'archive-map', label: 'Chamber Map' },
  { id: 'creations', label: 'Creations' },
  { id: 'explorations', label: 'Explorations' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'chambers', label: 'Chambers' },
  { id: 'contact', label: 'Contact' },
];

interface InteriorNavigationProps {
  activeSection: string;
}

export function InteriorNavigation({ activeSection }: InteriorNavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[rgba(225,215,195,0.12)] bg-[#0d0f12]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Grand Atrium Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
      >
        {/* Left: VD Monogram */}
        <a
          href="#welcome"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('welcome');
          }}
          className="group flex items-center gap-3 text-[#f2efe8]"
        >
          <span
            className="flex h-9 w-9 items-center justify-center border border-[#b89a68]/50 bg-[#14181d] text-xs font-semibold tracking-[0.18em] text-[#b89a68] transition-colors group-hover:border-[#b89a68]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VD
          </span>
        </a>

        {/* Center/Right: Desktop Navigation Links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#f2efe8]' : 'text-[#aaa69c] hover:text-[#f2efe8]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#b89a68] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 border border-[rgba(225,215,195,0.16)] bg-[#14181d] lg:hidden"
        >
          <span
            className={`h-[1.5px] w-5 bg-[#f2efe8] transition-transform duration-200 ${
              mobileOpen ? 'translate-y-[4.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`h-[1.5px] w-5 bg-[#f2efe8] transition-transform duration-200 ${
              mobileOpen ? '-translate-y-[4.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[rgba(225,215,195,0.12)] bg-[#0d0f12]/96 px-5 py-5 backdrop-blur-md lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block border-l-2 py-2 pl-3 text-xs font-medium tracking-[0.14em] uppercase ${
                      isActive
                        ? 'border-[#b89a68] text-[#f2efe8]'
                        : 'border-transparent text-[#aaa69c] hover:text-[#f2efe8]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}

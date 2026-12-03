'use client';

interface ChamberSymbolProps {
  slug: string;
  className?: string;
}

export function ChamberSymbol({ slug, className = 'h-7 w-7' }: ChamberSymbolProps) {
  switch (slug) {
    case 'hall-of-identity':
      // Antique compass and manuscript
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 5.5L14.2 12L12 18.5L9.8 12L12 5.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'celestial-observatory':
      // Constellation and timeline
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="5" cy="16" r="1.6" fill="currentColor" />
          <circle cx="10" cy="8" r="1.6" fill="currentColor" />
          <circle cx="15" cy="13" r="1.6" fill="currentColor" />
          <circle cx="19" cy="6" r="1.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.2 14.8L9.2 9.4M11.2 9.2L13.8 11.8M16.1 11.6L18.2 7.6" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'knowledge-sanctum':
      // Branching knowledge structure
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="6" cy="17" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="17" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="18" cy="17" r="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 7V15M12 11L6 15M12 11L18 15" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'creation-chamber':
      // Floating technical artefact
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12 3V12M12 12L20 7.5M12 12L4 7.5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'hall-of-recognition':
      // Trophy and recognition structure
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 5H17V10C17 12.8 14.8 15 12 15C9.2 15 7 12.8 7 10V5Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 7H4.5C4.5 9.5 5.5 10.5 7 11M17 7H19.5C19.5 9.5 18.5 10.5 17 11" stroke="currentColor" strokeWidth="1.3" />
          <path d="M12 15V19M8.5 19H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'experimental-laboratory':
      // Computational research model
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 12L17.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'council-chamber':
      // Monumental roundtable
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="3.5" r="1.3" fill="currentColor" />
          <circle cx="12" cy="20.5" r="1.3" fill="currentColor" />
          <circle cx="3.5" cy="12" r="1.3" fill="currentColor" />
          <circle cx="20.5" cy="12" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'recruiters-dossier':
      // Illuminated professional archive
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="3.5" width="14" height="17" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8.5 8.5H15.5M8.5 12H15.5M8.5 15.5H12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'final-portal':
    default:
      // Celestial window
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 20V11C6 7.7 8.7 5 12 5C15.3 5 18 7.7 18 11V20H6Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 5V20M6 12H18" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
  }
}

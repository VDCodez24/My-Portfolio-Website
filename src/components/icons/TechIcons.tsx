'use client';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-6 w-6 shrink-0' }: TechIconProps) {
  switch (iconKey) {
    case 'cpp':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#00599C" d="M117.5 33.5l-49-28.3c-2.8-1.6-6.2-1.6-9 0l-49 28.3C7.7 35.1 6 38.1 6 41.3v45.4c0 3.2 1.7 6.2 4.5 7.8l49 28.3c2.8 1.6 6.2 1.6 9 0l49-28.3c2.8-1.6 4.5-4.6 4.5-7.8V41.3c0-3.2-1.7-6.2-4.5-7.8z" />
          <path fill="#004482" d="M64 124c1.6 0 3.1-.4 4.5-1.2l49-28.3c2.8-1.6 4.5-4.6 4.5-7.8V41.3c0-1.6-.4-3.1-1.2-4.4L64 64v60z" />
          <path fill="#659AD2" d="M120.8 36.9c-.8-1.4-1.9-2.6-3.3-3.4l-49-28.3c-2.8-1.6-6.2-1.6-9 0l-49 28.3C7.7 35.1 6 38.1 6 41.3v45.4c0 1.6.4 3.2 1.2 4.5L64 64l56.8-27.1z" />
          <path fill="#FFF" d="M64 101c-20.4 0-37-16.6-37-37s16.6-37 37-37c13.3 0 25.5 7.1 32 18.6L80 54.8C76.7 49 70.6 45.5 64 45.5c-10.2 0-18.5 8.3-18.5 18.5S53.8 82.5 64 82.5c6.7 0 12.8-3.6 16-9.3l16 9.3C89.5 93.9 77.3 101 64 101z" />
          <path fill="#FFF" d="M98 60h-4v-4h-4v4h-4v4h4v4h4v-4h4v-4zm16 0h-4v-4h-4v4h-4v4h4v4h4v-4h4v-4z" />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#3776AB" d="M63.4 9.5c-27.6 0-25.9 12-25.9 12l.1 12.4h26.4v3.7H27.2S9.5 35.6 9.5 63.4s15.4 26.8 15.4 26.8h9.2V77.4s-.5-15.4 15.2-15.4h26.1s14.7.2 14.7-14.2V23.9S92.3 9.5 63.4 9.5zm-14.5 8.3c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z" />
          <path fill="#FFD43B" d="M64.6 118.5c27.6 0 25.9-12 25.9-12l-.1-12.4H64v-3.7h36.8s17.7 2 17.7-25.8-15.4-26.8-15.4-26.8h-9.2v12.8s.5 15.4-15.2 15.4H52.6s-14.7-.2-14.7 14.2v23.9s-2.2 14.4 26.7 14.4zm14.5-8.3c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z" />
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#283593" d="M117.5 33.5l-49-28.3c-2.8-1.6-6.2-1.6-9 0l-49 28.3C7.7 35.1 6 38.1 6 41.3v45.4c0 3.2 1.7 6.2 4.5 7.8l49 28.3c2.8 1.6 6.2 1.6 9 0l49-28.3c2.8-1.6 4.5-4.6 4.5-7.8V41.3c0-3.2-1.7-6.2-4.5-7.8z" />
          <path fill="#5C6BC0" d="M120.8 36.9c-.8-1.4-1.9-2.6-3.3-3.4l-49-28.3c-2.8-1.6-6.2-1.6-9 0l-49 28.3C7.7 35.1 6 38.1 6 41.3v45.4c0 1.6.4 3.2 1.2 4.5L64 64l56.8-27.1z" />
          <path fill="#FFF" d="M64 101c-20.4 0-37-16.6-37-37s16.6-37 37-37c13.3 0 25.5 7.1 32 18.6L80 54.8C76.7 49 70.6 45.5 64 45.5c-10.2 0-18.5 8.3-18.5 18.5S53.8 82.5 64 82.5c6.7 0 12.8-3.6 16-9.3l16 9.3C89.5 93.9 77.3 101 64 101z" />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#E44D26" d="M19 114L9 14h110l-10 100-45 12z" />
          <path fill="#F16529" d="M64 117.5l36.3-10 8.6-85.5H64z" />
          <path fill="#EBEBEB" d="M64 52.8H45.8l-1.3-14.2H64V24.7H29.4l3.3 37H64zm0 37.3l-.1.1-15.4-4.2-1-11H33.6l1.9 21.7L64 104.5z" />
          <path fill="#FFF" d="M64 52.8v13.9h16.9l-1.6 17.8-15.3 4.2v15.8l28.5-7.9 3.9-43.8H64zm0-28.1v13.9h33.3l1.3-13.9H64z" />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M19 114L9 14h110l-10 100-45 12z" />
          <path fill="#33A9DC" d="M64 117.5l36.3-10 8.6-85.5H64z" />
          <path fill="#FFF" d="M64 52.8H82.6l1.3-14.2H64V24.7h35.1l-3.3 37H64zm0 37.3l15.4-4.2 1.1-12.3H64V59.7h31.2l-2.6 29.8L64 97.5z" />
          <path fill="#EBEBEB" d="M64 24.7v13.9H30.7l-1.3-13.9H64zm0 28.1v13.9H45.8l-1.3-13.9H64zm0 31.3l-.1.1-15.4-4.2-1-11H33.6l1.9 21.7L64 104.5V84.1z" />
        </svg>
      );

    case 'js':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <rect width="112" height="112" x="8" y="8" rx="10" fill="#F7DF1E" />
          <path fill="#1B1B1B" d="M58.4 97.4c0 10.7-6.3 15.6-15.4 15.6-8.2 0-13-4.3-15.4-9.4l8.4-5.1c1.6 2.9 3.1 5.3 6.6 5.3 3.4 0 5.5-1.3 5.5-6.5V62.3h10.3v35.1zm42.1-3.1c0 10.9-7.9 18.7-20.1 18.7-11.2 0-18.4-5.3-21.9-12.3l8.4-4.9c2.2 3.6 5.1 6.3 10.2 6.3 4.3 0 7-2.1 7-5.1 0-3.5-2.8-4.8-7.5-6.9l-2.6-1.1c-7.5-3.2-12.5-7.2-12.5-15.7 0-7.8 5.9-13.7 15.2-13.7 6.6 0 11.4 2.3 14.8 8.3l-8.1 5.2c-1.8-3.2-3.7-4.5-6.7-4.5-3 0-5 1.9-5 4.5 0 3.1 1.9 4.4 6.4 6.3l2.6 1.1c8.8 3.8 13.8 7.7 13.8 16.8z" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M59.2 14L19 36.2v55.6L59.2 114V61.6L19 39.4" />
          <path fill="#4D77CF" d="M68.8 14L109 36.2v55.6L68.8 114V61.6L109 39.4" />
          <path fill="#4DABCF" d="M64 11.2L23.5 33.6 64 56l40.5-22.4z" />
          <path fill="#FFF" d="M40 49l18 10v28L40 77z" opacity="0.25" />
          <path fill="#FFF" d="M88 49L70 59v28l18-10z" opacity="0.18" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <rect x="34" y="18" width="14" height="36" rx="2" fill="#8BA9C6" />
          <rect x="34" y="74" width="14" height="36" rx="2" fill="#8BA9C6" />
          <rect x="34" y="59" width="14" height="10" rx="2" fill="#FFCA00" />
          <rect x="57" y="10" width="14" height="108" rx="2" fill="#E70488" />
          <rect x="80" y="18" width="14" height="36" rx="2" fill="#8BA9C6" />
          <rect x="80" y="74" width="14" height="36" rx="2" fill="#8BA9C6" />
          <rect x="80" y="59" width="14" height="10" rx="2" fill="#FFCA00" />
        </svg>
      );

    case 'matplotlib':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <circle cx="64" cy="64" r="52" fill="#1F2937" stroke="#60A5FA" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="64" cy="64" r="18" fill="none" stroke="#93C5FD" strokeWidth="2" />
          <path fill="#F59E0B" d="M64 64L104 38A48 48 0 0 1 112 64z" opacity="0.9" />
          <path fill="#10B981" d="M64 64L28 32A48 48 0 0 1 64 16z" opacity="0.85" />
          <path fill="#EF4444" d="M64 64L22 86A48 48 0 0 1 28 32z" opacity="0.85" />
          <path fill="#3B82F6" d="M64 64L84 108A48 48 0 0 1 22 86z" opacity="0.85" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <circle cx="64" cy="64" r="52" fill="#162235" stroke="#5B8FB9" strokeWidth="4" />
          <path d="M18 76c14-26 28-26 42 0s28 26 50-4" fill="none" stroke="#7CC6FE" strokeWidth="7" strokeLinecap="round" />
          <path d="M22 56c16-20 30-16 44 4s26 20 42-6" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <ellipse cx="64" cy="30" rx="42" ry="14" fill="#00758F" />
          <path fill="#00758F" d="M22 30v68c0 7.7 18.8 14 42 14s42-6.3 42-14V30c0 7.7-18.8 14-42 14s-42-6.3-42-14z" opacity="0.9" />
          <path fill="#F29111" d="M22 54v10c0 7.7 18.8 14 42 14s42-6.3 42-14V54c0 7.7-18.8 14-42 14s-42-6.3-42-14z" />
          <ellipse cx="64" cy="30" rx="34" ry="9" fill="#0094B5" />
        </svg>
      );

    case 'postgres':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#336791" d="M64 14c-25 0-44 16-44 40 0 16 8 28 20 34l4 24h16l2-18c6 1 12 0 18-3l4 21h14l4-26c10-7 16-19 16-32 0-24-19-40-54-40z" />
          <circle cx="48" cy="48" r="5" fill="#FFF" />
          <circle cx="80" cy="48" r="5" fill="#FFF" />
          <path fill="none" stroke="#FFF" strokeWidth="5" strokeLinecap="round" d="M64 56v30c0 8 8 12 14 8" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#F05032" d="M120.4 58.6L69.4 7.6c-3-3-7.8-3-10.8 0L48 18.2l13.4 13.4c3.1-1.1 6.7-.3 9.2 2.2 2.5 2.5 3.2 6.2 2.1 9.3l12.9 12.9c3.1-1.1 6.8-.4 9.3 2.1 3.5 3.5 3.5 9.2 0 12.7-3.5 3.5-9.2 3.5-12.7 0-2.6-2.6-3.3-6.5-1.9-9.7L68.2 49v31.6c.8.4 1.6 1 2.3 1.7 3.5 3.5 3.5 9.2 0 12.7-3.5 3.5-9.2 3.5-12.7 0-3.5-3.5-3.5-9.2 0-12.7.9-.9 1.9-1.5 3-2V48.4c-1.1-.4-2.1-1.1-3-2-2.7-2.7-3.3-6.6-1.9-9.8L42.7 23.4 7.6 58.6c-3 3-3 7.8 0 10.8l51 51c3 3 7.8 3 10.8 0l51-51c3-3 3-7.8 0-10.8z" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path
            fill="#F2EFE8"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M64 10C34.2 10 10 34.2 10 64c0 23.9 15.5 44.1 37 51.3 2.7.5 3.7-1.2 3.7-2.6v-9.2c-15 3.3-18.2-7.2-18.2-7.2-2.5-6.2-6-7.9-6-7.9-4.9-3.3.4-3.3.4-3.3 5.4.4 8.3 5.6 8.3 5.6 4.8 8.2 12.6 5.9 15.7 4.5.5-3.5 1.9-5.9 3.4-7.2-12-1.4-24.6-6-24.6-26.7 0-5.9 2.1-10.7 5.6-14.5-.6-1.4-2.4-6.9.5-14.3 0 0 4.5-1.5 14.9 5.5 4.3-1.2 8.9-1.8 13.5-1.8 4.6 0 9.2.6 13.5 1.8 10.3-7 14.8-5.5 14.8-5.5 2.9 7.4 1.1 12.9.5 14.3 3.5 3.8 5.6 8.6 5.6 14.5 0 20.8-12.7 25.3-24.7 26.6 1.9 1.7 3.7 5 3.7 10v14.8c0 1.4 1 3.1 3.7 2.6 21.5-7.2 37-27.4 37-51.3 0-29.8-24.2-54-54-54z"
          />
        </svg>
      );

    case 'powerpoint':
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <circle cx="72" cy="64" r="44" fill="#D24726" />
          <path fill="#F3704B" d="M72 20a44 44 0 0 1 44 44H72V20z" />
          <path fill="#C43E1C" d="M72 64h44a44 44 0 0 1-44 44V64z" />
          <rect x="12" y="34" width="60" height="60" rx="8" fill="#B73717" />
          <path
            fill="#FFF"
            d="M32 48h13c8.3 0 13.5 4.4 13.5 11.4 0 7.1-5.2 11.6-13.5 11.6H39v11h-7V48zm7 16.9h5.3c4.4 0 7-2 7-5.5s-2.6-5.3-7-5.3H39v10.8z"
          />
        </svg>
      );

    case 'vscode':
    default:
      return (
        <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
          <path fill="#0065A9" d="M95.4 12.5L46.7 56.9 21.3 37.6 11 42.8v42.4l10.3 5.2 25.4-19.3 48.7 44.4 21.6-10.4V22.9L95.4 12.5z" />
          <path fill="#007ACC" d="M95.4 12.5L46.7 56.9 21.3 37.6 11 42.8l23.2 21.2L11 85.2l10.3 5.2 25.4-19.3 48.7 44.4V12.5z" />
          <path fill="#1F9CF0" d="M95.4 12.5v103l21.6-10.4V22.9z" />
        </svg>
      );
  }
}

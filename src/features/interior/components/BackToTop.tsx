'use client';

export function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="cursor-pointer border border-[rgba(225,215,195,0.16)] bg-[#14181d] px-4 py-2 text-[11px] font-medium tracking-[0.22em] text-[#aaa69c] uppercase transition-colors duration-200 hover:border-[#b89a68]/60 hover:text-[#f2efe8]"
    >
      Back to Top &uarr;
    </button>
  );
}

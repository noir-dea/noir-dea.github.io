import { useEffect, useState } from "react";
import { animateScrollTo } from "@/lib/scroll";

export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => animateScrollTo(0, Math.min(1400, 500 + window.scrollY / 20))}
      className={`fixed z-40 right-4 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] md:right-8 md:bottom-8 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center
        rounded-full border border-gold/50 bg-background/80 backdrop-blur-sm text-gold
        hover:bg-gold hover:text-charcoal transition-all duration-300
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 14 L12 8 L18 14" />
      </svg>
    </button>
  );
}

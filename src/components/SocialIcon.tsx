import type { ReactElement } from "react";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function SocialIcon({ name, className = "w-[18px] h-[18px]" }: { name: string; className?: string }) {
  const icons: Record<string, ReactElement> = {
    Webtoon: (
      <>
        <mask id="wt-text">
          <path fill="#fff" d="M2.2 2.4L21.6 1l-.8 8.2 2.6.8-1.5 11.3H13l-.7 2.1-2.1-2.1H2.8l.5-7.8-2.6-.9z" />
          <text x="11.8" y="10.6" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="6.4" fill="#000">WEB</text>
          <text x="11.8" y="17.8" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="6.4" fill="#000">TOON</text>
        </mask>
        <rect width="24" height="24" fill="currentColor" mask="url(#wt-text)" />
      </>
    ),
    Instagram: (
      <>
        <rect {...P} x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle {...P} cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </>
    ),
    Telegram: (
      <path {...P} d="M21 4.5L2.8 11.4c-.6.2-.6 1.1 0 1.3l4.6 1.6 1.8 5.4c.2.6 1 .8 1.4.3l2.6-2.7 4.6 3.4c.5.4 1.2.1 1.4-.5L21.9 5.4c.2-.6-.4-1.1-.9-.9zM7.4 14.3L18 7.3l-7.6 7.5" />
    ),
    Tribute: (
      <>
        {/* Tribute's mark: a circle with a tilted star cut out */}
        <mask id="tr-cut">
          <circle cx="12" cy="12" r="10" fill="#fff" />
          <path fill="#000" strokeLinejoin="round" stroke="#000" strokeWidth="1.3" d="M11.69 6.45 L13.74 9.21 L17.14 8.65 L15.14 11.46 L16.73 14.51 L13.44 13.48 L10.20 17.98 L10.99 12.49 L7.91 10.95 L11.18 9.85Z" />
        </mask>
        <rect width="24" height="24" fill="currentColor" mask="url(#tr-cut)" />
      </>
    ),
    Patreon: (
      <>
        {/* rounded square with the Patreon mark cut out, the mark enlarged so it reads at small sizes */}
        <mask id="pt-cut">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#fff" />
          <path
            fill="#000"
            transform="translate(12.4 12.25) scale(1.55) translate(-12.5 -12.25)"
            d="M9.4 17.2c-.9-.2-1.1-2.3-1-4.7.2-2.8 1.1-4.7 4.1-5.1 2.8-.4 4.3 1 4.1 3.1-.2 1.7-1.4 2.4-2.7 2.6-1.3.2-2.1.7-2.6 2.4-.4 1.2-1 1.9-1.9 1.7z"
          />
        </mask>
        <rect width="24" height="24" fill="currentColor" mask="url(#pt-cut)" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {icons[name]}
    </svg>
  );
}

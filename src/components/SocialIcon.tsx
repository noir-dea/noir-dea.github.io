import type { ReactElement } from "react";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function SocialIcon({ name, className = "w-[18px] h-[18px]" }: { name: string; className?: string }) {
  const icons: Record<string, ReactElement> = {
    Webtoon: (
      <>
        <path {...P} d="M4 5.5h16a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1h-9l-4.5 3.5V17H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1z" />
        <path {...P} d="M7 9.5l1.4 4 1.6-3.2 1.6 3.2 1.4-4M15 9.5h2.5M15 11.75h2M15 14h2.5" />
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
    VK: (
      <path {...P} d="M3 7.5h3.2c.6 3 2 5 3.3 5.7V7.5h3v3.6c1.4-.3 2.9-2 3.5-3.6h3c-.4 2.2-2 4.1-3.4 4.9 1.5.7 3.2 2.4 3.9 4.6h-3.3c-.6-1.6-2-2.8-3.7-3v3H11C6.4 17 3.5 13.4 3 7.5z" />
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {icons[name]}
    </svg>
  );
}

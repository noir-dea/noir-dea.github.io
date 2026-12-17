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
    Patreon: (
      <>
        <circle {...P} cx="14.5" cy="9.5" r="6" />
        <path {...P} d="M4 3.5v17" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {icons[name]}
    </svg>
  );
}

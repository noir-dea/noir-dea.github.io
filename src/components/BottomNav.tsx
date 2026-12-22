import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/i18n";

// Thin line icons, 24×24 grid, drawn with the current text colour.
const I = {
  home: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" /><path d="M12.00 12.85 11.94 12.88 11.87 12.90 11.79 12.92 11.72 12.92 11.64 12.93 11.56 12.92 11.47 12.90 11.39 12.88 11.31 12.84 11.23 12.80 11.15 12.75 11.07 12.69 11.00 12.62 10.93 12.54 10.87 12.45 10.82 12.36 10.78 12.26 10.74 12.15 10.71 12.04 10.70 11.92 10.69 11.80 10.70 11.68 10.72 11.55 10.75 11.43 10.79 11.30 10.84 11.18 10.91 11.06 10.99 10.95 11.08 10.84 11.18 10.74 11.30 10.64 11.42 10.56 11.55 10.48 11.69 10.42 11.84 10.37 12.00 10.33 12.16 10.31 12.33 10.30 12.50 10.30 12.67 10.32 12.83 10.36 13.00 10.41 13.17 10.48 13.33 10.57 13.48 10.67 13.63 10.78 13.77 10.91 13.90 11.05 14.02 11.21 14.12 11.38 14.21 11.56 14.28 11.75 14.34 11.95 14.38 12.15 14.40 12.36 14.41 12.57 14.39 12.79 14.35 13.01 14.30 13.22 14.22 13.43 14.13 13.64 14.01 13.84 13.88 14.03 13.73 14.21 13.56 14.38 13.38 14.53 13.18 14.67 12.96 14.80 12.74 14.90 12.50 14.98 12.25 15.05 12.00 15.09 11.74 15.11 11.48 15.11 11.21 15.08 10.95 15.03 10.69 14.96 10.44 14.86 10.19 14.74 9.95 14.59 9.72 14.43 9.51 14.24 9.31 14.03 9.13 13.81 8.97 13.56 8.83 13.30 8.71 13.03 8.61 12.75 8.54 12.45 8.50 12.15" strokeWidth="1" /></>,
  about: <><path d="M5.2 9.9h9.8v7.3a3.6 3.6 0 0 1-3.6 3.6H8.8a3.6 3.6 0 0 1-3.6-3.6z" /><path d="M15 11.8h1.5a2.45 2.45 0 0 1 0 4.9H15" /><path d="M7.6 7.4c-.7-.85.7-1.6 0-2.45M10.1 7.4c-.7-.85.7-1.6 0-2.45M12.6 7.4c-.7-.85.7-1.6 0-2.45" /></>,
  read: <><path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5z" /><path d="M12 6.5v13" /></>,
  gallery: <><rect x="4" y="4" width="16" height="16" /><rect x="7.5" y="7.5" width="9" height="9" /></>,
  stories: <><path d="M12 3.2c1.2 1.4 1.8 2.5 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-.9.6-2 1.8-3.4z" /><path d="M9.2 11h5.6v9H9.2z" /><path d="M7 20h10" /></>,
  blog: <><path d="M19.5 4.5C13 4.5 8.5 9 7.6 15.6L6 20" /><path d="M19.5 4.5c0 6-3.6 10.4-11.5 11.2" /><path d="M10 12h5" /></>,
} satisfies Record<string, ReactNode>;

export function BottomNav() {
  const { t, to } = useLang();
  const { pathname } = useLocation();
  // In the comic reader the bar steps aside while reading down and comes back on the way up.
  const inReader = /\/read\/[^/]+/.test(pathname);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setHidden(false);
    if (!inReader) return;
    lastY.current = window.scrollY;
    let travel = 0; // distance scrolled in the current direction
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      lastY.current = y;
      if (dy === 0) return;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 240;
      if (y < 120 || atEnd) setHidden(false);     // top of the page, or the comic's end: links to the next part
      else if (travel > 16) setHidden(true);      // reading down: the bar slides away
      else if (travel < -60) setHidden(false);    // a clear swipe back up brings it back
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [inReader, pathname]);

  const items = [
    { to: to("/"), label: t.nav.home, icon: I.home, end: true },
    { to: to("/about"), label: t.nav.about, icon: I.about },
    { to: to("/read"), label: t.nav.read, icon: I.read },
    { to: to("/gallery"), label: t.nav.gallery, icon: I.gallery },
    { to: to("/stories"), label: t.nav.stories, icon: I.stories },
    { to: to("/blog"), label: t.nav.blog, icon: I.blog },
  ];

  return (
    <nav
      aria-label={t.nav.menu}
      className={`bottom-nav md:hidden fixed bottom-0 inset-x-0 z-50 bg-background/95 backdrop-blur-md border-t border-gold/30 transition-transform duration-300 ${hidden ? "translate-y-full" : ""}`}
    >
      <div className="flex justify-between px-2 pt-2 pb-[calc(0.6rem+env(safe-area-inset-bottom))]">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.end}
            className={({ isActive }) =>
              `group flex flex-col items-center gap-1 px-1 min-w-0 font-sans text-[11px] max-[359px]:text-[10px] leading-none whitespace-nowrap transition-colors ${
                isActive ? "text-gold" : "text-foreground/60"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden
                  className={isActive ? "text-gold" : "text-gold/55"}>
                  {it.icon}
                </svg>
                <span>{it.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

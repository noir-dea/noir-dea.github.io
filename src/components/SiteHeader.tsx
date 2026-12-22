import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { LANGS, useLang, useSwitchPath } from "@/i18n";
import { WEBTOON_URL } from "@/config";
import { Logo } from "@/components/Logo";

function LangSwitch({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const switchPath = useSwitchPath();
  return (
    <div className={`flex items-center gap-2 font-sans text-[0.68rem] tracking-luxury uppercase ${className}`}>
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-foreground/25">·</span>}
          <Link
            to={switchPath(l)}
            aria-current={l === lang ? "true" : undefined}
            className={l === lang ? "text-gold" : "text-foreground/50 hover:text-gold transition-colors"}
          >
            {l}
          </Link>
        </span>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { t, to } = useLang();
  const [scrolled, setScrolled] = useState(false);

  const nav = [
    { to: to("/about"), label: t.nav.about },
    { to: to("/read"), label: t.nav.read },
    { to: to("/gallery"), label: t.nav.gallery },
    { to: to("/stories"), label: t.nav.stories },
    { to: to("/blog"), label: t.nav.blog },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <>
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-6">
        <Link to={to("/")} aria-label="Noir Dea" className="group shrink-0 text-foreground hover:text-gold transition-colors">
          <Logo name="nd" className="h-[34px] md:h-[42px] aspect-[391.5/203.8]" />
        </Link>

        <nav className="hidden md:flex items-center gap-10 lg:gap-12">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `link-elegant whitespace-nowrap font-sans text-[0.72rem] tracking-luxury uppercase before:content-[''] before:absolute before:-inset-x-4 before:-inset-y-4 ${isActive ? "text-gold" : "text-foreground/80"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-8">
          <LangSwitch />
          <a
            href={WEBTOON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex whitespace-nowrap font-sans text-[0.7rem] tracking-luxury uppercase text-gold border border-gold/40 px-5 py-2.5 hover:bg-gold hover:text-primary-foreground transition-all duration-500"
          >
            {t.nav.webtoon} ↗
          </a>
        </div>

        <div className="md:hidden flex items-center gap-5">
          <LangSwitch />
          <a
            href={WEBTOON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap font-sans text-[0.64rem] tracking-[0.2em] uppercase text-gold border border-gold/40 px-3 py-1.5"
          >
            {t.nav.webtoon} ↗
          </a>
        </div>
      </div>

    </header>
    </>
  );
}

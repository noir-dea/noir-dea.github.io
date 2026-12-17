import { Link } from "react-router-dom";
import { useLang } from "@/i18n";
import { SOCIALS } from "@/config";

export function SiteFooter() {
  const { t, to } = useLang();
  return (
    <footer className="border-t border-border mt-12 md:mt-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10 md:py-14 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
        <div className="col-span-2 md:col-span-1">
          <div className="font-display text-3xl tracking-refined">Noir Dea</div>
          <p className="mt-4 text-sm text-muted-foreground italic max-w-xs">{t.footer.blurb}</p>
          <p className="mt-3 text-sm text-foreground/50 italic">{t.footer.place}</p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{t.footer.explore}</span>
          <Link to={to("/about")} className="link-elegant text-foreground/80 text-sm w-fit">{t.nav.about}</Link>
          <Link to={to("/read")} className="link-elegant text-foreground/80 text-sm w-fit">{t.footer.readComic}</Link>
          <Link to={to("/gallery")} className="link-elegant text-foreground/80 text-sm w-fit">{t.nav.gallery}</Link>
          <Link to={to("/blog")} className="link-elegant text-foreground/80 text-sm w-fit">{t.nav.blog}</Link>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{t.footer.follow}</span>
          {SOCIALS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="group w-fit leading-tight">
              <span className="block text-[0.6rem] tracking-luxury uppercase font-sans text-foreground/40">{s.platform}</span>
              <span className="link-elegant text-foreground/80 text-sm">{s.short}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex justify-between items-center text-xs text-muted-foreground font-sans tracking-refined">
          <span>© {new Date().getFullYear()} Noir Dea · {t.footer.by}</span>
          <span className="text-gold/70">— Vol. I —</span>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { useLang } from "@/i18n";
import { SOCIALS, asset } from "@/config";
import { SocialIcon } from "@/components/SocialIcon";

export function SiteFooter() {
  const { t, to } = useLang();
  return (
    <footer className="border-t border-border mt-6 md:mt-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-10 md:py-14 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
        <div className="col-span-2 md:col-span-1">
          <Link to={to("/")} aria-label="Noir Dea" className="block w-52 md:w-60 aspect-[854/234] bg-foreground/90 hover:bg-gold transition-colors"
            style={{ WebkitMask: `url(${asset("brand/logo-dea-horizontal.svg")}) center / contain no-repeat`, mask: `url(${asset("brand/logo-dea-horizontal.svg")}) center / contain no-repeat` }} />
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{t.footer.explore}</span>
          <Link to={to("/about")} className="link-elegant text-foreground/80 text-base w-fit">{t.nav.about}</Link>
          <Link to={to("/read")} className="link-elegant text-foreground/80 text-base w-fit">{t.footer.readComic}</Link>
          <Link to={to("/gallery")} className="link-elegant text-foreground/80 text-base w-fit">{t.nav.gallery}</Link>
          <Link to={to("/stories")} className="link-elegant text-foreground/80 text-base w-fit">{t.nav.stories}</Link>
          <Link to={to("/blog")} className="link-elegant text-foreground/80 text-base w-fit">{t.nav.blog}</Link>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{t.footer.follow}</span>
          {SOCIALS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 text-foreground/80 hover:text-gold transition-colors text-base w-fit">
              <SocialIcon name={s.label} className="w-[18px] h-[18px] text-gold/80 group-hover:text-gold shrink-0" />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-6 flex justify-between items-center gap-4 text-xs text-muted-foreground font-sans tracking-refined">
          <span>© {new Date().getFullYear()} Noir Dea · {t.footer.by}</span>
          <span className="text-gold/70 whitespace-nowrap shrink-0">— Vol. I —</span>
        </div>
      </div>
    </footer>
  );
}

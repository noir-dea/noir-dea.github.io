import { Link } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { prologue, pageFiles } from "@/content/comic";
import { WEBTOON_URL, asset } from "@/config";

export default function ComicPage() {
  const { t, to, lang } = useLang();
  const c = t.comic;
  useTitle(t.meta.read);
  const count = pageFiles(prologue, lang).files.length;

  return (
    <div className="pt-28 pb-4">
      <section className="px-6 md:px-12 pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{c.eyebrow}</span>
          <h1 className="font-display text-6xl md:text-8xl mt-6 leading-none">{c.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{c.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-10 md:py-14">
        <Link
          to={to("/read/prologue")}
          className="chapter-card group relative block overflow-hidden border-y border-border"
        >
          {/* Cover art, fading in from the dark */}
          <div aria-hidden className="absolute inset-0">
            <img
              src={asset("comic/prologue/cover.jpg")}
              alt=""
              className="absolute inset-x-0 bottom-0 w-full h-[78%] md:h-full object-cover object-[50%_75%] opacity-55 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] md:left-auto md:w-[62%]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background md:bg-gradient-to-r md:from-background md:via-background/70 md:to-background/10" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
          </div>

          <div className="relative px-1 md:px-10 py-8 md:py-14 md:max-w-[62%]">
            <div className="flex items-start gap-5 md:gap-8">
              <span className="font-display text-7xl md:text-8xl leading-[0.8] text-gold">{c.prologueNumber}</span>
              <span className="pt-1">
                <span className="block font-display text-3xl md:text-4xl leading-tight">{c.prologueTitle}</span>
                <span className="block text-[0.7rem] tracking-luxury uppercase text-gold font-sans mt-2">{c.prologueMeta}</span>
              </span>
            </div>
            <p className="font-serif italic text-lg md:text-xl leading-relaxed text-foreground/85 mt-6 max-w-md">{c.prologueSynopsis}</p>
            <div className="h-28 md:h-20" />
            <div className="flex items-center justify-between gap-4 py-3 border-b border-gold/40 group-hover:border-gold transition-colors max-w-md">
              <span className="font-serif text-lg text-gold group-hover:text-foreground transition-colors">{c.readPrologue} →</span>
              {count > 0 && (
                <span className="text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50">{count} {c.pages}</span>
              )}
            </div>
          </div>
        </Link>

        <div className="mt-12 text-center">
          <p className="font-serif italic text-lg text-foreground/75">{c.webtoonText}</p>
          <a href={WEBTOON_URL} target="_blank" rel="noopener noreferrer" className="btn-noir mt-8">{c.webtoonCta}</a>
        </div>
      </div>
    </div>
  );
}

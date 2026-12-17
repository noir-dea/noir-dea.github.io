import { Link } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { prologue, pageFiles } from "@/content/comic";
import { WEBTOON_URL } from "@/config";

export default function ComicPage() {
  const { t, to, lang } = useLang();
  const c = t.comic;
  useTitle(t.meta.read);
  const count = pageFiles(prologue, lang).files.length;

  return (
    <div className="pt-32 pb-12">
      <section className="px-6 md:px-12 pb-16 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{c.eyebrow}</span>
          <h1 className="font-display text-6xl md:text-8xl mt-6 leading-none">{c.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{c.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-20">
        <ol>
          <li className="border-t border-b border-border">
            <div className="py-8 md:py-10 flex items-start gap-6 md:gap-12">
              <span className="font-display text-3xl md:text-5xl text-gold/80 w-16 md:w-24 shrink-0">{c.prologueNumber}</span>
              <span className="flex-1">
                <span className="block font-display text-2xl md:text-4xl">{c.prologueTitle}</span>
                <span className="block text-[0.7rem] tracking-luxury uppercase text-foreground/50 font-sans mt-2">{c.prologueMeta}</span>
              </span>
            </div>
            <div className="pb-10 md:pl-[calc(6rem+3rem)] grid md:grid-cols-2 gap-10">
              <p className="text-foreground/80 italic text-lg leading-relaxed">{c.prologueSynopsis}</p>
              <ul className="space-y-3">
                <li>
                  <Link
                    to={to("/read/prologue")}
                    className="flex items-center justify-between gap-4 py-3 border-b border-border/60 group hover:border-gold transition-colors"
                  >
                    <span className="font-serif text-lg text-foreground/85 group-hover:text-gold transition-colors">{c.readPrologue} →</span>
                    {count > 0 && (
                      <span className="text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/40">{count} {c.pages}</span>
                    )}
                  </Link>
                </li>
              </ul>
            </div>
          </li>
        </ol>

        <div className="mt-20 text-center">
          <p className="font-serif italic text-lg text-foreground/75">{c.webtoonText}</p>
          <a href={WEBTOON_URL} target="_blank" rel="noopener noreferrer" className="btn-noir mt-8">{c.webtoonCta}</a>
          <p className="font-serif italic text-foreground/50 mt-14">{c.footnote}</p>
        </div>
      </div>
    </div>
  );
}

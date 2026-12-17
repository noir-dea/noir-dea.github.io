import { Link } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { prologue, pageFiles } from "@/content/comic";
import { WEBTOON_URL, asset } from "@/config";
import { BackToTop } from "@/components/BackToTop";

export default function ReaderPage() {
  const { t, to, lang } = useLang();
  const r = t.reader;
  useTitle(t.meta.prologue);
  const { files, fallback } = pageFiles(prologue, lang);

  return (
    <div className="pt-28 pb-8 min-h-screen">
      <div className="max-w-[800px] mx-auto px-6">
        <Link to={to("/read")} className="link-elegant text-[0.7rem] tracking-luxury uppercase font-sans text-gold">
          {r.back}
        </Link>
        <div className="mt-8 text-center">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold/80 font-sans">{r.eyebrow}</span>
          <h1 className="font-display text-5xl md:text-7xl mt-4 leading-tight">{r.title}</h1>
          <div className="gold-rule w-24 mt-6 mx-auto" />
          <p className="font-serif italic text-lg text-foreground/70 mt-8 max-w-xl mx-auto">{t.comic.prologueSynopsis}</p>
        </div>
        {fallback && files.length > 0 && (
          <p className="mt-10 text-center text-sm font-sans text-gold/80 border border-gold/30 px-4 py-3">{r.fallback}</p>
        )}
      </div>

      {/* Webtoon-style vertical strip: pages stacked with no gaps */}
      <article className="mt-10 max-w-[800px] mx-auto">
        {files.length === 0 ? (
          <div className="mx-6 border border-border py-24 text-center font-serif italic text-foreground/60">{r.empty}</div>
        ) : (
          files.map((src, i) => (
            <img
              key={src}
              src={asset(src)}
              alt={`${r.title} — ${r.page} ${i + 1}`}
              className="block w-full h-auto select-none"
              loading={i < 2 ? "eager" : "lazy"}
              draggable={false}
            />
          ))
        )}
      </article>

      <div className="max-w-[800px] mx-auto px-6 mt-10 text-center border-t border-border pt-8">
        <p className="text-foreground/50 italic font-serif text-lg">{r.end}</p>
        <a href={WEBTOON_URL} target="_blank" rel="noopener noreferrer" className="btn-noir mt-8">{r.next}</a>
      </div>
      <BackToTop label={r.toTop} />
    </div>
  );
}

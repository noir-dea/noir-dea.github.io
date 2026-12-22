import ReaderActions from "@/components/ReaderActions";
import NotifyForm from "@/components/NotifyForm";
import { Link, useParams } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { units, pageFiles } from "@/content/comic";
import { WEBTOON_URL, asset } from "@/config";
import { BackToTop } from "@/components/BackToTop";

export default function ReaderPage() {
  const { chapterId, partId } = useParams();
  const { t, to, lang } = useLang();
  const r = t.reader;
  const c = t.comic;

  const path = partId ? `/read/${chapterId}/${partId}` : `/read/${chapterId}`;
  const idx = units.findIndex((u) => u.path === path);
  const unit = units[idx];
  const txt = unit ? c.chapters[unit.chapter.key] : null;
  const partLabel = unit?.part ? `${c.part} ${unit.partIndex! + 1}` : null;
  useTitle(txt ? `${txt.title}${partLabel ? ` · ${partLabel}` : ""} — Noir Dea` : t.meta.read);

  if (!unit || !txt) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="font-serif italic text-xl text-foreground/60">{t.notFound.title}</p>
        <Link to={to("/read")} className="btn-noir mt-10">{r.back}</Link>
      </div>
    );
  }

  const { files, fallback } = pageFiles(unit, lang);
  const prev = units[idx - 1];
  const next = units[idx + 1];
  const nextIsNewChapter = next && next.chapter.id !== unit.chapter.id;
  const prevIsSameChapter = prev && prev.chapter.id === unit.chapter.id;

  return (
    <div className="pt-28 pb-8 min-h-screen">
      <div className="max-w-[800px] mx-auto px-6">
        <Link to={to("/read")} className="link-elegant text-[0.7rem] tracking-luxury uppercase font-sans text-gold">
          {r.back}
        </Link>
        <div className="mt-8 text-center">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold/80 font-sans">{txt.meta}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-4 leading-[1.05]">{txt.title}</h1>
          {partLabel && <p className="font-display text-2xl md:text-3xl text-gold mt-2">{partLabel}</p>}
          <div className="gold-rule w-24 mt-6 mx-auto" />
          {(!unit.part || unit.partIndex === 0) && (
            <p className="font-serif italic text-lg text-foreground/70 mt-8 max-w-xl mx-auto">{txt.synopsis}</p>
          )}
        </div>
        {fallback && (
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
              alt={`${txt.title}${partLabel ? `, ${partLabel}` : ""} — ${r.page} ${i + 1}`}
              className="block w-full h-auto select-none"
              loading={i < 2 ? "eager" : "lazy"}
              draggable={false}
            />
          ))
        )}
      </article>

      <div className="max-w-[800px] mx-auto px-6 mt-10 border-t border-border pt-8">
        {next ? (
          <div className="flex items-center justify-between gap-4">
            {prevIsSameChapter ? (
              <Link to={to(prev.path)} className="link-elegant text-[0.64rem] md:text-[0.72rem] tracking-[0.2em] md:tracking-luxury uppercase font-sans text-foreground/70">{r.prevPart}</Link>
            ) : <span />}
            <Link to={to(next.path)} className="btn-noir">{nextIsNewChapter ? r.nextChapter : r.nextPart}</Link>
          </div>
        ) : (
          <div>
            {/* last part: "previous part" on the left, "to be continued" on the right, one line */}
            <div className={`flex items-center gap-4 ${prevIsSameChapter ? "justify-between" : "justify-center"}`}>
              {prevIsSameChapter && (
                <Link to={to(prev.path)} className="link-elegant text-[0.64rem] md:text-[0.72rem] tracking-[0.2em] md:tracking-luxury uppercase font-sans text-foreground/70">{r.prevPart}</Link>
              )}
              <p className="text-foreground/50 italic font-serif text-lg">{r.end}</p>
            </div>
          </div>
        )}
      </div>
      {/* discuss and support, after every part; wider than the reading column */}
      <ReaderActions className="mt-8 px-6 max-w-[1100px] mx-auto" />
      {!next && <div className="px-6 max-w-[800px] mx-auto"><NotifyForm className="mt-12" /></div>}
      <BackToTop label={r.toTop} />
    </div>
  );
}

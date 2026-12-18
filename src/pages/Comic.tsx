import { Link, useNavigate } from "react-router-dom";
import ReadCtas from "@/components/ReadCtas";
import NotifyForm from "@/components/NotifyForm";
import { useLang, useTitle } from "@/i18n";
import { chapters, units, pageCount, type Chapter } from "@/content/comic";
import { WEBTOON_URL, asset } from "@/config";

function ReadRow({ to, label, pages }: { to: string; label: string; pages?: string }) {
  return (
    <Link to={to} className="flex items-center justify-between gap-4 py-3 border-b border-gold/40 hover:border-gold transition-colors group/link">
      <span className="font-serif text-lg text-gold group-hover/link:text-foreground transition-colors">{label} →</span>
      {pages && <span className="text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50 shrink-0">{pages}</span>}
    </Link>
  );
}

function ChapterCard({ chapter }: { chapter: Chapter }) {
  const { t, to, lang } = useLang();
  const c = t.comic;
  const txt = c.chapters[chapter.key];
  const chapterUnits = units.filter((u) => u.chapter.id === chapter.id);
  const navigate = useNavigate();
  // Single-part chapters (prologue): the whole card opens the reader. Multi-part chapters: only the part links.
  const whole = !chapter.parts;

  return (
    <div
      className={`chapter-card group relative block overflow-hidden border-b border-border -mx-6 md:-mx-10 ${whole ? "cursor-pointer" : ""}`}
      onClick={whole ? (e) => { if (!(e.target as HTMLElement).closest("a")) navigate(to(chapterUnits[0].path)); } : undefined}
    >
      {chapter.coverSide ? (
        <>
          {/* desktop: full-width background, flower on the right, clear of the text */}
          <img
            aria-hidden
            src={asset(chapter.cover.replace(".jpg", "-wide.jpg"))}
            alt=""
            className="chapter-cover hidden md:block absolute inset-0 w-full h-full object-cover object-right opacity-70"
            loading="lazy"
          />
          <div aria-hidden className="hidden md:block absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent" />
        </>
      ) : (
        <img
          aria-hidden
          src={asset(chapter.cover)}
          alt=""
          className="chapter-cover absolute inset-0 w-full h-full object-cover object-[50%_70%] opacity-60 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      )}
      <div className="relative px-6 md:px-10 py-7 md:py-10">
        <div className="flex items-start gap-5 md:gap-8">
          <span className="font-display text-7xl md:text-8xl leading-[0.8] text-gold inline-block w-[0.55em] shrink-0">{chapter.number}</span>
          <span className="pt-1">
            <span className="block font-display text-3xl md:text-4xl leading-[1.05]">{txt.title}</span>
            <span className="block text-[0.7rem] tracking-luxury uppercase text-gold font-sans mt-2">{txt.meta}</span>
          </span>
        </div>
        <p className="font-serif italic text-lg md:text-xl leading-relaxed text-foreground/85 mt-5 max-w-md">{txt.synopsis}</p>
        <div className="h-10 md:h-12" />

        {chapter.parts ? (
          <div className="max-w-2xl md:max-w-[52%]">
            <div className="grid md:grid-cols-2 gap-x-10">
              {chapterUnits.map((u) => (
                <ReadRow key={u.path} to={to(u.path)} label={`${c.part} ${u.partIndex! + 1}`} />
              ))}
            </div>
            {chapter.ongoing && <p className="mt-4 font-serif italic text-foreground/55">{c.ongoing}</p>}
          </div>
        ) : (
          <div className="max-w-md">
            <ReadRow to={to(chapterUnits[0].path)} label={txt.read} />
          </div>
        )}
      </div>
      {chapter.coverSide && (
        /* mobile: cover strip under the text, so the title stays at the top of the block */
        <img
          aria-hidden
          src={asset(chapter.cover)}
          alt=""
          className="cover-side md:hidden relative block w-full h-44 -mt-6 object-cover object-[70%_60%] opacity-75"
          loading="lazy"
        />
      )}
    </div>
  );
}

export default function ComicPage() {
  const { t } = useLang();
  const c = t.comic;
  useTitle(t.meta.read);

  return (
    <div className="pt-28 pb-4">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{c.eyebrow}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-6 leading-none">{c.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{c.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-10 md:py-14">
        <div className="border-t border-border -mx-6 md:-mx-10" />
        {chapters.map((ch) => (
          <ChapterCard key={ch.id} chapter={ch} />
        ))}

        <div className="mt-12 text-center">
          <p className="font-serif italic text-lg text-foreground/75">{c.webtoonText}</p>
          <ReadCtas className="mt-8" />
          <NotifyForm className="mt-12 max-w-[800px] mx-auto" />
        </div>
      </div>
    </div>
  );
}

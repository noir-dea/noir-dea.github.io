import { useEffect, useState } from "react";
import { useLang, useTitle, type Lang } from "@/i18n";
import { asset } from "@/config";
import { Link } from "react-router-dom";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 mt-6">
      {items.map((it) => {
        const m = it.match(/^([^\s.:]{2,20})\. (.*)$/);
        const d = !m ? it.match(/^(.{3,45}?) — (.*)$/) : null;
        return (
          <li key={it} className="flex gap-3">
            <span aria-hidden className="text-gold mt-[0.15em] shrink-0">✦</span>
            <span>{m ? <><span className="text-gold">{m[1]}.</span> {m[2]}</> : d ? <><span className="text-gold">{d[1]}</span> — {d[2]}</> : it}</span>
          </li>
        );
      })}
    </ul>
  );
}

const sectionIds = ["author", "comic", "world", "characters", "case"] as const;
// Character sheets live in public/characters/<lang>/<file>.jpg.
// Add a language to `langs` once its sheet is uploaded; others fall back to Russian.
const characterSheets = [
  { file: "kassandra.jpg", langs: ["ru", "en"] as Lang[] },
  { file: "vincente.jpg", langs: ["ru", "en"] as Lang[] },
];
const sheetSrc = (i: number, lang: Lang) =>
  asset(`characters/${characterSheets[i].langs.includes(lang) ? lang : "ru"}/${characterSheets[i].file}`);

export default function AboutPage() {
  const { t, lang, to } = useLang();
  const a = t.about;
  useTitle(t.meta.about);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="pt-28">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{a.eyebrow}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-6 leading-none">{a.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{a.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 md:gap-12 py-8 md:py-16">
        <aside className="md:col-span-3">
          <div className="md:sticky md:top-32 space-y-2 md:space-y-3">
            <span className="block mb-3 md:mb-4 text-[0.65rem] tracking-luxury uppercase text-gold/80 font-sans">{a.index}</span>
            {sectionIds.map((id, i) => (
              <a key={id} href={`#${id}`} className="block link-elegant font-serif text-base text-foreground/80">
                <span className="inline-block w-7 text-gold/60 font-sans text-xs">0{i + 1}</span>
                {a.sections[id]}
              </a>
            ))}
          </div>
        </aside>

        <div className="md:col-span-9 space-y-10 md:space-y-20">
<article id="author" className="scroll-mt-32 relative">
            <div aria-hidden className="author-photo relative -mx-6 h-[400px] sm:h-[460px] md:absolute md:mx-0 md:right-0 md:-top-6 md:h-[calc(100%+3rem)] md:w-[48%]">
              <img src={asset("about/author.jpg")} alt="" className="w-full h-full object-cover object-[50%_22%] opacity-85 saturate-[.7] contrast-[1.05]" loading="lazy" />
            </div>
            <div className="relative -mt-24 md:mt-0 md:max-w-[54%] md:min-h-[420px]">
              <h2 className="font-display text-3xl md:text-4xl">{a.sections.author}</h2>
              <div className="gold-rule w-24 mt-4 mb-6" />
              <div className="space-y-4 text-base md:text-xl text-foreground/85 leading-relaxed">
                {a.authorP.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="text-base md:text-lg text-foreground/60 leading-relaxed"><Bullets items={a.authorList} /></div>
            </div>
          </article>

          <article id="comic" className="scroll-mt-32">
            <h2 className="font-display text-3xl md:text-4xl">{a.sections.comic}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="space-y-4 text-base md:text-xl text-foreground/85 leading-relaxed">
              {a.comicP.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="text-base md:text-lg text-foreground/60 leading-relaxed"><Bullets items={a.comicList} /></div>
          </article>

          <article id="world" className="scroll-mt-32">
            <div className="relative overflow-hidden border-y border-border -mx-6 md:-mx-10">
              <img
                aria-hidden
                src={asset("about/map.jpg")}
                alt=""
                className="map-fade absolute inset-0 w-full h-full object-cover object-center opacity-[0.12] md:inset-auto md:right-0 md:top-0 md:w-auto md:max-w-[60%] md:object-left md:opacity-55"
                loading="lazy"
              />
              <div className="relative px-6 md:px-10 py-8 md:py-12">
                <h2 className="font-display text-3xl md:text-4xl">{a.sections.world}</h2>
                <div className="gold-rule w-24 mt-4 mb-6" />
                <div className="space-y-4 text-base md:text-xl text-foreground/85 leading-relaxed max-w-md">
                  {a.worldP.map((p) => <p key={p}>{p}</p>)}
                </div>
                <div className="text-base md:text-lg text-foreground/60 leading-relaxed max-w-md"><Bullets items={a.worldList} /></div>
                <div className="h-8" />
                <button
                  type="button"
                  onClick={() => setOpen(-1)}
                  className="flex w-full items-center justify-between gap-4 py-3 border-b border-gold/40 hover:border-gold transition-colors max-w-md group/link text-left"
                >
                  <span className="font-serif text-lg text-gold group-hover/link:text-foreground transition-colors">{a.mapOpen} →</span>
                </button>
              </div>
            </div>
          </article>

          <article id="characters" className="scroll-mt-32">
            <h2 className="font-display text-3xl md:text-4xl">{a.sections.characters}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="grid sm:grid-cols-2 gap-8 mt-8">
              {a.characters.map((c, i) => (
                <figure key={c.name} className="group">
                  <button type="button" onClick={() => setOpen(i)} className="gallery-card block w-full aspect-[1283/1600] mb-5 cursor-zoom-in">
                    <img src={sheetSrc(i, lang)} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                  </button>
                  <figcaption>
                    <div className="text-[0.65rem] tracking-luxury uppercase text-gold/80 font-sans">{c.role}</div>
                    <div className="font-display text-2xl mt-2">{c.name}</div>
                    <p className="font-serif text-base md:text-lg text-foreground/75 italic mt-2 leading-relaxed">{c.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>

          <article id="case" className="scroll-mt-32">
            <h2 className="font-display text-3xl md:text-4xl">{a.sections.case}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="space-y-4 text-base md:text-xl text-foreground/85 leading-relaxed">
              {a.caseP.map((p) => <p key={p}>{p}</p>)}
            </div>
            <Link to={to("/read")} className="btn-noir mt-10">{t.home.cta}</Link>
          </article>
        </div>
      </div>
      {open !== null && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 lightbox-in"
          onClick={() => setOpen(null)}
        >
          <button className="absolute top-5 right-6 text-gold text-3xl font-display" aria-label={t.gallery.close} onClick={() => setOpen(null)}>×</button>
          <img
            src={open === -1 ? asset("about/map.jpg") : sheetSrc(open, lang)}
            alt={open === -1 ? a.mapAlt : a.characters[open].name}
            className="max-h-[90vh] w-auto max-w-full shadow-[var(--shadow-elegant)]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

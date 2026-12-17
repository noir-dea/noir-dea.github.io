import { useLang, useTitle } from "@/i18n";
import { asset } from "@/config";

const sectionIds = ["author", "comic", "world", "characters"] as const;
const characterImages = [
  { src: "gallery/are-you-listening.jpg", pos: "60% 25%" },
  { src: "gallery/accidental-coffee.jpg", pos: "35% 15%" },
];

export default function AboutPage() {
  const { t } = useLang();
  const a = t.about;
  useTitle(t.meta.about);

  return (
    <div className="pt-28">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{a.eyebrow}</span>
          <h1 className="font-display text-6xl md:text-8xl mt-6 leading-none">{a.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{a.subtitle}</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-8 md:gap-12 py-10 md:py-16">
        <aside className="md:col-span-3">
          <div className="md:sticky md:top-32 space-y-3">
            <span className="text-[0.65rem] tracking-luxury uppercase text-gold/80 font-sans">{a.index}</span>
            {sectionIds.map((id, i) => (
              <a key={id} href={`#${id}`} className="block link-elegant font-serif text-base text-foreground/80">
                <span className="text-gold/60 mr-3 font-sans text-xs">0{i + 1}</span>
                {a.sections[id]}
              </a>
            ))}
          </div>
        </aside>

        <div className="md:col-span-9 space-y-14 md:space-y-20">
          <article id="author" className="scroll-mt-32">
            <h2 className="font-display text-4xl md:text-5xl">{a.sections.author}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="space-y-4 text-lg text-foreground/85 leading-relaxed">
              {a.authorP.map((p) => <p key={p}>{p}</p>)}
            </div>
          </article>

          <article id="comic" className="scroll-mt-32">
            <h2 className="font-display text-4xl md:text-5xl">{a.sections.comic}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="space-y-4 text-lg text-foreground/85 leading-relaxed">
              {a.comicP.map((p) => <p key={p}>{p}</p>)}
            </div>
          </article>

          <article id="world" className="scroll-mt-32">
            <h2 className="font-display text-4xl md:text-5xl">{a.sections.world}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="grid md:grid-cols-2 gap-8">
              {a.worldP.map((p) => <p key={p} className="text-lg text-foreground/85 leading-relaxed">{p}</p>)}
            </div>
          </article>

          <article id="characters" className="scroll-mt-32">
            <h2 className="font-display text-4xl md:text-5xl">{a.sections.characters}</h2>
            <div className="gold-rule w-24 mt-4 mb-6" />
            <div className="grid sm:grid-cols-2 gap-8 mt-8">
              {a.characters.map((c, i) => (
                <figure key={c.name} className="group">
                  <div className="gallery-card aspect-[3/4] mb-5">
                    <img src={asset(characterImages[i].src)} alt={c.name} className="w-full h-full object-cover" style={{ objectPosition: characterImages[i].pos }} loading="lazy" />
                  </div>
                  <figcaption>
                    <div className="text-[0.65rem] tracking-luxury uppercase text-gold/80 font-sans">{c.role}</div>
                    <div className="font-display text-2xl mt-2">{c.name}</div>
                    <p className="text-sm text-foreground/65 italic mt-2 leading-relaxed">{c.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

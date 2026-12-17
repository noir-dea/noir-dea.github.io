import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useLang, useTitle } from "@/i18n";
import { posts, pick, formatDate } from "@/content/blog";
import { asset } from "@/config";

export default function BlogPage() {
  const { t, to, lang } = useLang();
  const b = t.blog;
  useTitle(t.meta.blog);
  const [tag, setTag] = useState<string | null>(null);

  const items = useMemo(() => posts.map((p) => ({ p, ...pick(p, lang) })), [lang]);
  const tags = useMemo(() => [...new Set(items.flatMap((i) => i.v.tags))], [items]);
  const visible = tag ? items.filter((i) => i.v.tags.includes(tag)) : items;

  return (
    <div className="pt-28">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{b.eyebrow}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-6 leading-none">{b.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{b.subtitle}</p>

          {tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {[null, ...tags].map((tg) => (
                <button
                  key={tg ?? "all"}
                  onClick={() => setTag(tg)}
                  className={`px-5 py-2 text-[0.7rem] tracking-luxury uppercase font-sans border transition-all duration-500 ${
                    tag === tg ? "border-gold text-charcoal bg-gold" : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold"
                  }`}
                >
                  {tg ?? b.all}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {visible.length === 0 ? (
            <p className="py-14 text-center font-serif italic text-xl text-foreground/60">{b.empty}</p>
          ) : (
            <ul>
              {visible.map(({ p, v, fallback }) => (
                <li key={p.slug} id={`post-${p.slug}`} className="scroll-mt-28 mb-5 md:mb-6 border border-gold/15 bg-white/[0.035]">
                  <Link to={to(`/blog/${p.slug}`)} className="group grid md:grid-cols-12 gap-4 md:gap-8 p-4 md:p-6">
                    <div className="md:hidden -mb-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50">
                      <span>{formatDate(v.date, lang)}</span>
                      {v.tags.map((tg) => <span key={tg} className="text-gold/80">{tg}</span>)}
                      {fallback && <span className="border border-gold/40 text-gold px-2 py-0.5">{b.onlyIn}</span>}
                    </div>
                    {v.cover && (
                      <div className="md:col-span-4 gallery-card aspect-[4/3]">
                        <img src={asset(`blog/${v.cover}`)} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    )}
                    <div className={v.cover ? "md:col-span-8" : "md:col-span-12"}>
                      <div className="hidden md:flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50 mb-3">
                        <span>{formatDate(v.date, lang)}</span>
                        {v.tags.map((tg) => <span key={tg} className="text-gold/80">{tg}</span>)}
                        {fallback && <span className="border border-gold/40 text-gold px-2 py-0.5">{b.onlyIn}</span>}
                      </div>
                      <h2 className="font-display text-2xl md:text-4xl group-hover:text-gold transition-colors">{v.title}</h2>
                      <p className="font-serif text-lg text-foreground/70 mt-3 leading-relaxed max-md:line-clamp-3">{v.excerpt}</p>
                      <span className="inline-block mt-4 text-[0.7rem] tracking-luxury uppercase font-sans text-gold">{b.readMore}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

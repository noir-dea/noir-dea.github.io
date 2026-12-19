import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useLang, useTitle } from "@/i18n";
import { posts, pick, formatDate } from "@/content/blog";
import { asset, thumb } from "@/config";

export default function BlogPage({ section = "blog" }: { section?: "blog" | "stories" }) {
  const { t, to, lang } = useLang();
  const stories = section === "stories";
  const b = stories ? { ...t.blog, ...t.stories } : t.blog;
  useTitle(stories ? t.meta.stories : t.meta.blog);
  const saved = useMemo(() => {
    try { return JSON.parse(sessionStorage.getItem(`${section}Filter`) || "{}"); } catch { return {}; }
  }, []);
  const [tagState, setTag] = useState<string | null>(saved.tag ?? null);
  const tag = stories ? null : tagState;
  const [dayState, setDay] = useState<string | null>(saved.day ?? null);
  const day = stories ? null : dayState;
  const [open, setOpen] = useState<"tags" | "cal" | null>(saved.open ?? null);
  useEffect(() => {
    try { sessionStorage.setItem(`${section}Filter`, JSON.stringify({ tag: tagState, day, open })); } catch {}
  }, [tagState, day, open]);
  const rememberScroll = () => {
    try { sessionStorage.setItem(`${section}Scroll`, String(window.scrollY)); } catch {}
  };

  const items = useMemo(
    () => posts.map((p) => ({ p, ...pick(p, lang) })).filter((i) => i.v.tags.some((tg) => tg.toLowerCase() === "stories") === stories),
    [lang, stories],
  );
  const tags = useMemo(() => [...new Set(items.flatMap((i) => i.v.tags))], [items]);
  const visible = items.filter((i) => (!tag || i.v.tags.includes(tag)) && (!day || i.v.date === day));
  const toggle = (k: "tags" | "cal") => setOpen((o) => (o === k ? null : k));
  const btn = (on: boolean) =>
    `px-4 py-2 text-[0.7rem] tracking-luxury uppercase font-sans border transition-all duration-500 ${
      on ? "border-gold text-gold" : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold"
    }`;

  return (
    <div className="pt-28">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{b.eyebrow}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-6 leading-none">{b.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{b.subtitle}</p>

          {!stories && items.length > 0 && (
            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-2">
                {!stories && tags.length > 0 && (
                  <button onClick={() => toggle("tags")} className={btn(open === "tags")} aria-expanded={open === "tags"}>
                    {b.tags} <span className={`inline-block transition-transform ${open === "tags" ? "rotate-180" : ""}`}>▾</span>
                  </button>
                )}
                <button onClick={() => toggle("cal")} className={btn(open === "cal")} aria-expanded={open === "cal"}>
                  {b.calendar} <span className={`inline-block transition-transform ${open === "cal" ? "rotate-180" : ""}`}>▾</span>
                </button>
                {tag && (
                  <button onClick={() => setTag(null)} className="px-3 py-2 text-[0.7rem] tracking-luxury uppercase font-sans bg-gold text-charcoal border border-gold">
                    {b.tagNames[tag] ?? tag} ×
                  </button>
                )}
                {day && (
                  <button onClick={() => setDay(null)} className="px-3 py-2 text-[0.7rem] tracking-luxury uppercase font-sans bg-gold text-charcoal border border-gold">
                    {formatDate(day, lang)} ×
                  </button>
                )}
              </div>

              {!stories && open === "tags" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {[null, ...tags].map((tg) => (
                    <button
                      key={tg ?? "all"}
                      onClick={() => setTag(tg)}
                      className={`px-4 py-1.5 text-[0.65rem] tracking-luxury uppercase font-sans border transition-all duration-500 ${
                        tag === tg ? "border-gold text-charcoal bg-gold" : "border-border text-foreground/70 hover:border-gold/60 hover:text-gold"
                      }`}
                    >
                      {tg ? b.tagNames[tg] ?? tg : b.all}
                    </button>
                  ))}
                </div>
              )}

              {open === "cal" && (
                <Calendar
                  dates={new Set(items.map((i) => i.v.date))}
                  latest={items[0]?.v.date}
                  selected={day}
                  onPick={(d) => setDay((cur) => (cur === d ? null : d))}
                  lang={lang}
                />
              )}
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
                  <Link to={to(`/${section}/${p.slug}`)} onClick={rememberScroll} className="group grid md:grid-cols-12 gap-4 md:gap-8 p-4 md:p-6">
                    <div className="md:hidden -mb-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50">
                      <span>{formatDate(v.date, lang)}</span>
                      {!stories && v.tags.map((tg) => <span key={tg} className="text-gold/80">{b.tagNames[tg] ?? tg}</span>)}
                      {fallback && <span className="border border-gold/40 text-gold px-2 py-0.5">{b.onlyIn}</span>}
                    </div>
                    {v.cover && (
                      <div className="md:col-span-4 gallery-card aspect-[4/3]">
                        <img src={thumb(`blog/${v.cover}`)} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    )}
                    <div className={v.cover ? "md:col-span-8" : "md:col-span-12"}>
                      <div className="hidden md:flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50 mb-3">
                        <span>{formatDate(v.date, lang)}</span>
                        {!stories && v.tags.map((tg) => <span key={tg} className="text-gold/80">{b.tagNames[tg] ?? tg}</span>)}
                        {fallback && <span className="border border-gold/40 text-gold px-2 py-0.5">{b.onlyIn}</span>}
                      </div>
                      <h2 className="font-display text-2xl md:text-4xl group-hover:text-gold transition-colors">{v.title}</h2>
                      <p className="font-serif text-base md:text-lg text-foreground/70 mt-3 leading-relaxed max-md:line-clamp-3">{v.excerpt}</p>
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

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Calendar({ dates, latest, selected, onPick, lang }: {
  dates: Set<string>; latest?: string; selected: string | null; onPick: (d: string) => void; lang: string;
}) {
  const init = new Date((selected || latest || new Date().toISOString().slice(0, 10)) + "T00:00:00");
  const [ym, setYm] = useState({ y: init.getFullYear(), m: init.getMonth() });
  const locale = lang === "ru" ? "ru-RU" : "en-GB";
  const first = new Date(ym.y, ym.m, 1);
  const offset = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(ym.y, ym.m + 1, 0).getDate();
  const title = first.toLocaleDateString(locale, { month: "long", year: "numeric" });
  const wd = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: "short" }).slice(0, 2));
  const shift = (d: number) => setYm(({ y, m }) => { const n = new Date(y, m + d, 1); return { y: n.getFullYear(), m: n.getMonth() }; });
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];

  return (
    <div className="mt-4 w-full max-w-[320px] border border-border bg-white/[0.02] p-4">
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => shift(-1)} className="px-2 text-foreground/60 hover:text-gold" aria-label="prev">‹</button>
        <span className="text-[0.7rem] tracking-luxury uppercase font-sans text-foreground/80">{title}</span>
        <button onClick={() => shift(1)} className="px-2 text-foreground/60 hover:text-gold" aria-label="next">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {wd.map((w, i) => (
          <span key={i} className="text-[0.6rem] uppercase font-sans text-foreground/40 pb-1">{w}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const iso = `${ym.y}-${pad(ym.m + 1)}-${pad(d)}`;
          const has = dates.has(iso);
          const sel = selected === iso;
          return (
            <button
              key={i}
              disabled={!has}
              onClick={() => onPick(iso)}
              className={`mx-auto w-8 h-8 rounded-full text-xs font-sans flex items-center justify-center transition-colors ${
                sel ? "bg-gold text-charcoal" : has ? "border border-gold text-gold hover:bg-gold/20" : "text-foreground/35 cursor-default"
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

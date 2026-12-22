import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { posts, pick, formatDate } from "@/content/blog";
import { asset, display, hasLarger, thumb } from "@/config";

export default function PostPage({ section = "blog" }: { section?: "blog" | "stories" }) {
  const { slug } = useParams();
  const { t, to, lang } = useLang();
  const b = section === "stories" ? { ...t.blog, back: t.stories.back } : t.blog;
  const isStory = (p: (typeof posts)[number]) => pick(p, lang).v.tags.some((tg) => tg.toLowerCase() === "stories");
  const post = posts.find((p) => p.slug === slug);
  const picked = post ? pick(post, lang) : null;
  useTitle(picked ? `${picked.v.title} — Noir Dea` : t.meta.blog);
  const articleRef = useRef<HTMLElement>(null);
  const [zoom, setZoom] = useState<string | null>(null);

  // Images keep their own size. Ones shrunk to fit the column can be opened full size by click.
  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;
    const mark = () =>
      root.querySelectorAll<HTMLImageElement>("img.post-cover, .prose-noir img").forEach((img) => {
        if (img.complete && img.naturalWidth) img.classList.toggle("zoomable", img.hasAttribute("data-larger") || img.naturalWidth > img.clientWidth + 1);
      });
    const imgs = root.querySelectorAll<HTMLImageElement>("img");
    imgs.forEach((img) => img.addEventListener("load", mark));
    window.addEventListener("resize", mark);
    mark();
    return () => {
      imgs.forEach((img) => img.removeEventListener("load", mark));
      window.removeEventListener("resize", mark);
    };
  }, [slug, lang]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  const onArticleClick = (e: React.MouseEvent) => {
    const el = e.target as HTMLElement;
    if (el instanceof HTMLImageElement && el.classList.contains("zoomable")) setZoom(el.dataset.full || el.currentSrc || el.src);
  };

  if (!post || !picked) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="font-serif italic text-xl text-foreground/60">{t.notFound.title}</p>
        <Link to={to(`/${section}`)} className="btn-noir mt-10">{b.back}</Link>
      </div>
    );
  }
  const { v, fallback } = picked;
  // neighbours in the same section; posts are newest first
  const siblings = posts.filter((p) => isStory(p) === (section === "stories"));
  const at = siblings.findIndex((p) => p.slug === slug);
  const older = at >= 0 ? siblings[at + 1] : undefined;
  const newer = at > 0 ? siblings[at - 1] : undefined;
  // Resolve relative image paths in posts to /public/blog/
  // Images show a light copy; data-full points at the original, opened on click.
  const html = v.html
    .replace(/<img([^>]*?)src="(?!https?:|\/)([^"]+)"/g, (_, pre, f) => `<img${pre}src="${display(`blog/${f}`)}" data-full="${asset(`blog/${f}`)}"${hasLarger(`blog/${f}`) ? " data-larger" : ""}`)
    .replace(/(poster)="(?!https?:|\/)([^"]+)"/g, (_, a, f) => `${a}="${asset(`blog/${f}`)}"`);

  return (
    <div className="pt-28 pb-4">
      <article ref={articleRef} onClick={onArticleClick} className="max-w-[760px] mx-auto px-6">
        <Link to={`${to(`/${section}`)}#post-${slug}`} className="link-elegant text-[0.7rem] tracking-luxury uppercase font-sans text-gold">{b.back}</Link>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50">
          <span>{formatDate(v.date, lang)}</span>
          {section !== "stories" && !v.tags.some((tg) => tg.toLowerCase() === "stories") && v.tags.map((tg) => <span key={tg} className="text-gold/80">{b.tagNames[tg] ?? tg}</span>)}
        </div>
        <h1 className="font-display text-4xl md:text-5xl mt-4 leading-[1.05]">{v.title}</h1>
        <div className="gold-rule w-24 mt-6" />
        {fallback && <p className="mt-8 text-sm font-sans text-gold/80 border border-gold/30 px-4 py-3">{b.notTranslated}</p>}
        {v.cover && (
          <img src={display(`blog/${v.cover}`)} data-full={asset(`blog/${v.cover}`)} data-larger={hasLarger(`blog/${v.cover}`) ? "" : undefined} alt="" className="post-cover mt-10" />
        )}
        <div className="prose-noir mt-6" dangerouslySetInnerHTML={{ __html: html }} />
      </article>

      {(older || newer) && (
        <nav className="max-w-[760px] mx-auto px-6 mt-14 pt-8 border-t border-border grid sm:grid-cols-2 gap-4">
          {[older, newer].map((p, i) => {
            if (!p) return <span key={i} className="max-sm:hidden" />;
            const pv = pick(p, lang).v;
            const right = i === 1;
            return (
              <Link
                key={p.slug}
                to={to(`/${section}/${p.slug}`)}
                className={`group flex items-center gap-4 border border-border hover:border-gold/50 transition-colors p-3 ${right ? "sm:flex-row-reverse sm:text-right" : ""}`}
              >
                {pv.cover && <img src={thumb(`blog/${pv.cover}`)} alt="" loading="lazy" className="w-16 h-16 object-cover shrink-0" />}
                <div className="min-w-0">
                  <div className="text-[0.62rem] tracking-[0.2em] uppercase font-sans text-gold">{right ? b.newer : b.older}</div>
                  <div className="font-display text-lg leading-tight mt-1 line-clamp-2 group-hover:text-gold transition-colors">{pv.title}</div>
                </div>
              </Link>
            );
          })}
        </nav>
      )}
      <div className="text-center mt-8">
        <Link to={`${to(`/${section}`)}#post-${slug}`} className="link-elegant text-[0.7rem] tracking-luxury uppercase font-sans text-gold">{b.back}</Link>
      </div>
      {zoom && (
        <div className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 lightbox-in cursor-zoom-out" onClick={() => setZoom(null)}>
          <button className="absolute top-6 right-6 text-gold text-3xl font-display" aria-label="Close" onClick={() => setZoom(null)}>×</button>
          <img src={zoom} alt="" className="max-w-full max-h-full w-auto h-auto shadow-[var(--shadow-elegant)]" />
        </div>
      )}
    </div>
  );
}

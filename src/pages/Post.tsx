import { Link, useParams } from "react-router-dom";
import { useLang, useTitle } from "@/i18n";
import { posts, pick, formatDate } from "@/content/blog";
import { asset } from "@/config";

export default function PostPage() {
  const { slug } = useParams();
  const { t, to, lang } = useLang();
  const b = t.blog;
  const post = posts.find((p) => p.slug === slug);
  const picked = post ? pick(post, lang) : null;
  useTitle(picked ? `${picked.v.title} — Noir Dea` : t.meta.blog);

  if (!post || !picked) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="font-serif italic text-xl text-foreground/60">{t.notFound.title}</p>
        <Link to={to("/blog")} className="btn-noir mt-10">{b.back}</Link>
      </div>
    );
  }
  const { v, fallback } = picked;
  // Resolve relative image paths in posts to /public/blog/
  const html = v.html.replace(/(src|poster)="(?!https?:|\/)([^"]+)"/g, (_, a, f) => `${a}="${asset(`blog/${f}`)}"`);

  return (
    <div className="pt-28 pb-4">
      <article className="max-w-[760px] mx-auto px-6">
        <Link to={to("/blog")} className="link-elegant text-[0.7rem] tracking-luxury uppercase font-sans text-gold">{b.back}</Link>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.65rem] tracking-luxury uppercase font-sans text-foreground/50">
          <span>{formatDate(v.date, lang)}</span>
          {v.tags.map((tg) => <span key={tg} className="text-gold/80">{tg}</span>)}
        </div>
        <h1 className="font-display text-5xl md:text-6xl mt-4 leading-tight">{v.title}</h1>
        <div className="gold-rule w-24 mt-6" />
        {fallback && <p className="mt-8 text-sm font-sans text-gold/80 border border-gold/30 px-4 py-3">{b.notTranslated}</p>}
        {v.cover && (
          <div className="gallery-card mt-10">
            <img src={asset(`blog/${v.cover}`)} alt="" className="w-full h-auto block" />
          </div>
        )}
        <div className="prose-noir mt-8" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </div>
  );
}

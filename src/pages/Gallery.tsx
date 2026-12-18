import { useEffect, useState } from "react";
import { useLang, useTitle } from "@/i18n";
import { artworks, type Artwork } from "@/content/gallery";
import { asset, thumb } from "@/config";

export default function GalleryPage() {
  const { t } = useLang();
  const g = t.gallery;
  useTitle(t.meta.gallery);
  const [index, setIndex] = useState<number | null>(null);
  const current: Artwork | null = index === null ? null : artworks[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % artworks.length));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + artworks.length) % artworks.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  return (
    <div className="pt-28">
      <section className="pb-8 md:pb-12 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{g.eyebrow}</span>
          <h1 className="font-display text-4xl md:text-6xl mt-6 leading-none">{g.title}</h1>
          <p className="font-serif italic text-xl text-foreground/70 mt-6 max-w-2xl">{g.subtitle}</p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 columns-2 lg:columns-3 gap-3 md:gap-6">
          {artworks.map((item, i) => (
            <figure key={item.id} className="gallery-card mb-3 md:mb-6 break-inside-avoid cursor-zoom-in" onClick={() => setIndex(i)}>
              <img src={thumb(item.file)} alt={t.galleryTitles[item.id]} className="w-full h-auto block" loading="lazy" />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 z-10 translate-y-2 opacity-0 transition-all duration-500 [.gallery-card:hover_&]:translate-y-0 [.gallery-card:hover_&]:opacity-100">
                <div className="text-[0.6rem] tracking-luxury uppercase font-sans text-gold">{item.year}</div>
                <div className="font-display text-xl text-ivory mt-1">{t.galleryTitles[item.id]}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-6 md:p-12 lightbox-in"
          onClick={() => setIndex(null)}
        >
          <button className="absolute top-6 right-6 text-gold text-3xl font-display" aria-label={g.close} onClick={() => setIndex(null)}>
            ×
          </button>
          <figure className="max-w-5xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={asset(current.file)} alt={t.galleryTitles[current.id]} className="max-h-[82vh] w-auto mx-auto shadow-[var(--shadow-elegant)]" />
            <figcaption className="text-center mt-6">
              <div className="text-[0.65rem] tracking-luxury uppercase font-sans text-gold">{current.year}</div>
              <div className="font-display text-2xl mt-2">{t.galleryTitles[current.id]}</div>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

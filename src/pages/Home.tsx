import { useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-noir.jpg";
import { useLang, useTitle } from "@/i18n";
import { asset, thumb } from "@/config";
import { FogLogo } from "@/components/FogLogo";
import { animateScrollTo } from "@/lib/scroll";
import { artworks } from "@/content/gallery";
import { posts, pick, formatDate } from "@/content/blog";
import { units } from "@/content/comic";

function scrollToStory() {
  const el = document.getElementById("news") ?? document.getElementById("story");
  if (el) animateScrollTo(el.getBoundingClientRect().top + window.scrollY - 64);
}

export default function HomePage() {
  const { t, to, lang } = useLang();
  // six random artworks, picked once per page load
  const [randomArts] = useState(() => [...artworks].sort(() => Math.random() - 0.5).slice(0, 6));
  const latestStories = posts.map((p) => ({ p, ...pick(p, lang) })).filter((x) => x.v.tags.some((tg) => tg.toLowerCase() === "stories")).slice(0, 3);
  const h = t.home;
  useTitle(t.meta.siteTitle);
  // newest readable part: the last unit in reading order
  const latest = units[units.length - 1];
  const latestTitle = t.comic.chapters[latest.chapter.key].title;
  const latestPart = latest.part ? `${t.comic.part} ${latest.partIndex! + 1}` : null;
  const latestDate = latest.part?.date;

  return (
    <>
      {/* HERO */}
      <section className="relative hero-h min-h-[560px] md:min-h-[720px] w-full overflow-hidden vignette">
        <div className="absolute inset-0 drift">
          <img src={heroImg} alt="" className="w-full h-[110%] object-cover" width={1920} height={1080} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <div className="fade-in-slow">
            <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.volume}</span>
          </div>
          <h1 className="fade-up mt-4">
            <span className="sr-only">Noir Dea</span>
            <FogLogo className="mx-auto text-ivory w-[68vw] max-w-[300px] md:max-w-[400px] h-auto aspect-[1080/920]" />
          </h1>
          <div className="gold-rule w-40 mt-5 fade-in-slow" />
          <p className="fade-up font-serif italic text-lg md:text-2xl text-foreground/80 mt-4 max-w-xl text-balance" style={{ animationDelay: "0.3s" }}>
            {h.tagline}
          </p>
          <div className="mt-14 fade-up" style={{ animationDelay: "0.6s" }}>
            <Link to={to("/read")} className="btn-noir">
              {h.cta}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <button
          type="button"
          aria-label={h.scroll}
          onClick={scrollToStory}
          className="absolute z-20 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-gold/60 text-gold/70 hover:text-gold transition-colors fade-in-slow p-3"
          style={{ animationDelay: "1.2s" }}
        >
          <svg className="scroll-cue block overflow-visible" width="28" height="40" viewBox="0 0 28 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4 L14 12 L23 4" />
            <path d="M5 15 L14 23 L23 15" />
          </svg>
        </button>
      </section>

      {/* NEW: the latest part, one line under the first screen */}
      <Link
        id="news"
        to={to(latest.path)}
        className="group block scroll-mt-16 border-y border-gold/40 bg-card/40 hover:bg-card/70 transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-4 md:py-5 flex items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row md:items-baseline md:gap-6 min-w-0">
            <span className="text-[0.66rem] tracking-[0.2em] md:tracking-luxury uppercase text-gold font-sans whitespace-nowrap">
              {h.newEyebrow}{latestDate ? ` · ${formatDate(latestDate, lang)}` : ""}
            </span>
            <span className="font-display text-xl md:text-2xl mt-1 md:mt-0 truncate">
              {latestTitle}{latestPart ? `, ${latestPart.toLowerCase()}` : ""}
            </span>
          </div>
          <span className="shrink-0 font-serif text-lg text-gold group-hover:text-foreground transition-colors">{h.newRead}</span>
        </div>
      </Link>

      {/* STORY */}
      <section id="story" className="scroll-mt-16 relative overflow-hidden pt-16 pb-[3.25rem] md:py-32">
        <div className="relative">
        <div className="relative isolate max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 md:gap-12 items-start">
          {/* backdrop illustration, placed against the text exactly as in Aleoo's mockups */}
          <img aria-hidden src={asset("home/story-pair.jpg")} alt="" loading="lazy" className="story-bg" />
          <div className="md:col-span-4">
            <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.storyEyebrow}</span>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mt-6">
              {h.storyTitleA} <br /> {h.storyTitleB} <em className="text-gold not-italic font-display">{h.storyTitleEm}</em>.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-4 text-base md:text-xl leading-relaxed text-foreground/85 font-serif">
            <p className="first-letter:font-display first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-gold">
              {h.synopsis}
            </p>
            <p className="text-foreground/60 italic">{h.synopsisCoda}</p>
          </div>
        </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-[3.25rem] md:py-20 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex items-baseline justify-between gap-4 mb-6 md:mb-8">
            <h2 className="whitespace-nowrap text-[0.7rem] tracking-[0.2em] md:tracking-luxury uppercase text-gold font-sans">{h.platesEyebrow}</h2>
            {/* the "see all" link sits on the heading line */}
            <Link to={to("/gallery")} className="link-elegant whitespace-nowrap text-[0.7rem] md:text-[0.72rem] tracking-[0.2em] md:tracking-luxury uppercase font-sans text-foreground/80">{h.seeAll} →</Link>
          </div>

          {/* 2×2 on mobile, 3×2 on desktop, fading into the dark */}
          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
              {randomArts.map((a, i) => (
                <Link key={a.id} to={to("/gallery")} className={`block aspect-square overflow-hidden ${i >= 4 ? "hidden md:block" : ""}`}>
                  <img src={thumb(a.file)} alt={t.galleryTitles[a.id] ?? ""} className="w-full h-full object-cover" loading="lazy" />
                </Link>
              ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-background" />
          </div>
        </div>
      </section>

      {/* STORIES TEASER */}
      {latestStories.length > 0 && (
        <section className="py-[3.25rem] md:py-20 border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            <div className="flex items-baseline justify-between gap-4 mb-6 md:mb-8">
              <h2 className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.storiesEyebrow}</h2>
              {/* the "see all" link sits on the heading line */}
              <Link to={to("/stories")} className="link-elegant text-[0.7rem] md:text-[0.72rem] tracking-luxury uppercase font-sans text-foreground/80">{h.readAllStories} →</Link>
            </div>
            <div className="relative">
              <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-h-[40rem] md:max-h-none overflow-hidden">
                {latestStories.map(({ p, v }) => (
                  <Link key={p.slug} to={to(`/stories/${p.slug}`)} className="group flex flex-col border border-gold/15 bg-white/[0.035] p-5 md:p-6">
                    <h3 className="font-display text-xl md:text-2xl group-hover:text-gold transition-colors">{v.title}</h3>
                    <p className="font-serif text-base text-foreground/70 mt-3 leading-relaxed line-clamp-3">{v.excerpt}</p>
                    {v.cover && (
                      <div className="mt-5 aspect-[4/3] overflow-hidden">
                        <img src={thumb(`blog/${v.cover}`)} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                      </div>
                    )}
                  </Link>
                ))}
              </div>
              <div aria-hidden className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
            </div>
          </div>
        </section>
      )}

      {/* QUOTE / CTA */}
      <section className="pt-4 md:pt-6 pb-16 md:pb-24 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-display text-2xl md:text-4xl italic leading-snug text-foreground/90 text-balance">{h.quote}</p>
          <div className="gold-rule w-24 mx-auto mt-8" />
          <p className="text-[0.7rem] tracking-luxury uppercase text-gold/80 font-sans mt-6">{h.quoteSource}</p>
          <div className="mt-10">
            <Link to={to("/read")} className="btn-noir">{h.quoteCta}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

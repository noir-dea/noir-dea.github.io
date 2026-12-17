import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-noir.jpg";
import { useLang, useTitle } from "@/i18n";
import { asset } from "@/config";
import { Logo } from "@/components/Logo";
import { animateScrollTo } from "@/lib/scroll";
import { artworks } from "@/content/gallery";
import { posts, pick } from "@/content/blog";

const preview = [
  { id: "birthday", cls: "col-span-12 md:col-span-7 aspect-[4/3] md:aspect-auto md:h-[440px]", pos: "50% 55%" },
  { id: "do-not-cross", cls: "col-span-6 md:col-span-5 aspect-[3/4] md:aspect-auto md:h-[440px]", pos: "50% 30%" },
  { id: "accidental-coffee", cls: "col-span-6 md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]", pos: "30% 20%" },
  { id: "christmas", cls: "col-span-12 md:col-span-8 aspect-[16/10] md:aspect-auto md:h-[380px]", pos: "50% 20%" },
];

function scrollToStory() {
  const el = document.getElementById("story");
  if (el) animateScrollTo(el.getBoundingClientRect().top + window.scrollY - 64);
}

export default function HomePage() {
  const { t, to, lang } = useLang();
  const latestStories = posts.map((p) => ({ p, ...pick(p, lang) })).filter((x) => x.v.tags.some((tg) => tg.toLowerCase() === "stories")).slice(0, 3);
  const h = t.home;
  useTitle(t.meta.siteTitle);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[100vh] min-h-[720px] w-full overflow-hidden vignette">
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
            <Logo name="dea" className="mx-auto text-ivory w-[68vw] max-w-[300px] md:max-w-[400px] aspect-[1080/920]" />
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
          className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-gold/60 text-gold/70 hover:text-gold transition-colors fade-in-slow p-3"
          style={{ animationDelay: "1.2s" }}
        >
          <svg className="scroll-cue block overflow-visible" width="28" height="40" viewBox="0 0 28 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 4 L14 12 L23 4" />
            <path d="M5 15 L14 23 L23 15" />
          </svg>
        </button>
      </section>

      {/* STORY */}
      <section id="story" className="scroll-mt-16 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-6 md:gap-12 items-start">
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
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="flex items-baseline justify-between mb-6 md:mb-8">
            <h2 className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.platesEyebrow}</h2>
            <Link to={to("/gallery")} className="link-elegant text-[0.72rem] tracking-luxury uppercase font-sans hidden md:inline">
              {h.fullGallery}
            </Link>
          </div>

          {/* mobile: 3-column grid fading into the dark */}
          <div className="md:hidden relative">
            <div className="grid grid-cols-3 gap-1.5">
              {artworks.slice(0, 12).map((a) => (
                <Link key={a.id} to={to("/gallery")} className="block aspect-square overflow-hidden">
                  <img src={asset(a.file)} alt={t.galleryTitles[a.id] ?? ""} className="w-full h-full object-cover" loading="lazy" />
                </Link>
              ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="hidden md:grid grid-cols-12 gap-4 md:gap-6">
            {preview.map((p) => (
              <Link key={p.id} to={to("/gallery")} className={`gallery-card ${p.cls}`}>
                <img
                  src={asset(`gallery/${p.id}.jpg`)}
                  alt={t.galleryTitles[p.id]}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: p.pos }}
                  loading="lazy"
                />
              </Link>
            ))}
          </div>

          <div className="-mt-6 relative text-center md:hidden">
            <Link to={to("/gallery")} className="btn-noir">{h.seeAll}</Link>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-14 md:py-20 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <h2 className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans mb-6 md:mb-8">{h.aboutEyebrow}</h2>
          <div className="relative max-w-3xl">
            <div className="max-h-56 md:max-h-64 overflow-hidden font-serif text-base md:text-xl leading-relaxed text-foreground/85 space-y-4">
              {t.about.authorP.map((x, i) => <p key={i}>{x}</p>)}
              {t.about.comicP.map((x, i) => <p key={"c" + i}>{x}</p>)}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-background" />
          </div>
          <div className="-mt-4 relative text-center md:text-left">
            <Link to={to("/about")} className="btn-noir">{h.readMoreAbout}</Link>
          </div>
        </div>
      </section>

      {/* STORIES TEASER */}
      {latestStories.length > 0 && (
        <section className="py-14 md:py-20 border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            <h2 className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans mb-6 md:mb-8">{h.storiesEyebrow}</h2>
            <div className="relative">
              <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-h-[34rem] md:max-h-none overflow-hidden">
                {latestStories.map(({ p, v }) => (
                  <Link key={p.slug} to={to(`/stories/${p.slug}`)} className="group block border border-gold/15 bg-white/[0.035] p-5 md:p-6">
                    <h3 className="font-display text-xl md:text-2xl group-hover:text-gold transition-colors">{v.title}</h3>
                    <p className="font-serif text-base text-foreground/70 mt-3 leading-relaxed line-clamp-4">{v.excerpt}</p>
                  </Link>
                ))}
              </div>
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
            </div>
            <div className="-mt-6 relative text-center">
              <Link to={to("/stories")} className="btn-noir">{h.readAllStories}</Link>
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

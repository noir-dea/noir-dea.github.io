import { Link } from "react-router-dom";
import heroImg from "@/assets/hero-noir.jpg";
import { useLang, useTitle } from "@/i18n";
import { asset } from "@/config";

const preview = [
  { id: "birthday", cls: "col-span-12 md:col-span-7 aspect-[4/3]", pos: "50% 55%" },
  { id: "do-not-cross", cls: "col-span-6 md:col-span-5 aspect-[3/4]", pos: "50% 30%" },
  { id: "accidental-coffee", cls: "col-span-6 md:col-span-4 aspect-[4/5]", pos: "30% 20%" },
  { id: "christmas", cls: "col-span-12 md:col-span-8 aspect-[16/10]", pos: "50% 20%" },
];

function scrollToStory() {
  const el = document.getElementById("story");
  if (!el) return;
  const start = window.scrollY;
  const target = el.getBoundingClientRect().top + start - 64;
  const dist = target - start;
  const dur = 650;
  let t0: number | null = null;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (ts: number) => {
    if (t0 === null) t0 = ts;
    const p = Math.min((ts - t0) / dur, 1);
    window.scrollTo({ top: start + dist * ease(p), behavior: "instant" as ScrollBehavior });
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function HomePage() {
  const { t, to } = useLang();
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
            <span
              aria-hidden
              className="logo-mask block mx-auto text-ivory w-[68vw] max-w-[300px] md:max-w-[400px] aspect-[1080/920]"
              style={{ ["--logo" as string]: `url(${asset("brand/logo-dea.svg")})` }}
            />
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
      <section id="story" className="scroll-mt-16 py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-12 gap-6 md:gap-12 items-start">
          <div className="md:col-span-4">
            <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.storyEyebrow}</span>
            <h2 className="font-display text-5xl md:text-6xl leading-tight mt-6">
              {h.storyTitleA} <br /> {h.storyTitleB} <em className="text-gold not-italic font-display">{h.storyTitleEm}</em>.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-4 text-lg leading-relaxed text-foreground/85 font-serif">
            <p className="first-letter:font-display first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-gold">
              {h.synopsis}
            </p>
            <p className="text-foreground/60 italic">{h.synopsisCoda}</p>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-14 md:py-20 px-6 md:px-12 border-t border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-8 md:mb-12">
            <div>
              <span className="text-[0.7rem] tracking-luxury uppercase text-gold font-sans">{h.platesEyebrow}</span>
              <h2 className="font-display text-5xl md:text-6xl mt-4">{h.platesTitle}</h2>
            </div>
            <Link to={to("/gallery")} className="link-elegant text-[0.72rem] tracking-luxury uppercase font-sans hidden md:inline">
              {h.fullGallery}
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-4 md:gap-6">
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

          <div className="mt-8 md:hidden">
            <Link to={to("/gallery")} className="btn-noir">{h.fullGallery}</Link>
          </div>
        </div>
      </section>

      {/* QUOTE / CTA */}
      <section className="py-16 md:py-24 px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-display text-3xl md:text-5xl italic leading-snug text-foreground/90 text-balance">{h.quote}</p>
          <div className="gold-rule w-24 mx-auto mt-8" />
          <p className="text-[0.7rem] tracking-luxury uppercase text-gold/80 font-sans mt-6">{h.quoteSource}</p>
          <div className="mt-10">
            <Link to={to("/read/prologue")} className="btn-noir">{h.quoteCta}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

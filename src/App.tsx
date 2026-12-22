import { Routes, Route, Link, Navigate, Outlet, useLocation, useNavigationType, useParams } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BottomNav } from "@/components/BottomNav";
import { LangProvider, isLang, preferredLang, useLang } from "@/i18n";
import HomePage from "@/pages/Home";
import AboutPage from "@/pages/About";
import ComicPage from "@/pages/Comic";
import ReaderPage from "@/pages/Reader";
import GalleryPage from "@/pages/Gallery";
import BlogPage from "@/pages/Blog";
import PostPage from "@/pages/Post";
import { countPage } from "@/lib/stats";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  // statistics: one page view per address, after the new page has set its title
  useEffect(() => { const id = setTimeout(countPage, 300); return () => clearTimeout(id); }, [pathname]);
  useEffect(() => {
    // Returning to the blog from a post: restore the exact spot in the list.
    const sec = pathname.match(/\/(blog|stories)\/?$/)?.[1];
    if (sec && (navType === "POP" || hash.startsWith("#post-"))) {
      let saved: string | null = null;
      try { saved = sessionStorage.getItem(`${sec}Scroll`); } catch {}
      if (saved !== null) {
        const y = +saved;
        window.scrollTo(0, y);
        requestAnimationFrame(() => window.scrollTo(0, y));
        return;
      }
    }
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  const { t, to } = useLang();
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 pt-20">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-gold">404</h1>
        <h2 className="mt-4 font-display text-3xl">{t.notFound.title}</h2>
        <p className="mt-3 font-serif italic text-foreground/70">{t.notFound.text}</p>
        <div className="mt-10">
          <Link to={to("/")} className="btn-noir">{t.notFound.home}</Link>
        </div>
      </div>
    </div>
  );
}

function LangLayout() {
  const { lang } = useParams();
  const { pathname, hash } = useLocation();
  // An address without a language (e.g. /read/ from an email) opens the same page in the reader's language.
  if (!isLang(lang)) return <Navigate to={`/${preferredLang()}${pathname.replace(/\/$/, "")}/${hash}`} replace />;
  return (
    <LangProvider lang={lang}>
      <div className="min-h-screen flex flex-col grain pb-[calc(3.6rem+env(safe-area-inset-bottom))] md:pb-0">
        <SiteHeader />
        <main className="flex-1"><Outlet /></main>
        <SiteFooter />
        <BottomNav />
      </div>
    </LangProvider>
  );
}

function RootRedirect() {
  return <Navigate to={`/${preferredLang()}`} replace />;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang" element={<LangLayout />}>
          <Route index element={<HomePage />} />
          <Route path="read" element={<ComicPage />} />
          <Route path="read/:chapterId" element={<ReaderPage />} />
          <Route path="read/:chapterId/:partId" element={<ReaderPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<PostPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="stories" element={<BlogPage section="stories" />} />
          <Route path="stories/:slug" element={<PostPage section="stories" />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

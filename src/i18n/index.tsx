import { createContext, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import en, { type Dict } from "./en";
import ru from "./ru";
import { deepTypo } from "@/lib/typo";

export const LANGS = ["en", "ru"] as const;
export type Lang = (typeof LANGS)[number];
export const dicts: Record<Lang, Dict> = { en, ru: deepTypo(ru) };

export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

const KEY = "noirdea-lang";

export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (isLang(saved)) return saved;
  } catch {}
  const nav = (navigator.languages?.[0] || navigator.language || "en").toLowerCase();
  return nav.startsWith("ru") || nav.startsWith("kk") || nav.startsWith("uk") || nav.startsWith("be") ? "ru" : "en";
}

export function rememberLang(l: Lang) {
  try { localStorage.setItem(KEY, l); } catch {}
}

const Ctx = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    rememberLang(lang);
  }, [lang]);
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export function useLang() {
  const lang = useContext(Ctx);
  const t = dicts[lang];
  /** Build a link inside the current language: to("/gallery") -> "/en/gallery" */
  const to = (p = "") => `/${lang}${p === "/" ? "" : p}`;
  return { lang, t, to };
}

/** Same page in the other language. */
export function useSwitchPath() {
  const { pathname, hash } = useLocation();
  return (target: Lang) => pathname.replace(/^\/(en|ru)(?=\/|$)/, `/${target}`) + hash;
}

export function useTitle(title: string) {
  useEffect(() => { document.title = title; }, [title]);
}

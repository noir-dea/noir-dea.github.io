// Comic chapters read on the site.
// Pages live in public/comic/<id>/<lang>/01.jpg, 02.jpg, ... (two digits, in reading order).
// After adding page files, set the page count for that language below.
import type { Lang } from "@/i18n";

export type Chapter = { id: string; pages: Record<Lang, number>; ext: string };

export const prologue: Chapter = {
  id: "prologue",
  pages: { en: 48, ru: 49 },
  ext: "jpg",
};

export function pageFiles(ch: Chapter, lang: Lang): { lang: Lang; files: string[]; fallback: boolean } {
  const other: Lang = lang === "en" ? "ru" : "en";
  const use = ch.pages[lang] > 0 ? lang : ch.pages[other] > 0 ? other : lang;
  const n = ch.pages[use];
  const files = Array.from({ length: n }, (_, i) => `comic/${ch.id}/${use}/${String(i + 1).padStart(2, "0")}.${ch.ext}`);
  return { lang: use, files, fallback: use !== lang };
}

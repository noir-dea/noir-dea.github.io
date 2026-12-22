// Comic chapters read on the site.
// Pages live in public/comic/<chapter>/<part?>/<lang>/01.jpg, 02.jpg, ... (two digits, reading order).
// After adding page files, set the page count for that language below.
// Texts (titles, synopses) are in i18n under comic.chapters.<key>.
import type { Lang } from "@/i18n";

export type Pages = Record<Lang, number>;
export type Part = { id: string; pages: Pages; date?: string }; // date "YYYY-MM-DD": shown in the "New" line on the home page
export type Chapter = {
  id: string; // folder name + url segment
  key: "prologue" | "chapter1";
  number: string;
  cover: string;
  coverSide?: boolean; // image sits to the right (desktop) / on top (mobile), never under the text
  pages?: Pages; // single-part chapters (prologue)
  parts?: Part[]; // multi-part chapters
  ongoing?: boolean;
};

export const chapters: Chapter[] = [
  { id: "prologue", key: "prologue", number: "0", cover: "comic/prologue/cover.jpg", pages: { en: 48, ru: 48 } },
  {
    id: "chapter-1",
    key: "chapter1",
    number: "1",
    cover: "comic/chapter-1/cover.jpg",
    coverSide: true,
    ongoing: true,
    parts: [
      { id: "part-1", pages: { en: 15, ru: 15 } },
      { id: "part-2", pages: { en: 15, ru: 15 } },
      { id: "part-3", pages: { en: 15, ru: 15 } },
      { id: "part-4", pages: { en: 15, ru: 15 } },
      { id: "part-5", pages: { en: 18, ru: 18 } },
      { id: "part-6", pages: { en: 7, ru: 7 } },
    ],
  },
];

/** Every readable unit (prologue, or one part of a chapter) in reading order. */
export type Unit = { chapter: Chapter; part?: Part; partIndex?: number; path: string; folder: string; pages: Pages };
export const units: Unit[] = chapters.flatMap((c): Unit[] =>
  c.parts
    ? c.parts.map((p, i) => ({ chapter: c, part: p, partIndex: i, path: `/read/${c.id}/${p.id}`, folder: `comic/${c.id}/${p.id}`, pages: p.pages }))
    : [{ chapter: c, path: `/read/${c.id}`, folder: `comic/${c.id}`, pages: c.pages! }],
);

export const pageCount = (pages: Pages, lang: Lang) => pages[lang] || pages[lang === "en" ? "ru" : "en"];

export function pageFiles(u: Unit, lang: Lang): { files: string[]; fallback: boolean } {
  const other: Lang = lang === "en" ? "ru" : "en";
  const use = u.pages[lang] > 0 ? lang : u.pages[other] > 0 ? other : lang;
  const n = u.pages[use];
  const files = Array.from({ length: n }, (_, i) => `${u.folder}/${use}/${String(i + 1).padStart(2, "0")}.jpg`);
  return { files, fallback: use !== lang && n > 0 };
}

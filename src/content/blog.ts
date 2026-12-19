// Blog posts are Markdown files: src/content/blog/<slug>/en.md and/or ru.md
// Each file starts with a header like:
// ---
// title: The Tenfold Alliance
// date: 2026-12-17
// tags: Lore, Concepts
// cover: tenfold.jpg        (optional, file in public/blog/)
// ---
// Then the text in Markdown. A post may exist in one language only.
import { marked } from "marked";
import { ruTypo } from "@/lib/typo";
import type { Lang } from "@/i18n";

const files = import.meta.glob("./blog/*/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export type PostVersion = { title: string; date: string; tags: string[]; cover?: string; html: string; excerpt: string };
export type Post = { slug: string; versions: Partial<Record<Lang, PostVersion>> };

function parse(raw: string): PostVersion {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  const head: Record<string, string> = {};
  let body = raw;
  if (m) {
    body = m[2];
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) head[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  body = ruTypo(body);
  const plain = body.replace(/^\s*([-*_])\1{2,}\s*$/gm, " ").replace(/<[^>]+>/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/[#>*_`\[\]]/g, "").replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim();
  return {
    title: ruTypo(head.title || "Untitled"),
    date: head.date || "",
    tags: head.tags ? head.tags.split(",").map((s) => s.trim()).filter(Boolean) : [],
    cover: head.cover || undefined,
    html: marked.parse(body, { async: false }) as string,
    excerpt: plain.length > 220 ? plain.slice(0, 220).replace(/\s\S*$/, "") + "…" : plain,
  };
}

const map = new Map<string, Post>();
for (const [path, raw] of Object.entries(files)) {
  const mm = path.match(/\.\/blog\/([^/]+)\/(en|ru)\.md$/);
  if (!mm) continue;
  const [, slug, lang] = mm;
  if (!map.has(slug)) map.set(slug, { slug, versions: {} });
  map.get(slug)!.versions[lang as Lang] = parse(raw);
}

export const posts: Post[] = [...map.values()].sort((a, b) => {
  const da = (a.versions.en || a.versions.ru)!.date;
  const db = (b.versions.en || b.versions.ru)!.date;
  return db.localeCompare(da);
});

export function pick(post: Post, lang: Lang): { v: PostVersion; lang: Lang; fallback: boolean } {
  const other: Lang = lang === "en" ? "ru" : "en";
  const l = post.versions[lang] ? lang : other;
  return { v: post.versions[l]!, lang: l, fallback: l !== lang };
}

export function formatDate(d: string, lang: Lang) {
  const dt = new Date(d);
  if (isNaN(+dt)) return d;
  return dt.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

// Copies dist/index.html into every route folder so GitHub Pages serves them with status 200.
import { readdirSync, existsSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const routes = ["", "read", "read/prologue", ...[1,2,3,4,5,6].map((n) => `read/chapter-1/part-${n}`), "blog", "stories", "gallery", "about"];
const blogDir = "src/content/blog";
const slugs = existsSync(blogDir) ? readdirSync(blogDir, { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => [`blog/${d.name}`, `stories/${d.name}`]) : [];

for (const lang of ["en", "ru"]) {
  for (const r of [...routes, ...slugs]) {
    const dir = join("dist", lang, r);
    mkdirSync(dir, { recursive: true });
    copyFileSync("dist/index.html", join(dir, "index.html"));
  }
}
copyFileSync("dist/index.html", "dist/404.html");
console.log("route pages written");

// sitemap.xml and robots.txt, so search engines find every page, post and chapter part
const SITE = "https://noir-dea.github.io";
const isStory = (slug) =>
  ["ru.md", "en.md"].some((f) => {
    const p = join(blogDir, slug, f);
    if (!existsSync(p)) return false;
    const m = readFileSync(p, "utf8").match(/^tags:(.*)$/m);
    return !!m && m[1].split(",").some((t) => t.trim().toLowerCase() === "stories");
  });
const postSlugs = existsSync(blogDir) ? readdirSync(blogDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];
const pages = [...routes, ...postSlugs.map((s) => `blog/${s}`), ...postSlugs.filter(isStory).map((s) => `stories/${s}`)];
const urls = ["en", "ru"].flatMap((lang) => pages.map((r) => `${SITE}/${lang}/${r ? r + "/" : ""}`));
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`
);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} urls`);

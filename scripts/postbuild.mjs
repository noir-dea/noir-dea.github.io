// Copies dist/index.html into every route folder so GitHub Pages serves them with status 200.
import { readdirSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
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

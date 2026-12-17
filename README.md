# Noir Dea

Official website of *Noir Dea*, a gothic noir mystery webcomic by Aleoo.w.
Live: https://aleoow.github.io/noir-dea/

Every push to `main` rebuilds and publishes the site automatically (GitHub Actions → Pages).

## Where things live

| What | Where |
|---|---|
| All site texts (EN / RU) | `src/i18n/en.ts`, `src/i18n/ru.ts` |
| Links (Webtoon, socials) | `src/config.ts` |
| Gallery list | `src/content/gallery.ts` + images in `public/gallery/` |
| Prologue pages | `public/comic/prologue/en/01.jpg…`, `public/comic/prologue/ru/01.jpg…` + page counts in `src/content/comic.ts` |
| Blog posts | `src/content/blog/<slug>/en.md` and/or `ru.md` (images in `public/blog/`) |

### Blog post format

```
---
title: The Tenfold Alliance
date: 2026-12-17
tags: Lore, Concepts
cover: tenfold.jpg
---
Text in Markdown…
```

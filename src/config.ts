// Site-wide links. Edit here.

/** GoatCounter site code (the part before .goatcounter.com). Empty = statistics off. */
export const GOATCOUNTER_CODE = "noirdea";

export const WEBTOON_URL = "https://www.webtoons.com/en/canvas/noir-dea/list?title_no=880651";

export const PATREON_URL = "https://www.patreon.com/cw/aleoow";
/** Kit form that collects "new pages" email subscribers. */
export const KIT_FORM_ID = "10354483";

export const TRIBUTE_URL = "https://t.me/tribute/app?startapp=sMtw";

export const SOCIALS = [
  { label: "Webtoon", href: WEBTOON_URL },
  { label: "Instagram", href: "https://www.instagram.com/aleoo.art/" },
  { label: "Telegram", href: "https://t.me/noirdea" },
  { label: "Patreon", href: "https://www.patreon.com/cw/aleoow" },
];

/** Path to a file in /public, respecting the site base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

import images from "@/content/images.json";
type Img = { w: number; h: number; t?: string; d?: string };
const imgs = images as Record<string, Img>;
const clean = (p: string) => p.replace(/^\//, "");
/** Light copy for grids and cards (800 px), or the original if it is already small. */
export const thumb = (p: string) => asset(imgs[clean(p)]?.t ?? p);
/** Copy for reading on a page (1600 px); the original opens on click. */
export const display = (p: string) => asset(imgs[clean(p)]?.d ?? p);
/** True when a lighter display copy exists, so the original is worth opening full size. */
export const hasLarger = (p: string) => !!imgs[clean(p)]?.d;

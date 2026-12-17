// Site-wide links. Edit here.
export const WEBTOON_URL = "https://www.webtoons.com/en/canvas/noir-dea/list?title_no=880651";

export const SOCIALS = [
  { label: "Webtoon", href: WEBTOON_URL },
  { label: "Instagram", href: "https://www.instagram.com/aleoo.art/" },
  { label: "Telegram", href: "https://t.me/noirdea" },
  { label: "Patreon", href: "https://www.patreon.com/cw/aleoow" },
];

/** Path to a file in /public, respecting the site base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

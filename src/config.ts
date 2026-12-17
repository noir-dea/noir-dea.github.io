// Site-wide links. Edit here.
export const WEBTOON_URL = "https://www.webtoons.com/en/search?keyword=Noir%20Dea"; // TODO: replace with the series page link

export const SOCIALS = [
  { short: "Noir Dea", platform: "Webtoon", href: WEBTOON_URL },
  { short: "@aleoo.art", platform: "Instagram", href: "https://instagram.com/aleoo.art" },
  { short: "@noir_dea", platform: "Instagram", href: "https://instagram.com/noir_dea" },
  { short: "aleoowart", platform: "Telegram", href: "https://t.me/aleoowart" },
];

/** Path to a file in /public, respecting the site base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

// Site-wide links. Edit here.
export const WEBTOON_URL = "https://www.webtoons.com/en/search?keyword=Noir%20Dea"; // TODO: replace with the series page link

export const SOCIALS = [
  { label: "Webtoon", href: WEBTOON_URL },
  { label: "Instagram · @aleoo.art", href: "https://instagram.com/aleoo.art" },
  { label: "Instagram · @noir_dea", href: "https://instagram.com/noir_dea" },
  { label: "Telegram · aleoowart", href: "https://t.me/aleoowart" },
];

/** Path to a file in /public, respecting the site base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

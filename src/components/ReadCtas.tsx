import { PATREON_URL, TRIBUTE_URL, WEBTOON_URL } from "@/config";
import { useLang } from "@/i18n";
import { SocialIcon } from "@/components/SocialIcon";

/** Discuss, then early access (Patreon, Tribute). Each button carries its platform icon. */
export default function ReadCtas({ className = "" }: { className?: string }) {
  const { t, lang } = useLang();
  const c = t.ctas;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <div className={`flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 ${className}`}>
      <a href={lang === "ru" ? "https://t.me/noirdea" : WEBTOON_URL} {...ext} className="btn-noir justify-center whitespace-nowrap shrink-0 !px-5 !tracking-[0.2em]"><SocialIcon name={lang === "ru" ? "Telegram" : "Webtoon"} className="w-[17px] h-[17px] shrink-0" />{t.reader.discuss}</a>
      <a href={PATREON_URL} {...ext} className="btn-noir justify-center whitespace-nowrap shrink-0 !px-5 !tracking-[0.2em]"><SocialIcon name="Patreon" className="w-[17px] h-[17px] shrink-0" />{c.patreon}</a>
      <a href={TRIBUTE_URL} {...ext} className="btn-noir justify-center whitespace-nowrap shrink-0 !px-5 !tracking-[0.2em]"><SocialIcon name="Tribute" className="w-[17px] h-[17px] shrink-0" />{c.tribute}</a>
    </div>
  );
}

import { WEBTOON_URL, PATREON_URL, TRIBUTE_URL } from "@/config";
import { useLang } from "@/i18n";
import { SocialIcon } from "@/components/SocialIcon";

/** Webtoon + early access (Patreon, Tribute — a Telegram app). Each button carries its platform icon. */
export default function ReadCtas({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const c = t.ctas;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <div className={`flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 ${className}`}>
      <a href={WEBTOON_URL} {...ext} className="btn-noir justify-center whitespace-nowrap !px-5 !tracking-[0.2em]"><SocialIcon name="Webtoon" className="w-[17px] h-[17px] shrink-0" />{c.webtoon}</a>
      <a href={PATREON_URL} {...ext} className="btn-noir justify-center whitespace-nowrap !px-5 !tracking-[0.2em]"><SocialIcon name="Patreon" className="w-[17px] h-[17px] shrink-0" />{c.patreon}</a>
      <a href={TRIBUTE_URL} {...ext} className="btn-noir justify-center whitespace-nowrap !px-5 !tracking-[0.2em]"><SocialIcon name="Telegram" className="w-[17px] h-[17px] shrink-0" />{c.tribute}</a>
    </div>
  );
}

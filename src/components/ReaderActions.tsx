import { PATREON_URL, TRIBUTE_URL, WEBTOON_URL } from "@/config";
import { useLang } from "@/i18n";
import { SocialIcon } from "@/components/SocialIcon";

/** End of a comic part: discuss first, then support. A row on desktop, a column on phones. */
export default function ReaderActions({ className = "" }: { className?: string }) {
  const { t, lang } = useLang();
  const r = t.reader;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  // Russian readers talk in the Telegram channel; English readers in the Webtoon comments
  const discuss = lang === "ru"
    ? { href: "https://t.me/noirdea", icon: "Telegram" }
    : { href: WEBTOON_URL, icon: "Webtoon" };
  const cls = "btn-noir justify-center whitespace-nowrap !px-5 !tracking-[0.2em]";
  return (
    <div className={`flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 md:gap-4 ${className}`}>
      <a href={discuss.href} {...ext} className={cls}><SocialIcon name={discuss.icon} className="w-[17px] h-[17px] shrink-0" />{r.discuss}</a>
      <a href={TRIBUTE_URL} {...ext} className={cls}><SocialIcon name="Tribute" className="w-[17px] h-[17px] shrink-0" />{r.supportTribute}</a>
      <a href={PATREON_URL} {...ext} className={cls}><SocialIcon name="Patreon" className="w-[17px] h-[17px] shrink-0" />{r.supportPatreon}</a>
    </div>
  );
}

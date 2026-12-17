import { WEBTOON_URL, PATREON_URL, TRIBUTE_URL } from "@/config";
import { useLang } from "@/i18n";

/** Webtoon + early access (Patreon, Tribute). Row on desktop, stacked on mobile. */
export default function ReadCtas({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const c = t.ctas;
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <div className={`flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 ${className}`}>
      <a href={WEBTOON_URL} {...ext} className="btn-noir justify-center">{c.webtoon}</a>
      <a href={PATREON_URL} {...ext} className="btn-noir justify-center">{c.patreon}</a>
      <a href={TRIBUTE_URL} {...ext} className="btn-noir justify-center">{c.tribute}</a>
    </div>
  );
}

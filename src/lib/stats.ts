// Visitor statistics with GoatCounter (no cookies, no consent banner needed).
// The dashboard lives at https://<code>.goatcounter.com once the account exists.
import { GOATCOUNTER_CODE } from "@/config";

type GC = { count?: (o: { path: string; title?: string; event?: boolean }) => void; no_onload?: boolean };
declare global { interface Window { goatcounter?: GC } }

const enabled = () => !!GOATCOUNTER_CODE && location.hostname === "noir-dea.github.io";

/** Load the counter once, and count clicks on links that leave the site (Patreon, Tribute, Webtoon, socials…). */
export function initStats() {
  if (!enabled()) return;
  window.goatcounter = { no_onload: true }; // page views are counted on route changes instead
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  s.onload = () => countPage();
  document.head.appendChild(s);

  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a || a.host === location.host || !/^https?:/.test(a.protocol)) return;
    window.goatcounter?.count?.({
      path: `out: ${a.host.replace(/^www\./, "")}${a.pathname === "/" ? "" : a.pathname}`,
      title: `${(a.textContent || "").trim().slice(0, 60)} — from ${location.pathname}`,
      event: true,
    });
  }, true);
}

let last = "";
/** Count a page view for the current address (called on every route change). */
export function countPage() {
  if (!enabled() || !window.goatcounter?.count) return;
  const path = location.pathname;
  if (path === last) return;
  last = path;
  window.goatcounter.count({ path, title: document.title });
}

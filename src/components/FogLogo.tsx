import { useEffect, useRef } from "react";
import dea from "@/assets/brand/logo-dea.svg?raw";
import { asset } from "@/config";

// The logo's own paths, without the wrapping <svg>.
const inner = dea
  .replace(/<\?xml[\s\S]*?\?>/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "")
  .replace(/\s(id|style|xml:space)="[^"]*"/g, "");

const SP = Array(5).fill("0.4 0 0.6 1").join(";");
const KT = "0;0.2;0.4;0.6;0.8;1";

/**
 * Hero logo with fog crawling over it: two soft, pre-rendered fog textures slide slowly
 * across the letters inside a mask. No per-frame filters, so it stays light; the animation
 * pauses when the hero is off screen and is off for people who prefer reduced motion.
 */
export function FogLogo({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      svg.pauseAnimations();
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  const fog = `
    <defs>
      <mask id="heroFog" maskUnits="userSpaceOnUse" x="0" y="80" width="1080" height="920">
        <rect x="0" y="80" width="1080" height="920" fill="#fff"/>
        <image href="${asset("home/logo-fog1.png")}" x="0" y="80" width="2700" height="2400" preserveAspectRatio="none">
          <animateTransform attributeName="transform" type="translate" dur="70s" repeatCount="indefinite"
            values="0 0;-1400 -300;-700 -1300;-1600 -1100;-200 -800;0 0" keyTimes="${KT}" calcMode="spline" keySplines="${SP}"/>
        </image>
        <image href="${asset("home/logo-fog2.png")}" x="0" y="80" width="2700" height="2400" preserveAspectRatio="none">
          <animateTransform attributeName="transform" type="translate" dur="53s" repeatCount="indefinite"
            values="-1600 -1400;-300 -1200;-1200 -200;-100 -500;-900 -1450;-1600 -1400" keyTimes="${KT}" calcMode="spline" keySplines="${SP}"/>
        </image>
      </mask>
    </defs>
    <g fill="currentColor" mask="url(#heroFog)">${inner}</g>`;

  return (
    <svg
      ref={ref}
      viewBox="0 80 1080 920"
      className={`block ${className}`}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: fog }}
    />
  );
}

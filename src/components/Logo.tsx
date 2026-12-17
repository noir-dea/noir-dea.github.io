import nd from "@/assets/brand/logo-nd.svg?raw";
import dea from "@/assets/brand/logo-dea.svg?raw";

const clean = (svg: string) =>
  svg
    .replace(/<\?xml[\s\S]*?\?>/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s(id|x|y|style|xml:space|version|xmlns:xlink)="[^"]*"/g, "")
    .replace("<svg", '<svg fill="currentColor" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"');

const svgs = { nd: clean(nd), dea: clean(dea).replace(/viewBox="[^"]*"/, `viewBox="0 80 1080 920"`) };

/** Crisp inline vector logo that takes the current text colour. */
export function Logo({ name, className = "" }: { name: keyof typeof svgs; className?: string }) {
  return <span className={`block ${className}`} dangerouslySetInnerHTML={{ __html: svgs[name] }} />;
}

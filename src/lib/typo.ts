/** Russian typography: keep short words (с, в, и, на…), "т. д." and dashes from hanging at line ends. */
const NB = "\u00A0";
export function ruTypo(s: string): string {
  let out = s;
  for (let i = 0; i < 2; i++) out = out.replace(/(^|[\s(«„"“—])([А-ЯЁа-яё]{1,2})[ \t]+/g, `$1$2${NB}`);
  out = out.replace(/(т\.)[ \t]+(д|п|е|к|н)\./g, `$1${NB}$2.`);
  out = out.replace(/[ \t]+—/g, `${NB}—`);
  return out;
}
export function deepTypo<T>(v: T): T {
  if (typeof v === "string") return ruTypo(v) as T;
  if (Array.isArray(v)) return v.map(deepTypo) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepTypo(x)])) as T;
  return v;
}

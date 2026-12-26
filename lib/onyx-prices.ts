// lib/onyx-prices.ts — Punjab Tyre selling prices for Onyx "Make in India" alloy wheels (OX-01 to OX-13).
// Prices are for a set of 4 wheels, including GST. Only selling prices live here, never buying prices.
// Copper and Dia-Cut finishes cost more than the standard finishes, in every size.
// Designs without an OX code (imported L-, MS-, MW-, LQ- and un-coded designs) are not on this list:
// onyxPrice() returns null for them and the site shows "Ask price" instead.
import type { OnyxDesign, OnyxFinish } from "./onyx-collection";

type Tier = { standard: number; copperOrDiaCut: number };

/** Regular OX designs, by rim size (inches). */
const BY_RIM: Record<number, Tier> = {
  13: { standard: 24400, copperOrDiaCut: 25300 },
  14: { standard: 27500, copperOrDiaCut: 28500 },
  15: { standard: 31900, copperOrDiaCut: 32800 },
  16: { standard: 37100, copperOrDiaCut: 38000 },
  17: { standard: 42300, copperOrDiaCut: 43300 },
  18: { standard: 49900, copperOrDiaCut: 50800 },
};

/** SUV designs have their own price, whatever the PCD. */
const SUV: Record<string, Tier> = {
  "OX-08": { standard: 47600, copperOrDiaCut: 48500 }, // 17" SUV
  "OX-09": { standard: 53400, copperOrDiaCut: 54300 }, // 18" SUV 09
  "OX-11": { standard: 66700, copperOrDiaCut: 67600 }, // 18" SUV 011
  "OX-10": { standard: 71900, copperOrDiaCut: 72800 }, // 20" SUV 010
};

/** OX-06 in 17" with the 5x139.7 stud pattern (Thar / Scorpio fitment) has a price of its own. */
const OX06_17_5X139 = 44700;

export const isCopperOrDiaCut = (finish: string) => /copper|dia-?cut/i.test(finish);

/** Selling price (set of 4, incl. GST) for one design + finish + size, or null when it isn't on the price list. */
export function onyxPrice(d: OnyxDesign, f: OnyxFinish, rim: number, pcd: string | null): number | null {
  const code = d.code;
  if (!code || !/^OX-\d{2}$/.test(code)) return null;
  const extra = isCopperOrDiaCut(f.name);
  const suv = SUV[code];
  if (suv) return extra ? suv.copperOrDiaCut : suv.standard;
  if (code === "OX-06" && rim === 17 && pcd === "5x139.7") return OX06_17_5X139;
  const tier = BY_RIM[rim];
  if (!tier) return null;
  return extra ? tier.copperOrDiaCut : tier.standard;
}

/** Lowest price among the finish's sizes that match the current filters. */
export function onyxFromPrice(d: OnyxDesign, f: OnyxFinish, rim: number | null, pcd: string | null): number | null {
  const prices = f.fit
    .filter((x) => (rim === null || x[0] === rim) && (pcd === null || x[2] === pcd))
    .map((x) => onyxPrice(d, f, x[0], x[2]))
    .filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Size lines for the detail view: "16″ × 7.0J" + PCDs + price, split where one size has two prices. */
export function onyxSizeLines(d: OnyxDesign, f: OnyxFinish) {
  const map = new Map<string, { size: string; pcds: string[]; price: number | null }>();
  for (const [rim, width, pcd] of f.fit) {
    const size = `${rim}″${width ? ` × ${width}J` : ""}`;
    const price = onyxPrice(d, f, rim, pcd);
    const key = `${size}|${price}`;
    const line = map.get(key) ?? { size, pcds: [], price };
    if (pcd && !line.pcds.includes(pcd)) line.pcds.push(pcd);
    map.set(key, line);
  }
  return [...map.values()];
}

/** Text for WhatsApp messages, e.g. " (₹42,300 for 4 on your website)". */
export function priceNote(p: number | null) {
  return p ? ` (listed at ${inr(p)} for a set of 4 on your website)` : "";
}

/** The price when every matching size costs the same (so "From" isn't needed), else null. */
export function onyxSinglePrice(d: OnyxDesign, f: OnyxFinish, rim: number | null, pcd: string | null): number | null {
  const prices = new Set(
    f.fit
      .filter((x) => (rim === null || x[0] === rim) && (pcd === null || x[2] === pcd))
      .map((x) => onyxPrice(d, f, x[0], x[2])),
  );
  if (prices.size !== 1) return null;
  const [p] = [...prices];
  return p;
}

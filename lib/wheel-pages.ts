// lib/wheel-pages.ts — one short page per alloy design + finish (/w/<slug>), so a WhatsApp enquiry
// carries a link whose preview shows the wheel photo, name and price.
import { advantecSlug, onyxName, onyxSlug, stem } from "./wheel-links";
import { ADVANTEC_DESIGNS, ADVANTEC_IMG, type AdvantecDesign, type AdvantecFinish } from "./advantec-collection";
import { ONYX_DESIGNS, ONYX_IMG, type OnyxDesign, type OnyxFinish } from "./onyx-collection";
import { onyxSizeLines } from "./onyx-prices";

export type WheelLine = { size: string; rim: number; pcds: string[]; price: number | null; note?: string };
export type WheelPage = {
  slug: string;
  brand: "Onyx" | "Advantec";
  name: string; // "Onyx OX-06"
  finish: string | null; // null when the finish name isn't known
  note: string | null;
  img: string; // full-size WebP for the page
  og: string; // JPG for link previews (WhatsApp does not reliably preview WebP)
  lines: WheelLine[];
  priceLabel: string; // "MRP" or "Price"
  catalogue: string; // where the full collection lives
};

function onyxPage(d: OnyxDesign, f: OnyxFinish): WheelPage {
  return {
    slug: onyxSlug(d, f),
    brand: "Onyx",
    name: onyxName(d),
    finish: f.name === "As shown" ? null : f.name,
    note: d.note,
    img: ONYX_IMG(f.img),
    og: `/images/onyx/og/${stem(f.img)}.jpg`,
    lines: onyxSizeLines(d, f).map((l) => ({ size: l.size, rim: parseInt(l.size, 10), pcds: l.pcds, price: l.price })),
    priceLabel: "Price",
    catalogue: "/alloy-wheels/onyx#collection",
  };
}

function advantecPage(d: AdvantecDesign, f: AdvantecFinish): WheelPage {
  return {
    slug: advantecSlug(d, f),
    brand: "Advantec",
    name: `Advantec ${d.name}`,
    finish: f.name,
    note: `${d.series} series`,
    img: ADVANTEC_IMG(f.img),
    og: `/images/advantec/og/${stem(f.img)}.jpg`,
    lines: f.sizes.map((s) => ({
      size: `${s.rim}″ × ${s.width}J`,
      rim: s.rim,
      pcds: s.pcd,
      price: s.mrp,
      note: `ET${s.offset}`,
    })),
    priceLabel: "MRP",
    catalogue: "/alloy-wheels/advantec#collection",
  };
}

let cache: Map<string, WheelPage> | null = null;
function all() {
  if (!cache) {
    cache = new Map();
    for (const d of ONYX_DESIGNS) for (const f of d.finishes) cache.set(onyxSlug(d, f), onyxPage(d, f));
    for (const d of ADVANTEC_DESIGNS) for (const f of d.finishes) cache.set(advantecSlug(d, f), advantecPage(d, f));
  }
  return cache;
}

export const findWheelPage = (slug: string) => all().get(slug) ?? null;
export const allWheelPages = () => [...all().values()];

export { wheelLink } from "./wheel-links";

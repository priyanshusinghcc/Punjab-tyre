// lib/wheel-links.ts — tiny helpers (safe for client bundles) to build /w/<slug> links for WhatsApp enquiries.
import { SITE_URL } from "./business";
import type { AdvantecDesign, AdvantecFinish } from "./advantec-collection";
import type { OnyxDesign, OnyxFinish } from "./onyx-collection";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const stem = (file: string) => file.replace(/\.[a-z]+$/i, "");

export const onyxName = (d: OnyxDesign) => {
  if (d.code) return `Onyx ${d.code}`;
  const rims = [...new Set(d.finishes.flatMap((f) => f.fit.map((x) => x[0])))];
  return `Onyx ${rims[0]}″ design`;
};

export const onyxSlug = (d: OnyxDesign, f: OnyxFinish) =>
  d.code ? `onyx-${slugify(d.code)}-${slugify(f.name)}` : `onyx-${slugify(stem(f.img))}`;
export const advantecSlug = (d: AdvantecDesign, f: AdvantecFinish) => `advantec-${slugify(d.name)}-${slugify(f.name)}`;

/** Absolute link for a WhatsApp message, e.g. https://www.punjabtyre.in/w/onyx-ox-06-hs?size=17&pcd=5x114.3 */
export function wheelLink(slug: string, rim?: number | null, pcd?: string | null) {
  const q = new URLSearchParams();
  if (rim) q.set("size", String(rim));
  if (pcd) q.set("pcd", pcd);
  const qs = q.toString();
  return `${SITE_URL}/w/${slug}${qs ? `?${qs}` : ""}`;
}

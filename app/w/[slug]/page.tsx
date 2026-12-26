/* eslint-disable @next/next/no-img-element -- pre-compressed WebP; plain <img> keeps Vercel image quota free */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { findWheelPage, wheelLink, type WheelLine, type WheelPage } from "@/lib/wheel-pages";
import { buildWhatsAppLink } from "@/lib/utils";

type Params = Promise<{ slug: string }>;
type Search = Promise<{ size?: string; pcd?: string }>;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The size lines the customer picked (size and/or PCD from the link), else every line. */
function picked(w: WheelPage, size?: string, pcd?: string) {
  const rim = size ? parseInt(size, 10) : NaN;
  const hit = (l: WheelLine) => (Number.isNaN(rim) || l.rim === rim) && (!pcd || l.pcds.includes(pcd));
  const lines = w.lines.filter(hit);
  return lines.length ? lines : [];
}

function headline(w: WheelPage, size?: string, pcd?: string) {
  const parts = [w.name];
  if (w.finish) parts.push(w.finish);
  const rim = size ? parseInt(size, 10) : NaN;
  if (!Number.isNaN(rim)) parts.push(`${rim}″`);
  if (pcd) parts.push(`PCD ${pcd}`);
  return parts.join(" · ");
}

function priceText(w: WheelPage, lines: WheelLine[]) {
  const prices = [...new Set(lines.map((l) => l.price).filter((p): p is number => p !== null))];
  if (!prices.length) return "Price on request";
  const min = Math.min(...prices);
  return `${w.priceLabel} ${prices.length > 1 ? "from " : ""}${inr(min)} (set of 4)`;
}

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: Search }): Promise<Metadata> {
  const { slug } = await params;
  const { size, pcd } = await searchParams;
  const w = findWheelPage(slug);
  if (!w) return { title: "Alloy wheel not found", robots: { index: false } };
  const lines = picked(w, size, pcd);
  const title = `${headline(w, size, pcd)} — ${priceText(w, lines.length ? lines : w.lines)}`;
  const description = `${w.brand} alloy wheel at Punjab Tyre, Rohtak. Sizes: ${[...new Set(w.lines.map((l) => l.size))].join(", ")}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/w/${w.slug}` },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      title,
      description,
      url: `/w/${w.slug}`,
      images: [{ url: w.og, alt: `${w.name}${w.finish ? ` ${w.finish}` : ""} alloy wheel` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [w.og] },
  };
}

export default async function WheelPageView({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { slug } = await params;
  const { size, pcd } = await searchParams;
  const w = findWheelPage(slug);
  if (!w) notFound();

  const chosen = picked(w, size, pcd);
  const isChosen = (l: WheelLine) => (size || pcd) && chosen.includes(l);
  const ask = buildWhatsAppLink(
    `Hi Punjab Tyre, I'm interested in ${headline(w, size, pcd)} alloy wheels (${priceText(w, chosen.length ? chosen : w.lines)}). Please confirm stock and fitment for my car.\n\n${wheelLink(w.slug, size ? parseInt(size, 10) : null, pcd ?? null)}`,
  );

  return (
    <main className="container-shell max-w-5xl py-10 md:py-14">
      <Link href={w.catalogue} className="inline-flex items-center gap-1.5 text-sm font-semibold text-black/60 hover:text-black">
        <ArrowLeft className="h-4 w-4" />
        All {w.brand} designs
      </Link>
      <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-10">
        <img
          src={w.img}
          alt={`${w.name}${w.finish ? ` ${w.finish}` : ""} alloy wheel at Punjab Tyre Rohtak`}
          className="aspect-square w-full rounded-3xl bg-[#f4f4f4] object-contain"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E53935]">{w.brand} Wheels</p>
          <h1 className="mt-1 text-3xl font-black text-black md:text-4xl">{w.name}</h1>
          <p className="mt-1 text-sm text-black/60">
            {w.finish ? `${w.finish} finish` : "Finish name on request"}
            {w.note ? ` · ${w.note}` : ""}
          </p>

          {(size || pcd) && (
            <div className="mt-5 rounded-2xl border border-[#E53935]/25 bg-[#E53935]/[0.05] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#D32F2F]">Size picked on the website</p>
              <p className="mt-1 text-base font-bold text-black">
                {[size ? `${parseInt(size, 10)}″` : null, pcd ? `PCD ${pcd}` : null].filter(Boolean).join(" · ")}
              </p>
              <p className="text-sm font-semibold text-black/70">{priceText(w, chosen)}</p>
            </div>
          )}

          <h2 className="mt-6 text-xs font-bold uppercase tracking-wide text-black/45">Sizes &amp; {w.priceLabel === "MRP" ? "MRP" : "prices"}</h2>
          <ul className="mt-2 divide-y divide-black/[0.06] text-sm">
            {w.lines.map((l) => (
              <li
                key={`${l.size}-${l.price}-${l.pcds.join()}`}
                className={`flex items-start justify-between gap-3 py-2.5 ${isChosen(l) ? "-mx-2 rounded-lg bg-[#E53935]/[0.06] px-2" : ""}`}
              >
                <span>
                  <span className="block font-semibold text-black">
                    {l.size}
                    {l.note ? <span className="font-normal text-black/50"> · {l.note}</span> : null}
                  </span>
                  <span className="block text-xs text-black/55">{l.pcds.length ? `PCD ${l.pcds.join(", ")}` : "PCD on request"}</span>
                </span>
                <span className="shrink-0 text-right">
                  {l.price !== null ? (
                    <>
                      <span className="block font-black text-black">{inr(l.price)}</span>
                      <span className="block text-[11px] text-black/45">set of 4</span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-black/50">Price on request</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-black/45">
            {w.priceLabel === "MRP" ? "MRP as per Advantec's current price list" : "Prices include GST"}, for a set of 4
            wheels, and may change. We confirm fitment for your exact car before fitting.
          </p>

          <a
            href={ask}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#1fb857]"
          >
            <MessageCircle className="h-4 w-4" />
            Ask for this wheel on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}

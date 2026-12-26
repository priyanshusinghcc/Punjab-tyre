"use client";

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP files; plain <img> keeps the Vercel image quota free */

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Car, ChevronDown, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import {
  ADVANTEC_DESIGNS,
  ADVANTEC_IMG,
  ADVANTEC_THUMB,
  type AdvantecDesign,
  type AdvantecFinish,
  type AdvantecSize,
} from "@/lib/advantec-collection";
import { CAR_PCDS, CAR_PCD_BRANDS, findCarPcd, type CarPcd } from "@/lib/car-pcd";
import { buildWhatsAppLink } from "@/lib/utils";
import { advantecSlug, wheelLink } from "@/lib/wheel-links";
import { trackEvent } from "@/lib/analytics";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const uniq = <T,>(a: T[]) => [...new Set(a)];

/** Swatch colour for each colour name used in Advantec's finish names. */
const COLOUR: Record<string, string> = {
  "Blaze Red": "#c62828",
  "Electric Lime": "#9bc53d",
  "Nebula Blue": "#1f4fd1",
  "Radiant Gold": "#cfae62",
  "Sheen Silver": "#d4d7db",
  "Starlight Black": "#151515",
  "Cosmic Grey": "#6d7178",
  "Lustrous Bronze": "#6e5140",
  "Neon Black": "#2e2e30",
};
const groupOf = (finish: string) => finish.split(" ").slice(0, 2).join(" "); // "EP Clear", "FP Frost" …
const colourName = (finish: string) => finish.split(" ").slice(2).join(" ");

function fits(s: AdvantecSize, rim: number | null, pcd: string | null) {
  return (rim === null || s.rim === rim) && (pcd === null || s.pcd.includes(pcd));
}

function askLink(d: AdvantecDesign, f: AdvantecFinish, car: CarPcd | null, rim: number | null, pcd: string | null = null) {
  const forCar = car ? ` for my ${car.brand} ${car.model}` : "";
  const size = rim ? ` in ${rim} inch` : "";
  return buildWhatsAppLink(
    `Hi Punjab Tyre, I'm interested in Advantec ${d.name} alloy wheels in ${f.name}${size}${forCar}. Please confirm stock and the final price.\n\nPhoto & details: ${wheelLink(advantecSlug(d, f), rim, pcd ?? car?.pcd ?? null)}`,
  );
}

type Props = {
  /** Show the catalogue's own car / size / PCD filters (the Advantec page). Leave false when a parent filters. */
  filters?: boolean;
  car?: CarPcd | null;
  rim?: number | null;
  pcd?: string | null;
};

/** Advantec Wheels catalogue: a grid of designs; each opens a detail view with every finish, size, PCD, offset and MRP. */
export function AdvantecCatalogue({ filters = false, car: carProp = null, rim: rimProp = null, pcd: pcdProp = null }: Props) {
  const [ownCar, setOwnCar] = useState<CarPcd | null>(null);
  const [ownRim, setOwnRim] = useState<number | null>(null);
  const [ownPcd, setOwnPcd] = useState<string | null>(null);
  const car = filters ? ownCar : carProp;
  const rim = filters ? ownRim : rimProp;
  const pcd = filters ? ownPcd : pcdProp;

  const [open, setOpen] = useState<{ d: number; f: number } | null>(null);

  useEffect(() => {
    if (!filters) return;
    try {
      const found = findCarPcd(new URLSearchParams(window.location.search).get("car"));
      if (found) {
        setOwnCar(found);
        setOwnPcd(found.pcd);
      }
    } catch {
      /* ignore */
    }
  }, [filters]);

  const allSizes = useMemo(() => ADVANTEC_DESIGNS.flatMap((d) => d.finishes[0].sizes), []);
  const rims = useMemo(
    () => uniq(allSizes.filter((s) => !pcd || s.pcd.includes(pcd)).map((s) => s.rim)).sort((a, b) => a - b),
    [allSizes, pcd],
  );
  const pcds = useMemo(
    () =>
      uniq(allSizes.filter((s) => !rim || s.rim === rim).flatMap((s) => s.pcd)).sort(
        (a, b) => parseFloat(a) - parseFloat(b) || parseFloat(a.split("x")[1]) - parseFloat(b.split("x")[1]),
      ),
    [allSizes, rim],
  );

  const visible = useMemo(
    () => ADVANTEC_DESIGNS.map((d, i) => ({ d, i })).filter(({ d }) => d.finishes[0].sizes.some((s) => fits(s, rim, pcd))),
    [rim, pcd],
  );

  const pickCar = (slug: string) => {
    const found = findCarPcd(slug);
    setOwnCar(found);
    setOwnPcd(found ? found.pcd : null);
    setOwnRim(null);
    if (found) trackEvent("alloy_car_select", { car: found.slug, pcd: found.pcd, brand_page: "advantec" });
  };

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (step: number) =>
      setOpen((o) => {
        if (!o) return o;
        const n = ADVANTEC_DESIGNS[o.d].finishes.length;
        return { d: o.d, f: (o.f + step + n) % n };
      }),
    [],
  );
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, move]);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
      active ? "border-black bg-black text-white" : "border-black/10 bg-white text-black/70 hover:border-black/30"
    }`;

  const od = open ? ADVANTEC_DESIGNS[open.d] : null;
  const of = open && od ? od.finishes[open.f] : null;
  const ofSizes = of ? of.sizes.filter((s) => fits(s, rim, pcd)) : [];
  const groups = od ? uniq(od.finishes.map((f) => groupOf(f.name))) : [];

  return (
    <div data-track-location="advantec_catalogue">
      {filters && (
        <div className="mb-6 space-y-3">
          <div className="max-w-xl rounded-2xl bg-[#202125] p-4">
            <label htmlFor="advantec-car" className="flex items-center gap-2 text-sm font-bold text-white">
              <Car className="h-4 w-4 text-[#ff8a80]" />
              Select your car
            </label>
            <div className="relative mt-2">
              <select
                id="advantec-car"
                value={car?.slug ?? ""}
                onChange={(e) => pickCar(e.target.value)}
                className="h-12 w-full appearance-none rounded-xl border border-black/10 bg-white px-4 pr-10 text-[15px] text-black outline-none"
              >
                <option value="">All cars — show every design</option>
                {CAR_PCD_BRANDS.map((b) => (
                  <optgroup key={b} label={b}>
                    {CAR_PCDS.filter((x) => x.brand === b).map((x) => (
                      <option key={x.slug} value={x.slug}>
                        {x.model}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-black/60" />
            </div>
            <p className="mt-2 text-xs text-white/70">
              {car
                ? `Your ${car.model} uses a ${car.pcd} stud pattern (PCD). We confirm centre bore and offset for your exact variant before fitting.`
                : "Car not listed? Use the size and PCD filters below, or WhatsApp us your car model."}
            </p>
          </div>
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by rim size">
            <span className="w-12 shrink-0 text-[11px] font-bold uppercase tracking-wide text-black/40">Size</span>
            <button type="button" className={chip(rim === null)} onClick={() => setOwnRim(null)}>
              All
            </button>
            {rims.map((r) => (
              <button key={r} type="button" className={chip(rim === r)} onClick={() => setOwnRim(r)}>
                {r}″
              </button>
            ))}
          </div>
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by PCD">
            <span className="w-12 shrink-0 text-[11px] font-bold uppercase tracking-wide text-black/40">PCD</span>
            <button
              type="button"
              className={chip(pcd === null)}
              onClick={() => {
                setOwnPcd(null);
                setOwnCar(null);
              }}
            >
              All
            </button>
            {pcds.map((p) => (
              <button
                key={p}
                type="button"
                className={chip(pcd === p)}
                onClick={() => {
                  setOwnPcd(p);
                  if (car && car.pcd !== p) setOwnCar(null);
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-sm text-black/55">
        <strong className="text-black">
          {visible.length} design{visible.length === 1 ? "" : "s"}
        </strong>
        {car ? ` for your ${car.model}` : ""}
        {rim ? ` in ${rim}″` : ""}
        {pcd && !car ? ` · PCD ${pcd}` : ""} · tap a design to see all 20 finishes and prices
      </p>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-black/15 p-6 text-sm text-black/60">
          No Advantec design in this size{car ? ` for the ${car.model}` : pcd ? ` for PCD ${pcd}` : ""}.{" "}
          <a
            href={buildWhatsAppLink(
              `Hi Punjab Tyre, which Advantec alloy wheels fit ${car ? `my ${car.brand} ${car.model}` : `PCD ${pcd}`}${rim ? ` in ${rim} inch` : ""}?`,
            )}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#128C7E] underline"
          >
            Ask us on WhatsApp
          </a>
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {visible.map(({ d, i }) => {
            const matching = d.finishes.flatMap((f) => f.sizes.filter((s) => fits(s, rim, pcd)));
            const from = Math.min(...matching.map((s) => s.mrp));
            const sizes = uniq(matching.map((s) => s.rim)).sort((a, b) => a - b);
            const colours = uniq(d.finishes.map((f) => colourName(f.name)));
            return (
              <button
                key={d.name}
                type="button"
                onClick={() => {
                  setOpen({ d: i, f: 0 });
                  trackEvent("alloy_design_view", { brand: "advantec", design: d.name });
                }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E53935]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#111]">
                  <img
                    src={ADVANTEC_IMG(d.finishes[0].img)}
                    alt={`Advantec ${d.name} alloy wheel`}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-black">
                    {d.series} series
                  </span>
                </div>
                <div className="flex w-full flex-1 flex-col p-3.5 sm:p-5">
                  <h3 className="text-base font-bold tracking-tight text-black sm:text-xl">{d.name}</h3>
                  <p className="mt-0.5 text-xs text-black/50 sm:text-sm">{sizes.map((r) => `${r}″`).join(" · ")}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-1" aria-label={`${colours.length} colours`}>
                    {colours.map((c) => (
                      <span
                        key={c}
                        title={c}
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: COLOUR[c] ?? "#888" }}
                      />
                    ))}
                    <span className="ml-1 text-[11px] text-black/45">{d.finishes.length} finishes</span>
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-black/40">MRP from · set of 4</p>
                      <p className="text-lg font-bold text-black sm:text-xl">{inr(from)}</p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black text-white transition group-hover:bg-[#E53935]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-black/45">
        MRP is for a set of 4 alloy wheels, as per Advantec&apos;s current price list, and may change. Ask us on WhatsApp for
        the final price with tyres and fitting. Product images courtesy of Advantec Wheels.
      </p>

      {open && od && of && (
        <div
          className="fixed inset-0 z-[130] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Advantec ${od.name}`}
          onClick={close}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl md:grid-cols-[1fr_1fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#111] md:flex md:bg-[linear-gradient(to_bottom,#000_50%,#3d3d3d_50%)] md:items-center md:self-stretch">
              <img
                src={ADVANTEC_IMG(of.img)}
                alt={`Advantec ${od.name} alloy wheel in ${of.name} finish`}
                width={640}
                height={640}
                className="mx-auto h-[38vh] w-full object-contain sm:h-auto sm:aspect-square sm:object-cover"
              />
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous finish"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-black shadow hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next finish"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-black shadow hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
                {open.f + 1} / {od.finishes.length}
              </span>
            </div>

            <div className="flex flex-col p-5 sm:p-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E53935]">
                Advantec · {od.series} series
              </p>
              <h3 className="mt-1 text-3xl font-bold tracking-tight text-black">{od.name}</h3>
              <p className="mt-1 text-base font-semibold text-black/70">{of.name}</p>

              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-black/40">
                  Sizes &amp; MRP{car ? ` for your ${car.model}` : ""}
                </p>
                <ul className="mt-2 divide-y divide-black/[0.06] rounded-2xl border border-black/[0.08]">
                  {ofSizes.map((s) => (
                    <li key={`${s.rim}-${s.width}`} className="flex items-start justify-between gap-4 px-4 py-3">
                      <div className="min-w-0">
                        <p className="font-bold text-black">
                          {s.rim}″ × {s.width}J <span className="ml-1 text-xs font-medium text-black/45">ET{s.offset}</span>
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-black/55">PCD {s.pcd.join(" · ")}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-bold text-black">{inr(s.mrp)}</p>
                        <p className="text-[10px] text-black/45">set of 4</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={askLink(od, of, car, rim, pcd)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-4 w-4" />
                Ask for this wheel on WhatsApp
              </a>
              <p className="mt-2 text-center text-[11px] text-black/45">We confirm fitment for your exact car before fitting.</p>
              <div className="mt-6 space-y-3 border-t border-black/[0.07] pt-5">
                <p className="text-sm font-bold text-black">Choose a finish</p>
                {groups.map((g) => (
                  <div key={g}>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-black/40">{g}</p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {od.finishes.map((f, k) =>
                        groupOf(f.name) !== g ? null : (
                          <button
                            key={f.name}
                            type="button"
                            title={f.name}
                            aria-label={f.name}
                            aria-pressed={k === open.f}
                            onClick={() => setOpen({ d: open.d, f: k })}
                            className={`h-11 w-11 overflow-hidden rounded-full bg-black ring-2 ring-offset-2 transition ${
                              k === open.f ? "ring-[#E53935]" : "ring-transparent hover:ring-black/20"
                            }`}
                          >
                            <img src={ADVANTEC_THUMB(f.img)} alt="" width={44} height={44} className="h-full w-full object-cover" />
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-black shadow hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

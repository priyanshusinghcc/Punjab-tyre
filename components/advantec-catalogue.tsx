"use client";

/* eslint-disable @next/next/no-img-element -- pre-compressed WebP files; plain <img> keeps the Vercel image quota free */

import { useCallback, useEffect, useMemo, useState } from "react";
import { Car, ChevronDown, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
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
import { trackEvent } from "@/lib/analytics";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const uniq = <T,>(a: T[]) => [...new Set(a)];

function sizeMatches(s: AdvantecSize, rim: number | null, pcd: string | null) {
  return (rim === null || s.rim === rim) && (pcd === null || s.pcd.includes(pcd));
}

function askLink(d: AdvantecDesign, f: AdvantecFinish, size: AdvantecSize | null, car: CarPcd | null) {
  const parts = [`Advantec ${d.name}`, f.name];
  if (size) parts.push(`${size.rim}x${size.width}J`);
  const forCar = car ? ` for my ${car.brand} ${car.model}` : "";
  return buildWhatsAppLink(
    `Hi Punjab Tyre, I'm interested in ${parts.join(", ")} alloy wheels${forCar}. Please confirm stock and the final price.`,
  );
}

function SizeTable({ sizes, compact = false }: { sizes: AdvantecSize[]; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-black/[0.07] bg-white">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-[#f6f6f7] text-[10px] font-bold uppercase tracking-wide text-black/50 sm:text-[11px]">
          <tr>
            <th className="px-3 py-2">Size</th>
            <th className="px-3 py-2">PCD</th>
            {!compact && <th className="px-3 py-2">Offset</th>}
            <th className="whitespace-nowrap px-3 py-2 text-right">MRP</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((s) => (
            <tr key={`${s.rim}-${s.width}`} className="border-t border-black/[0.05] align-top">
              <td className="whitespace-nowrap px-3 py-2 font-bold text-black">
                {s.rim}″ × {s.width}J
                {compact && <span className="block text-[10px] font-medium text-black/45">ET{s.offset}</span>}
              </td>
              <td className="px-3 py-2 text-black/65">{s.pcd.join(", ")}</td>
              {!compact && <td className="whitespace-nowrap px-3 py-2 text-black/65">ET{s.offset}</td>}
              <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-black">{inr(s.mrp)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Props = {
  /** Show the catalogue's own car / size / PCD filters (the Advantec page). Leave false when a parent filters. */
  filters?: boolean;
  car?: CarPcd | null;
  rim?: number | null;
  pcd?: string | null;
};

/** Full Advantec Wheels catalogue: every design and finish with sizes, PCD, offset and MRP. */
export function AdvantecCatalogue({ filters = false, car: carProp = null, rim: rimProp = null, pcd: pcdProp = null }: Props) {
  const [ownCar, setOwnCar] = useState<CarPcd | null>(null);
  const [ownRim, setOwnRim] = useState<number | null>(null);
  const [ownPcd, setOwnPcd] = useState<string | null>(null);
  const car = filters ? ownCar : carProp;
  const rim = filters ? ownRim : rimProp;
  const pcd = filters ? ownPcd : pcdProp;

  const [chosen, setChosen] = useState<Record<string, number>>({});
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
    () =>
      ADVANTEC_DESIGNS.map((d, i) => ({ d, i, sizes: d.finishes[0].sizes.filter((s) => sizeMatches(s, rim, pcd)) })).filter(
        (x) => x.sizes.length > 0,
      ),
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
      setOpen((o) => (o ? { d: o.d, f: (o.f + step + ADVANTEC_DESIGNS[o.d].finishes.length) % ADVANTEC_DESIGNS[o.d].finishes.length } : o)),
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

  const lbDesign = open ? ADVANTEC_DESIGNS[open.d] : null;
  const lbFinish = open && lbDesign ? lbDesign.finishes[open.f] : null;

  return (
    <div data-track-location="advantec_catalogue">
      {filters && (
        <div className="space-y-3">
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

      <p className={`${filters ? "mt-4" : ""} text-sm font-semibold text-black`}>
        {visible.length} Advantec design{visible.length === 1 ? "" : "s"}
        {car ? ` for ${car.model}` : ""}
        {rim ? ` in ${rim}″` : ""}
        {pcd && !car ? ` · PCD ${pcd}` : ""} · 20 finishes each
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
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {visible.map(({ d, i }) => {
            const fIdx = chosen[d.name] ?? 0;
            const f = d.finishes[fIdx];
            const sizes = f.sizes.filter((s) => sizeMatches(s, rim, pcd));
            const from = Math.min(...d.finishes.flatMap((x) => x.sizes.filter((s) => sizeMatches(s, rim, pcd)).map((s) => s.mrp)));
            return (
              <article key={d.name} className="flex flex-col rounded-3xl border border-black/[0.06] bg-[#f3f4f6] p-3 sm:p-4">
                <div className="flex items-start justify-between gap-3 px-1">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-black sm:text-2xl">Advantec {d.name}</h3>
                    <p className="text-xs text-black/50">
                      {d.series} series · {uniq(d.finishes[0].sizes.map((s) => `${s.rim}″`)).join(" / ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-black/45">MRP from</p>
                    <p className="text-lg font-bold text-[#D32F2F]">{inr(from)}</p>
                    <p className="text-[10px] text-black/45">set of 4</p>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                  <button
                    type="button"
                    onClick={() => setOpen({ d: i, f: fIdx })}
                    className="group relative aspect-square overflow-hidden rounded-2xl bg-black"
                    aria-label={`View Advantec ${d.name} in ${f.name}`}
                  >
                    <img
                      src={ADVANTEC_IMG(f.img)}
                      alt={`Advantec ${d.name} alloy wheel in ${f.name} finish at Punjab Tyre Rohtak`}
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </button>
                  <div className="flex min-w-0 flex-col gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-black/45">
                        Finish {fIdx + 1} of {d.finishes.length}
                      </p>
                      <p className="text-sm font-bold text-black">{f.name}</p>
                    </div>
                    <SizeTable sizes={sizes} compact />
                    <a
                      href={askLink(d, f, sizes.length === 1 ? sizes[0] : null, car)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-sm font-bold text-white hover:bg-[#1fb857]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Ask for this wheel
                    </a>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-10 gap-1.5" role="group" aria-label={`${d.name} finishes`}>
                  {d.finishes.map((x, k) => (
                    <button
                      key={x.name}
                      type="button"
                      title={x.name}
                      aria-label={x.name}
                      aria-pressed={k === fIdx}
                      onClick={() => setChosen((c) => ({ ...c, [d.name]: k }))}
                      className={`aspect-square overflow-hidden rounded-lg border-2 bg-black ${
                        k === fIdx ? "border-[#E53935]" : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img src={ADVANTEC_THUMB(x.img)} alt="" width={64} height={64} loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-black/45">
        MRP is for a set of 4 alloy wheels, as per Advantec&apos;s current price list, and may change. Ask us on WhatsApp for
        the final price with tyres and fitting. Product images courtesy of Advantec Wheels.
      </p>

      {open && lbDesign && lbFinish && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Advantec ${lbDesign.name} ${lbFinish.name}`}
          onClick={close}
        >
          <div
            className="grid max-h-[92vh] w-full max-w-4xl gap-4 overflow-y-auto rounded-2xl bg-white p-4 md:grid-cols-[1.1fr_1fr] md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={ADVANTEC_IMG(lbFinish.img)}
                alt={`Advantec ${lbDesign.name} alloy wheel in ${lbFinish.name} finish`}
                className="mx-auto w-full rounded-xl bg-black object-contain"
              />
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous finish"
                className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-black"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next finish"
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-black"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E53935]">
                Advantec · {lbDesign.series} series
              </p>
              <h3 className="mt-1 text-2xl font-bold text-black">{lbDesign.name}</h3>
              <p className="mt-1 text-sm text-black/60">
                {lbFinish.name} · finish {open.f + 1} of {lbDesign.finishes.length}
              </p>
              <div className="mt-4">
                <SizeTable sizes={lbFinish.sizes} />
              </div>
              <a
                href={askLink(lbDesign, lbFinish, null, car)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-4 w-4" />
                Ask for this wheel on WhatsApp
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

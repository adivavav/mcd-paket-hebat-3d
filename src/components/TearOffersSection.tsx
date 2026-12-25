"use client";

import { useState, useRef } from "react";
import { Plus, Scissors } from "lucide-react";
import gsap from "gsap";
import { PROMO_OFFERS, PromoOffer, formatRupiah } from "@/data/mcd-data";
import { useOrderStore } from "@/store/order-store";

/*
  Organic jagged paper-rip seam coordinates from top (y=0) to bottom (y=100)
  in normalized 0..100 percentage space. Both halves share the exact same seam!
*/
const RIP_POINTS: [number, number][] = [
  [52.0, 0],
  [50.2, 4.5],
  [53.4, 9],
  [49.1, 14],
  [51.8, 19],
  [48.2, 24.5],
  [51.5, 29.5],
  [47.8, 35],
  [50.9, 40.5],
  [48.6, 46],
  [52.4, 51.5],
  [49.2, 57],
  [51.6, 62.5],
  [48.0, 68],
  [51.2, 73.5],
  [48.7, 79],
  [52.5, 84.5],
  [49.6, 90],
  [51.8, 95],
  [49.4, 100],
];

const LEFT_CLIP_POLY = `polygon(0% 0%, ${RIP_POINTS.map(
  ([x, y]) => `${x}% ${y}%`
).join(", ")}, 0% 100%)`;

const RIGHT_CLIP_POLY = `polygon(${RIP_POINTS.map(
  ([x, y]) => `${x}% ${y}%`
).join(", ")}, 100% 100%, 100% 0%)`;

const SVG_RIP_PATH = RIP_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`
).join(" ");

/* Complete Full-Bleed Promo Poster Content (rendered cleanly inside both halves & underlying layer) */
function PosterCanvas({
  offer,
  showTearEdge,
  edgeSide,
}: {
  offer: PromoOffer;
  showTearEdge?: boolean;
  edgeSide?: "left" | "right";
}) {
  return (
    <div
      className="promo-rays relative flex h-full w-full flex-col items-center justify-center px-4 sm:px-10 pt-20 pb-40 md:pt-16 md:pb-28"
      style={{ backgroundColor: offer.bgColor }}
    >
      {/* Circled Price Stamp (Absolute Top Right — never pushes food card down!) */}
      <div className="pointer-events-none absolute right-4 top-16 sm:right-16 sm:top-24 z-10">
        <div
          className="flex flex-col items-center justify-center rounded-[999px] border-[3px] px-3.5 py-1.5 sm:px-5 sm:py-2 -rotate-6 shadow-lg"
          style={{
            borderColor: offer.badgeColor,
            color: offer.badgeColor,
          }}
        >
          <span className="text-[10px] sm:text-[11px] font-extrabold line-through opacity-80 tabular-nums">
            {formatRupiah(offer.originalPrice)}
          </span>
          <span className="font-display text-xl sm:text-4xl leading-none tabular-nums">
            {formatRupiah(offer.promoPrice)}
          </span>
        </div>
      </div>

      {/* Giant Poster Headline */}
      <div
        className="font-display shrink-0 text-center uppercase leading-[0.86] drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
        style={{
          fontSize: "clamp(3rem, 10vw, 8.2rem)",
          color: offer.titleColor,
        }}
      >
        <div>{offer.titleLine1}</div>
        <div>{offer.titleLine2}</div>
      </div>

      {/* Food Preview Card — shrink-0 so image is NEVER squished or cut off */}
      <div className="mt-3 sm:mt-4 shrink-0 w-full max-w-[310px] sm:max-w-[420px] aspect-[16/9] overflow-hidden rounded-2xl sm:rounded-3xl border-[3px] sm:border-4 border-[#FAF3E6]/95 shadow-2xl">
        <img
          src={offer.item.image}
          alt={offer.item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
          draggable={false}
        />
      </div>

      {/* Crisp White Torn Paper Fiber Edge along the jagged rip seam (visible while tearing!) */}
      {showTearEdge && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Paper shadow */}
          <path
            d={SVG_RIP_PATH}
            fill="none"
            stroke="rgba(25,8,2,0.42)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            transform={edgeSide === "left" ? "translate(-0.35 0)" : "translate(0.35 0)"}
          />
          {/* White torn inner paper fibers */}
          <path
            d={SVG_RIP_PATH}
            fill="none"
            stroke="#FAF3E6"
            strokeWidth="6"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </div>
  );
}

export default function TearOffersSection() {
  const [idx, setIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const [isTearing, setIsTearing] = useState(false);

  const leftHalfRef = useRef<HTMLDivElement>(null);
  const rightHalfRef = useRef<HTMLDivElement>(null);
  const underPosterRef = useRef<HTMLDivElement>(null);
  const addItem = useOrderStore((s) => s.addItem);

  const current = PROMO_OFFERS[idx];
  const behind = PROMO_OFFERS[nextIdx];

  const triggerTear = (targetIdx: number) => {
    const normalized = (targetIdx + PROMO_OFFERS.length) % PROMO_OFFERS.length;
    if (normalized === idx || isTearing) return;

    setNextIdx(normalized);
    setIsTearing(true);

    requestAnimationFrame(() => {
      const leftEl = leftHalfRef.current;
      const rightEl = rightHalfRef.current;
      const underEl = underPosterRef.current;
      if (!leftEl || !rightEl) {
        setIdx(normalized);
        setIsTearing(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setIdx(normalized);
          setIsTearing(false);
          gsap.set([leftEl, rightEl], {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            scale: 1,
          });
          if (underEl) gsap.set(underEl, { scale: 1 });
        },
      });

      // Stage 1: Crisp paper-rip snap down the jagged center seam (revealing next poster crack!)
      tl.fromTo(
        leftEl,
        { x: 0, y: 0, rotation: 0 },
        { x: -18, y: 4, rotation: -1.6, duration: 0.16, ease: "power2.out" },
        0
      )
        .fromTo(
          rightEl,
          { x: 0, y: 0, rotation: 0 },
          { x: 18, y: 6, rotation: 1.8, duration: 0.16, ease: "power2.out" },
          0
        )
        // Stage 2: Dramatic peel-apart and fall off screen with gravity
        .to(
          leftEl,
          {
            x: "-62vw",
            y: "14vh",
            rotation: -16,
            opacity: 0,
            duration: 0.56,
            ease: "power3.in",
          },
          0.16
        )
        .to(
          rightEl,
          {
            x: "62vw",
            y: "18vh",
            rotation: 18,
            opacity: 0,
            duration: 0.56,
            ease: "power3.in",
          },
          0.16
        );

      if (underEl) {
        tl.fromTo(
          underEl,
          { scale: 0.96 },
          { scale: 1, duration: 0.62, ease: "power2.out" },
          0.08
        );
      }
    });
  };

  return (
    <section
      id="offers"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden select-none"
      style={{ backgroundColor: behind.bgColor }}
    >
      {/* Underlying Next Poster (revealed right through the jagged tear crack!) */}
      <div
        ref={underPosterRef}
        className="absolute inset-0 z-0"
      >
        <PosterCanvas offer={behind} />
      </div>

      {/* Interactive Front Poster Stage — Click Anywhere to Rip Open! */}
      <div
        onClick={() => triggerTear(idx + 1)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerTear(idx + 1);
          }
        }}
        className="relative z-10 flex-1 w-full min-h-[100svh] cursor-pointer"
        aria-label="Klik poster untuk menyobek dan melihat promo berikutnya"
      >
        {!isTearing ? (
          /* Idle unified poster — zero seam until pressed */
          <div className="absolute inset-0">
            <PosterCanvas offer={current} />
          </div>
        ) : (
          /* Active Torn Halves — Exact jagged polygon split with white paper fiber edge */
          <>
            <div
              ref={leftHalfRef}
              className="pointer-events-none absolute inset-0 origin-top-left drop-shadow-[12px_10px_22px_rgba(0,0,0,0.45)]"
              style={{ clipPath: LEFT_CLIP_POLY }}
            >
              <PosterCanvas offer={current} showTearEdge edgeSide="left" />
            </div>
            <div
              ref={rightHalfRef}
              className="pointer-events-none absolute inset-0 origin-top-right drop-shadow-[-12px_10px_22px_rgba(0,0,0,0.45)]"
              style={{ clipPath: RIGHT_CLIP_POLY }}
            >
              <PosterCanvas offer={current} showTearEdge edgeSide="right" />
            </div>
          </>
        )}

        {/* Right-edge Serrated Pull Tab ("Sobek di sini") — hidden on tiny phones to keep poster clean */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerTear(idx + 1);
          }}
          className="hidden sm:flex ticket-serrated absolute right-0 top-1/2 z-30 -translate-y-1/2 bg-[#FAF3E6] px-2.5 py-6 text-[11px] font-black uppercase tracking-widest text-[#2B110D] shadow-2xl transition hover:px-3.5 cursor-pointer flex-col items-center gap-2"
          aria-label="Sobek poster untuk promo berikutnya"
        >
          <Scissors className="h-4 w-4 text-[#C81912]" />
          <span className="[writing-mode:vertical-rl]">Sobek di sini</span>
        </button>
      </div>

      {/* Bottom Dark Band: Details | 1-5 Picker & CTA Aligned on ONE Compact Row on Mobile! */}
      <div
        className="absolute inset-x-0 bottom-0 z-30 w-full px-3.5 sm:px-8 py-3.5 sm:py-4 transition-colors duration-500"
        style={{ backgroundColor: (isTearing ? behind : current).bottomBandColor }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 md:grid md:grid-cols-12 md:items-center md:gap-4 text-[#FAF3E6]">
          <div className="md:col-span-4">
            <div className="font-display text-xl sm:text-2xl leading-none">
              {(isTearing ? behind : current).titleLine1}{" "}
              {(isTearing ? behind : current).titleLine2}
            </div>
            <p className="mt-1 text-[11px] sm:text-sm leading-snug text-[#FAF3E6]/85 line-clamp-2">
              {(isTearing ? behind : current).subtitle}
            </p>
          </div>

          {/* Mobile: Numbers 1..5 AND Compact CTA side-by-side in ONE row! Desktop: 2 separate grid columns */}
          <div className="flex items-center justify-between gap-2 md:contents">
            <div className="md:col-span-4 flex items-center justify-start md:justify-center gap-1.5 sm:gap-2">
              {PROMO_OFFERS.map((offer, i) => {
                const isActive = i === (isTearing ? nextIdx : idx);
                return (
                  <button
                    key={offer.id}
                    type="button"
                    onClick={() => triggerTear(i)}
                    className={`font-display flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-lg sm:rounded-xl border-2 text-sm sm:text-lg transition-all cursor-pointer ${
                      isActive
                        ? "border-[#FAF3E6] -rotate-6 scale-105 sm:scale-110 shadow-lg"
                        : "border-white/25 opacity-75 hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor: offer.bgColor,
                      color: offer.titleColor,
                    }}
                    aria-label={`Lihat promo nomor ${offer.num}`}
                  >
                    {offer.num}
                  </button>
                );
              })}
            </div>

            <div className="md:col-span-4 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  addItem(
                    {
                      ...current.item,
                      id: `promo-${current.id}`,
                      shortName: `${current.item.shortName} (Promo)`,
                      price: current.promoPrice,
                    },
                    `Promo #${current.num}`
                  )
                }
                className="btn-tactile-cream inline-flex shrink-0 items-center gap-1.5 rounded-xl sm:rounded-2xl px-3.5 py-2 sm:px-6 sm:py-3.5 text-[11px] sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Ambil Promo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

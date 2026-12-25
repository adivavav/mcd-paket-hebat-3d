"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MENU_BOOK_SPREADS, formatRupiah, MenuItem } from "@/data/mcd-data";
import { useOrderStore } from "@/store/order-store";
import { assetPath } from "@/lib/asset-path";

/* 20-point starburst behind the stand-up editorial dish */
function StarburstBackdrop() {
  const points: string[] = [];
  const spikes = 20;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 48 : 35;
    const angle = (i * Math.PI) / spikes;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 h-full w-full scale-110 text-[#F5DEC0]"
      aria-hidden="true"
    >
      <polygon points={points.join(" ")} fill="currentColor" />
    </svg>
  );
}

/* Magazine Left Page (Full-bleed glossy editorial spread) */
function MagazineLeftPage({
  spread,
  onPrevCorner,
  canTurnPrev,
}: {
  spread: (typeof MENU_BOOK_SPREADS)[number];
  onPrevCorner?: () => void;
  canTurnPrev?: boolean;
}) {
  const isBurgerSpread = spread.id === "daging-sapi";
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between p-6 sm:p-9 select-none overflow-hidden"
      style={{ backgroundColor: spread.leftAccentBg }}
    >
      {/* Glossy magazine paper arch highlight + soft center fold shadow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 22%, rgba(255,255,255,0.18) 68%, rgba(43,17,13,0.06) 88%, rgba(43,17,13,0.24) 100%)",
        }}
      />

      {/* Magazine Top Folio */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#7A120A]/70">
        <span>Edisi Menu Mekdi</span>
        <span className="tabular-nums">0{spread.pageNumber} / 0{MENU_BOOK_SPREADS.length}</span>
      </div>

      {/* Category Editorial Title */}
      <div className="relative z-10 mt-1">
        <h2 className="font-display text-4xl sm:text-6xl leading-[0.92] text-[#7A120A]">
          {spread.categoryTitle}
        </h2>
      </div>

      {/* Stand-Up Dish Visual */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <div className="relative flex h-52 w-60 sm:h-64 sm:w-72 items-center justify-center">
          <StarburstBackdrop />
          {isBurgerSpread ? (
            <img
              src={assetPath("/images/burger-deluxe-real.png?v=2")}
              alt={spread.categoryTitle}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-full w-full object-contain drop-shadow-[10px_14px_16px_rgba(43,17,13,0.32)]"
              draggable={false}
            />
          ) : (
            <div className="relative z-10 h-44 w-56 sm:h-52 sm:w-64 overflow-hidden rounded-lg border-[4px] border-[#FAF3E6] shadow-[8px_14px_24px_rgba(43,17,13,0.3)] -rotate-1">
              <img
                src={spread.featuredImage}
                alt={spread.categoryTitle}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          )}
        </div>
      </div>

      <p className="relative z-10 text-xs sm:text-sm font-bold text-[#2B110D]/90">
        {spread.tagline}
      </p>

      {/* Subtle magazine corner peel to flip back */}
      {canTurnPrev && onPrevCorner && (
        <button
          onClick={onPrevCorner}
          className="group absolute bottom-0 left-0 z-20 flex h-14 w-14 items-end justify-start cursor-pointer"
          aria-label="Balik halaman sebelumnya"
          title="Balik halaman sebelumnya"
        >
          <span
            className="block h-7 w-7 transition-all duration-500 ease-out group-hover:h-11 group-hover:w-11"
            style={{
              background:
                "linear-gradient(225deg, transparent 49%, rgba(43,17,13,0.12) 50%, #F7E8D0 52%, #E5CEAC 100%)",
              borderTopRightRadius: "4px",
            }}
          />
        </button>
      )}
    </div>
  );
}

/* Magazine Right Page (Airy glossy paper menu list) */
function MagazineRightPage({
  spread,
  qtyById,
  onAdd,
  onNextCorner,
  canTurnNext,
}: {
  spread: (typeof MENU_BOOK_SPREADS)[number];
  qtyById: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onNextCorner: () => void;
  canTurnNext: boolean;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#FBF6EC] p-6 sm:p-9 overflow-hidden">
      {/* Glossy magazine curve lighting: soft fold shadow on left -> luminous curve -> satin right edge */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(43,17,13,0.2) 0%, rgba(43,17,13,0.05) 9%, rgba(255,255,255,0.55) 26%, rgba(255,255,255,0.05) 62%, rgba(43,17,13,0.04) 100%)",
        }}
      />

      {/* Magazine Editorial Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#2B110D]/10 pb-2.5">
        <span className="text-[11px] font-bold tracking-wide text-[#2B110D]/65">
          Ketuk menu untuk mencap &amp; menambahkan
        </span>
        <span className="font-display text-lg text-[#D92B11] tabular-nums">
          0{spread.pageNumber}
        </span>
      </div>

      {/* Menu List */}
      <div className="relative z-10 my-2 flex-1 divide-y divide-[#2B110D]/8">
        {spread.items.map((item) => {
          const count = qtyById[item.id] ?? 0;
          return (
            <div
              key={item.id}
              onClick={(e) => {
                e.stopPropagation();
                onAdd(item);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onAdd(item);
                }
              }}
              className="group relative flex w-full items-center justify-between gap-3 py-3 text-left transition-colors duration-200 hover:bg-[#F2E5CE]/55 px-2 rounded-lg cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.shortName}
                  className="h-12 w-14 sm:h-14 sm:w-16 shrink-0 rounded-md object-cover shadow-xs"
                  draggable={false}
                />
                <div className="min-w-0">
                  <div className="font-extrabold text-xs sm:text-sm text-[#2B110D] truncate">
                    {item.name}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#2B110D]/68 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <div className="font-display text-base sm:text-lg text-[#2B110D] tabular-nums">
                  {formatRupiah(item.price)}
                </div>
                <div className="text-[10px] font-bold text-[#2B110D]/50 tabular-nums">
                  {item.nutrition.kalori} kkal · {item.weightGrams} g
                </div>
                {count > 0 && (
                  <span className="mt-1 inline-block -rotate-2 rounded border-2 border-[#C81912] bg-[#FBF6EC] px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#C81912]">
                    DITAMBAHKAN ×{count}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Soft Glossy Magazine Corner Peel to Flip Forward */}
      {canTurnNext && (
        <button
          onClick={onNextCorner}
          className="group absolute bottom-0 right-0 z-20 flex h-14 w-14 items-end justify-end cursor-pointer"
          aria-label="Balik ke halaman berikutnya"
          title="Balik halaman berikutnya"
        >
          <span
            className="block h-7 w-7 transition-all duration-500 ease-out group-hover:h-11 group-hover:w-11"
            style={{
              background:
                "linear-gradient(135deg, transparent 49%, rgba(43,17,13,0.12) 50%, #F4E6CE 52%, #E2CBA7 100%)",
              borderTopLeftRadius: "4px",
            }}
          />
        </button>
      )}
    </div>
  );
}

export default function MenuBookSection() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);
  const [mobilePageSide, setMobilePageSide] = useState<"left" | "right">("right");
  const touchStartX = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { items, addItem } = useOrderStore();

  const qtyById = items.reduce<Record<string, number>>((acc, ci) => {
    acc[ci.item.id] = ci.qty;
    return acc;
  }, {});

  const totalSpreads = MENU_BOOK_SPREADS.length;

  const goToSpread = (target: number) => {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, target));
    if (clamped === spreadIdx) return;

    // Identify the active leaf being turned so it gets a smooth elevated sheen while gliding
    const leafIdx = clamped > spreadIdx ? spreadIdx : clamped;
    setTurningLeaf(leafIdx);
    setSpreadIdx(clamped);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setTurningLeaf(null);
    }, 1050);
  };

  const handleAdd = (item: MenuItem) => addItem(item);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -45) goToSpread(spreadIdx + 1);
    else if (dx > 45) goToSpread(spreadIdx - 1);
    touchStartX.current = null;
  };

  return (
    <section
      id="menu-book"
      className="wood-table relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-4 sm:px-8 pt-24 pb-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="leaf-shadows absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 flex-col items-center justify-center">
        {/* DESKTOP & TABLET: Sleek Full-Bleed Glossy Magazine (No Heavy Textbook Cover) */}
        <div
          className="hidden md:block relative w-full max-w-[1060px] md:h-[490px] lg:h-[540px]"
          style={{ perspective: "2800px" }}
        >
          {/* Soft realistic table shadow beneath the open magazine */}
          <div className="pointer-events-none absolute -inset-x-3 -bottom-5 top-4 rounded-xl bg-[#1C0A02]/55 blur-2xl" />

          {/* Open Magazine Paper Spread */}
          <div
            className="relative h-full w-full rounded-[3px] bg-[#FBF6EC] ring-1 ring-black/15"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Whisper-thin fanned magazine sheets peeking 3px on left & right */}
            <div className="pointer-events-none absolute inset-y-[2px] -left-[3px] w-[3px] bg-gradient-to-r from-[#DFCBB0] to-[#F5E9D6] shadow-sm" />
            <div className="pointer-events-none absolute inset-y-[2px] -right-[3px] w-[3px] bg-gradient-to-l from-[#DFCBB0] to-[#F5E9D6] shadow-sm" />

            {/* Static Base Left Page (Spread 0 Left) */}
            <div
              className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-[3px]"
              style={{ transform: "translateZ(0px)" }}
            >
              <MagazineLeftPage spread={MENU_BOOK_SPREADS[0]} />
            </div>

            {/* Static Base Right Page (Last Spread Right) */}
            <div
              className="absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-[3px]"
              style={{ transform: "translateZ(0px)" }}
            >
              <MagazineRightPage
                spread={MENU_BOOK_SPREADS[totalSpreads - 1]}
                qtyById={qtyById}
                onAdd={handleAdd}
                onNextCorner={() => goToSpread(0)}
                canTurnNext={false}
              />
            </div>

            {/* Silky Double-Sided Glossy Magazine Sheets */}
            {MENU_BOOK_SPREADS.slice(0, totalSpreads - 1).map((spread, i) => {
              const isFlipped = i < spreadIdx;
              const isTurning = turningLeaf === i;
              const stackZ = isTurning
                ? 24
                : isFlipped
                ? (i + 1) * 2
                : (totalSpreads - i) * 2;
              const isTopRight = !isFlipped && i === spreadIdx;
              const isTopLeft = isFlipped && i === spreadIdx - 1;

              return (
                <div
                  key={spread.id}
                  className="absolute inset-y-0 left-1/2 w-1/2"
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                    transition:
                      "transform 1050ms cubic-bezier(0.22, 1, 0.36, 1)",
                    transform: isFlipped
                      ? `translateZ(${stackZ}px) rotateY(-180deg)`
                      : `translateZ(${stackZ}px) rotateY(0deg)`,
                    zIndex: stackZ,
                    pointerEvents: isTopRight || isTopLeft ? "auto" : "none",
                  }}
                >
                  {/* FRONT FACE: Spread i Right Page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-[3px] bg-[#FBF6EC]"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "translateZ(0.4px)",
                      boxShadow: isTurning
                        ? "14px 12px 32px rgba(28,10,2,0.26)"
                        : "none",
                    }}
                  >
                    <MagazineRightPage
                      spread={spread}
                      qtyById={qtyById}
                      onAdd={handleAdd}
                      onNextCorner={() => goToSpread(i + 1)}
                      canTurnNext={true}
                    />
                    {/* Glossy moving sheen while page turns */}
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                      style={{
                        opacity: isTurning ? 1 : 0,
                        background:
                          "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.42) 50%, rgba(43,17,13,0.12) 85%)",
                      }}
                    />
                  </div>

                  {/* BACK FACE: Spread i+1 Left Page */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-[3px]"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg) translateZ(0.4px)",
                      boxShadow: isTurning
                        ? "-14px 12px 32px rgba(28,10,2,0.26)"
                        : "none",
                    }}
                  >
                    <MagazineLeftPage
                      spread={MENU_BOOK_SPREADS[i + 1]}
                      onPrevCorner={() => goToSpread(i)}
                      canTurnPrev={true}
                    />
                    {/* Glossy moving sheen on reverse face */}
                    <div
                      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                      style={{
                        opacity: isTurning ? 1 : 0,
                        background:
                          "linear-gradient(255deg, transparent 20%, rgba(255,255,255,0.35) 50%, rgba(43,17,13,0.1) 85%)",
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* Subtle Saddle-Stitch Center Magazine Fold Line */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 z-50 w-[1px] bg-black/20"
              style={{ transform: "translateX(-50%) translateZ(30px)" }}
            />
          </div>
        </div>

        {/* MOBILE: Compact Single-Page Magazine View (no awkward blank bottom gap) */}
        <div className="md:hidden w-full max-w-[420px] rounded-xl bg-[#FBF6EC] shadow-2xl ring-1 ring-black/15 overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#2B110D]/10 bg-[#F3E6D3] px-3.5 py-2 text-[11px] font-extrabold text-[#2B110D]">
            <span>
              Hal. 0{MENU_BOOK_SPREADS[spreadIdx].pageNumber} ·{" "}
              {MENU_BOOK_SPREADS[spreadIdx].categoryTitle}
            </span>
            <button
              onClick={() =>
                setMobilePageSide((s) => (s === "right" ? "left" : "right"))
              }
              className="rounded-full bg-[#C81912] px-2.5 py-0.5 text-[10px] font-extrabold text-[#FAF3E6]"
            >
              {mobilePageSide === "right" ? "Lihat Cover" : "Lihat Daftar"}
            </button>
          </div>
          <div className="bg-[#FBF6EC]">
            {mobilePageSide === "left" ? (
              <div className="min-h-[380px]">
                <MagazineLeftPage spread={MENU_BOOK_SPREADS[spreadIdx]} />
              </div>
            ) : (
              <MagazineRightPage
                spread={MENU_BOOK_SPREADS[spreadIdx]}
                qtyById={qtyById}
                onAdd={handleAdd}
                onNextCorner={() => goToSpread(spreadIdx + 1)}
                canTurnNext={spreadIdx < totalSpreads - 1}
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Magazine Spread Switcher — Single Clean Row on Mobile & Desktop */}
      <div className="relative z-10 mx-auto mt-5 flex w-full max-w-[900px] items-center justify-center gap-2 sm:gap-4 text-[#FAF3E6]">
        <button
          onClick={() => goToSpread(spreadIdx - 1)}
          disabled={spreadIdx === 0}
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-black/30 hover:bg-black/50 disabled:opacity-30 transition cursor-pointer"
          aria-label="Halaman majalah sebelumnya"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto py-1">
          {MENU_BOOK_SPREADS.map((sp, idx) => (
            <button
              key={sp.id}
              onClick={() => goToSpread(idx)}
              className="flex shrink-0 flex-col items-center gap-1 px-1.5 cursor-pointer"
            >
              <span
                className={`text-[11px] sm:text-sm font-extrabold whitespace-nowrap transition ${
                  idx === spreadIdx
                    ? "text-[#FAF3E6]"
                    : "text-[#FAF3E6]/55 hover:text-[#FAF3E6]/85"
                }`}
              >
                {sp.categoryTitle}
              </span>
              <span
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === spreadIdx ? "w-7 bg-[#FFC72C]" : "w-3 bg-[#FAF3E6]/25"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => goToSpread(spreadIdx + 1)}
          disabled={spreadIdx === totalSpreads - 1}
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-black/30 hover:bg-black/50 disabled:opacity-30 transition cursor-pointer"
          aria-label="Halaman majalah berikutnya"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

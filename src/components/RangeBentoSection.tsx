"use client";

import { useState, useRef } from "react";
import { Plus } from "lucide-react";
import gsap from "gsap";
import { RANGE_TABS, RangeTabKey, formatRupiah } from "@/data/mcd-data";
import { useOrderStore } from "@/store/order-store";

const TAB_ORDER: RangeTabKey[] = ["burgers", "chicken", "combos"];

export default function RangeBentoSection() {
  const [activeTab, setActiveTab] = useState<RangeTabKey>("burgers");
  const gridRef = useRef<HTMLDivElement>(null);
  const addItem = useOrderStore((s) => s.addItem);

  const tabData = RANGE_TABS[activeTab];

  const handleSwitchTab = (key: RangeTabKey) => {
    if (key === activeTab) return;
    setActiveTab(key);

    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".bento-card");
      gsap.fromTo(
        cards,
        { rotateY: -65, opacity: 0.2, y: 12 },
        {
          rotateY: 0,
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "back.out(1.2)",
        }
      );
    }
  };

  return (
    <section
      id="range"
      className="wall-plaster relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden px-4 sm:px-8 pt-24 pb-12 transition-colors duration-700"
      style={{ backgroundColor: tabData.wallColor }}
    >
      <div className="leaf-shadows absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        {/* Top Category Tab Switcher — Single Compact Row on Mobile */}
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3.5 sm:gap-7 overflow-x-auto pb-1">
            {TAB_ORDER.map((key) => {
              const isActive = key === activeTab;
              return (
                <button
                  key={key}
                  onClick={() => handleSwitchTab(key)}
                  className={`font-display shrink-0 whitespace-nowrap text-2xl sm:text-5xl transition-all cursor-pointer ${
                    isActive
                      ? "text-[#FAF3E6] scale-105"
                      : "text-[#FAF3E6]/40 hover:text-[#FAF3E6]/75"
                  }`}
                >
                  {RANGE_TABS[key].label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] sm:text-sm font-bold text-[#FAF3E6]/90 max-w-xs">
            <span className="sm:hidden">Geser ke samping untuk lihat 6 pilihan favorit.</span>
            <span className="hidden sm:inline">
              Enam pilihan favorit di setiap kategori. Ketuk tombol{" "}
              <span className="font-extrabold">+</span> untuk langsung masuk pesanan.
            </span>
          </p>
        </div>

        {/* Mobile: Horizontal Snap Carousel | Desktop: Asymmetric 6-Card Bento Grid */}
        <div
          ref={gridRef}
          className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 sm:gap-4 perspective-1000"
        >
          {tabData.cards.map((card, idx) => {
            const spanClass =
              idx === 0
                ? "lg:row-span-2"
                : idx === 1
                ? "lg:col-span-2"
                : "";
            return (
              <div
                key={`${activeTab}-${card.item.id}-${idx}`}
                className={`bento-card group relative flex w-[78vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none flex-col justify-between overflow-hidden rounded-3xl p-4 sm:p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 ${spanClass}`}
                style={{
                  backgroundColor: card.cardBg,
                  color: card.textColor,
                }}
              >
                {/* Visual */}
                <div
                  className={`relative overflow-hidden rounded-2xl ${
                    idx === 0
                      ? "aspect-[4/3] lg:aspect-[4/4.2]"
                      : idx === 1
                      ? "aspect-[16/8]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={card.item.image}
                    alt={card.item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Info & Circular + Button */}
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl sm:text-3xl leading-none truncate">
                      {card.item.shortName}
                    </h3>
                    {(idx === 0 || idx === 1) && (
                      <p className="mt-1.5 text-xs leading-snug opacity-80 line-clamp-2">
                        {card.item.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-baseline gap-2.5">
                      <span className="font-display text-xl tabular-nums">
                        {formatRupiah(card.item.price)}
                      </span>
                      <span className="text-[11px] font-bold opacity-65 tabular-nums">
                        {card.item.nutrition.kalori} kkal
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => addItem(card.item)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                    style={{
                      backgroundColor: card.accentBtnBg,
                      color: card.accentBtnText,
                    }}
                    aria-label={`Tambah ${card.item.name}`}
                  >
                    <Plus className="h-5 w-5 stroke-[2.75]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

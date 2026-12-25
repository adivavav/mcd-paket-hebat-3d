"use client";

import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Plus, Check } from "lucide-react";
import gsap from "gsap";
import { HERO_COMBOS, formatRupiah } from "@/data/mcd-data";
import { useOrderStore } from "@/store/order-store";

export default function HeroCombosSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [addedFlash, setAddedFlash] = useState(false);
  const foodRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const addItem = useOrderStore((s) => s.addItem);

  const current = HERO_COMBOS[activeIdx];

  const switchCombo = (nextIdx: number) => {
    const normalized = (nextIdx + HERO_COMBOS.length) % HERO_COMBOS.length;
    if (normalized === activeIdx) return;

    const dir = nextIdx > activeIdx ? 1 : -1;
    setActiveIdx(normalized);

    if (foodRef.current) {
      gsap.fromTo(
        foodRef.current,
        { x: dir * 60, y: -18, opacity: 0, scale: 0.94 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "back.out(1.4)",
        }
      );
    }
    if (wordRef.current) {
      gsap.fromTo(
        wordRef.current,
        { y: 22, opacity: 0.2, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
      );
    }
  };

  const handleAdd = () => {
    addItem(current.item);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1200);
  };

  return (
    <section
      id="hero"
      className="wall-plaster relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-16 sm:pt-20 pb-5 sm:pb-7 px-3.5 sm:px-8 transition-colors duration-700"
      style={{ backgroundColor: current.wallColor }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 45) {
          switchCombo(dx < 0 ? activeIdx + 1 : activeIdx - 1);
        }
        touchStartX.current = null;
      }}
    >
      {/* Drifting leaf shadows */}
      <div className="leaf-shadows absolute inset-0 z-0" />

      {/* Breadcrumb pill (from McD Indonesia) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between pt-2">
        <a
          href="#menu-book"
          className="inline-flex items-center gap-1.5 rounded-full bg-black/15 px-3.5 py-1 text-xs font-bold tracking-wider uppercase backdrop-blur-sm transition hover:bg-black/25"
          style={{ color: current.accentInk }}
        >
          <span>← MENU</span>
          <span className="opacity-60">/</span>
          <span>{current.item.badge}</span>
        </a>
        <div
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-black/15 px-3.5 py-1 text-xs font-bold backdrop-blur-sm"
          style={{ color: current.accentInk }}
        >
          <span>Geser atau klik panah untuk ganti paket</span>
        </div>
      </div>

      {/* Center Stage: Giant Wall Typography Behind + Editorial Outline/Reflection Through Card */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1360px] flex-col items-center justify-center py-2">
        <div className="relative flex w-full flex-col items-center">
          {/* Layer 1 (Behind): Solid Giant Wall Typography */}
          <div
            ref={wordRef}
            className="font-display pointer-events-none select-none text-center uppercase leading-[0.84] tracking-tight"
            style={{
              fontSize: "clamp(4.6rem, 15.5vw, 13.5rem)",
              color: current.wallTextColor,
            }}
          >
            {current.wallWord}
          </div>

          {/* Layer 2 (Foreground): Studio Food Combo Card Overlapping the Giant Letters */}
          <div
            ref={foodRef}
            className="relative z-10 -mt-7 sm:-mt-11 md:-mt-14 w-full max-w-[650px]"
          >
            <div className="relative mx-auto aspect-[16/9.5] w-full overflow-hidden rounded-3xl shadow-[0_28px_60px_rgba(43,17,13,0.42)] ring-1 ring-white/20">
              <img
                src={current.item.image}
                alt={current.item.name}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-bottom"
              />
              {/* Subtle top glass sheen reflection */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>
          </div>

          {/* Layer 3 (Front Glass Reflection): Outlined + Soft-Light Echo aligned 1:1 with Layer 1 so overlapped letters stay 100% readable! */}
          <div
            aria-hidden="true"
            className="font-display pointer-events-none absolute top-0 left-1/2 z-20 w-full -translate-x-1/2 select-none text-center uppercase leading-[0.84] tracking-tight opacity-65"
            style={{
              fontSize: "clamp(4.6rem, 15.5vw, 13.5rem)",
              color: "transparent",
              WebkitTextStroke: `2px ${current.wallTextColor}`,
              textShadow: "0 4px 18px rgba(255,255,255,0.16)",
            }}
          >
            {current.wallWord}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Weight/Kcal & Description | Combo Switcher | Price & Add CTA */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-5 md:grid-cols-12">
        {/* Left: Weight, Kcal, and Authentic McD Copy */}
        <div className="md:col-span-4" style={{ color: current.accentInk }}>
          <div className="flex items-baseline gap-3">
            <span className="font-display tabular-nums text-4xl sm:text-5xl leading-none">
              {current.item.nutrition.kalori.toFixed(0)} kkal
            </span>
            <span className="text-sm font-extrabold opacity-85 tabular-nums">
              · {current.item.weightGrams} g
            </span>
          </div>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed opacity-95 max-w-md">
            <strong className="font-extrabold">{current.item.name}.</strong>{" "}
            {current.item.description}
          </p>
        </div>

        {/* Center: Combo Switcher */}
        <div
          className="md:col-span-4 flex items-center justify-center gap-3 sm:gap-4"
          style={{ color: current.accentInk }}
        >
          <button
            onClick={() => switchCombo(activeIdx - 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/15 transition hover:bg-black/30 cursor-pointer"
            aria-label="Paket sebelumnya"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            {HERO_COMBOS.map((combo, idx) => (
              <button
                key={combo.id}
                onClick={() => switchCombo(idx)}
                className="group flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <span
                  className={`text-xs sm:text-sm font-extrabold transition ${
                    idx === activeIdx ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  {combo.tabLabel}
                </span>
                <span
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === activeIdx ? "w-7 bg-current" : "w-3 bg-current opacity-30"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => switchCombo(activeIdx + 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-black/15 transition hover:bg-black/30 cursor-pointer"
            aria-label="Paket berikutnya"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right: Price & Tactile Cream CTA */}
        <div className="md:col-span-4 flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4">
          <div
            className="font-display tabular-nums text-2xl sm:text-4xl"
            style={{ color: current.accentInk }}
          >
            {formatRupiah(current.item.price)}
          </div>
          <button
            onClick={handleAdd}
            className="btn-tactile-cream inline-flex items-center justify-center gap-2 rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            {addedFlash ? (
              <>
                <Check className="h-4 w-4" />
                <span>Ditambahkan!</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>Tambah ke Pesanan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

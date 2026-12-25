"use client";

import { useState, useEffect, useRef } from "react";
import { Info, Plus, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BEEF_BURGER_LAYERS,
  HERO_COMBOS,
  OFFICIAL_NUTRITION_DISCLAIMER,
  PAKET_HEBAT_NUTRITION,
} from "@/data/mcd-data";
import { useOrderStore } from "@/store/order-store";

gsap.registerPlugin(ScrollTrigger);

export default function BurgerLayersSection() {
  const [activeLayerCount, setActiveLayerCount] = useState(1);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const addItem = useOrderStore((s) => s.addItem);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() =>
        setActiveLayerCount(BEEF_BURGER_LAYERS.length)
      );
      return () => cancelAnimationFrame(raf);
    }
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop: luxurious 420vh sticky scroll runway so each piece lands slowly & deliberately
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const stepped =
            Math.floor(self.progress * BEEF_BURGER_LAYERS.length) + 1;
          const count = Math.min(
            BEEF_BURGER_LAYERS.length,
            Math.max(1, stepped)
          );
          setActiveLayerCount((prev) => (prev === count ? prev : count));
        },
      });
    });

    // Mobile/Tablet: smoother, slower progression while still completing before burger leaves view
    mm.add("(max-width: 1023px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "center 15%",
        scrub: true,
        onUpdate: (self) => {
          const stepped =
            Math.floor(self.progress * BEEF_BURGER_LAYERS.length) + 1;
          const count = Math.min(
            BEEF_BURGER_LAYERS.length,
            Math.max(1, stepped)
          );
          setActiveLayerCount((prev) => (prev === count ? prev : count));
        },
      });
    });

    return () => mm.revert();
  }, []);

  const visibleLayers = BEEF_BURGER_LAYERS.slice(0, activeLayerCount);
  const currentLayer = BEEF_BURGER_LAYERS[activeLayerCount - 1];
  const runningKcal = visibleLayers.reduce((sum, l) => sum + l.kcal, 0);
  const runningGrams = visibleLayers.reduce((sum, l) => sum + l.weightGrams, 0);

  return (
    <section
      ref={sectionRef}
      id="burger-layers"
      className="wall-plaster relative w-full bg-[#E69F8A] lg:h-[420vh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-3.5 sm:px-8 pt-20 sm:pt-24 pb-8 sm:pb-10">
        <div className="leaf-shadows absolute inset-0 z-0" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between gap-6">
        {/* Giant Vermilion Live Counter Behind Burger */}
        <div className="flex flex-col items-center text-center">
          <div className="font-display tabular-nums leading-[0.96] text-[#D92B11] select-none text-[clamp(4.2rem,14vw,11.5rem)]">
            {runningKcal.toLocaleString("id-ID", {
              minimumFractionDigits: activeLayerCount === BEEF_BURGER_LAYERS.length ? 1 : 0,
              maximumFractionDigits: 1,
            })}{" "}
            kkal
          </div>
          <div className="mt-3 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#7A120A] tabular-nums">
            Bobot Paket: {runningGrams} g · Layer {activeLayerCount} /{" "}
            {BEEF_BURGER_LAYERS.length}
          </div>
        </div>

        {/* Main 3-Column Stage: Left Copy | Center 3D Layered Burger | Right Ingredient Table */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Headline & Active Layer Story */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] text-[#7A120A]">
              Tujuh lapis.
              <br />
              Seratus persen
              <br />
              sapi Australia.
            </h2>

            <div className="rounded-2xl bg-[#FAF3E6]/75 p-4 backdrop-blur-sm border border-[#7A120A]/15">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#D92B11]">
                Sedang Mendarat
              </div>
              <p className="mt-1 text-sm font-bold text-[#2B110D]">
                {currentLayer.name}.{" "}
                <span className="font-normal text-[#2B110D]/80">
                  {currentLayer.note}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => addItem(HERO_COMBOS[0].item)}
                className="btn-tactile-red inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah Paket HeBat</span>
              </button>
              <button
                onClick={() => setShowDisclaimer((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FAF3E6]/80 px-4 py-3 text-xs font-extrabold text-[#7A120A] transition hover:bg-[#FAF3E6] cursor-pointer"
              >
                <Info className="h-4 w-4" />
                <span>Uji Lab McD</span>
              </button>
            </div>
          </div>

          {/* Center: 7 Independent Photorealistic Burger Pieces Stacking One by One */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center py-1 sm:py-2">
            <div className="relative h-[270px] w-[290px] sm:h-[340px] sm:w-[360px] flex items-end justify-center scale-[0.84] sm:scale-100 origin-bottom">
              {/* Soft warm ambient floor shadow */}
              <div className="pointer-events-none absolute bottom-3 h-8 w-64 rounded-full bg-[#61110E]/30 blur-xl" />

              {BEEF_BURGER_LAYERS.map((layer, idx) => {
                const isLanded = idx < activeLayerCount;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setActiveLayerCount(idx + 1)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveLayerCount(idx + 1);
                      }
                    }}
                    style={{
                      zIndex: idx + 1,
                      bottom: `${layer.bottomOffsetPx}px`,
                      width: `${layer.widthPx}px`,
                      opacity: isLanded ? 1 : 0,
                      transform: isLanded
                        ? "translate(-50%, 0px) scale(1)"
                        : "translate(-50%, -130px) scale(0.9)",
                      pointerEvents: isLanded ? "auto" : "none",
                    }}
                    className="absolute left-1/2 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    title={`${layer.name} (${layer.kcal} kkal)`}
                  >
                    <img
                      src={layer.image}
                      alt={layer.name}
                      loading="lazy"
                      decoding="async"
                      style={{
                        transform: `scaleY(${layer.scaleY ?? 1})`,
                        transformOrigin: "bottom center",
                      }}
                      className="w-full h-auto object-contain drop-shadow-[0_10px_14px_rgba(43,17,13,0.28)] select-none"
                      draggable={false}
                    />
                  </div>
                );
              })}
            </div>

            <p className="mt-1 text-xs font-bold text-[#7A120A]/80">
              Scroll perlahan atau klik baris bahan di samping untuk melihat tiap piece mendarat
            </p>
          </div>

          {/* Right: 7-Row Ingredient Spec Table + Official 5 McD Nutrition Cards */}
          <div className="lg:col-span-4 space-y-4">
            <div className="divide-y divide-[#7A120A]/15">
              {[...BEEF_BURGER_LAYERS].reverse().map((layer) => {
                const origIdx = BEEF_BURGER_LAYERS.findIndex(
                  (l) => l.id === layer.id
                );
                const isActive = origIdx === activeLayerCount - 1;
                const isLanded = origIdx < activeLayerCount;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayerCount(origIdx + 1)}
                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs sm:text-sm transition-all cursor-pointer rounded-lg ${
                      isActive
                        ? "bg-[#7A120A] font-extrabold text-[#FAF3E6] shadow-md"
                        : isLanded
                        ? "text-[#2B110D] font-bold hover:bg-[#7A120A]/10"
                        : "text-[#2B110D]/45 font-medium hover:bg-[#7A120A]/10"
                    }`}
                  >
                    <span>{layer.name}</span>
                    <span className="tabular-nums whitespace-nowrap ml-3">
                      {layer.weightGrams} g · {layer.kcal} kkal
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Official 5 McD Indonesia Nutrition Stat Boxes */}
            <div className="rounded-2xl bg-[#FAF3E6] p-3.5 shadow-lg">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A120A]">
                  Kandungan Nutrisi Resmi Paket HeBat
                </span>
                <span className="text-[11px] font-bold text-[#2B110D]/60">
                  McD Indonesia
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-[#F8C5B8]/60 p-2 text-center">
                  <div className="text-[10px] font-bold text-[#7A120A]">Kalori</div>
                  <div className="text-sm font-extrabold tabular-nums text-[#2B110D]">
                    {PAKET_HEBAT_NUTRITION.kalori.toFixed(1).replace(".", ",")} kkal
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8C5B8]/60 p-2 text-center">
                  <div className="text-[10px] font-bold text-[#7A120A]">Gula</div>
                  <div className="text-sm font-extrabold tabular-nums text-[#2B110D]">
                    {PAKET_HEBAT_NUTRITION.gula.toFixed(1).replace(".", ",")} g
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8C5B8]/60 p-2 text-center">
                  <div className="text-[10px] font-bold text-[#7A120A]">Garam</div>
                  <div className="text-sm font-extrabold tabular-nums text-[#2B110D]">
                    {PAKET_HEBAT_NUTRITION.garam.toFixed(1).replace(".", ",")} mg
                  </div>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-[#F8C5B8]/60 p-2 text-center">
                  <div className="text-[10px] font-bold text-[#7A120A]">Lemak</div>
                  <div className="text-sm font-extrabold tabular-nums text-[#2B110D]">
                    {PAKET_HEBAT_NUTRITION.lemak.toFixed(1).replace(".", ",")} g
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8C5B8]/60 p-2 text-center">
                  <div className="text-[10px] font-bold text-[#7A120A]">
                    Lemak Jenuh
                  </div>
                  <div className="text-sm font-extrabold tabular-nums text-[#2B110D]">
                    {PAKET_HEBAT_NUTRITION.lemakJenuh.toFixed(1).replace(".", ",")} g
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Official Lab Disclaimer Popover */}
      {showDisclaimer && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
          <div className="relative max-w-lg rounded-3xl bg-[#FAF3E6] p-6 shadow-2xl">
            <button
              onClick={() => setShowDisclaimer(false)}
              className="absolute right-4 top-4 rounded-full bg-[#2B110D]/10 p-1.5 text-[#2B110D] hover:bg-[#2B110D]/20 cursor-pointer"
              aria-label="Tutup informasi nutrisi"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-2xl text-[#C81912]">
              Disclaimer Informasi Nutrisi
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#2B110D]/85">
              {OFFICIAL_NUTRITION_DISCLAIMER}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowDisclaimer(false)}
                className="btn-tactile-red rounded-xl px-5 py-2.5 text-xs font-extrabold cursor-pointer"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

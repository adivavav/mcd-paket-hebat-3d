"use client";

import { useState } from "react";
import { assetPath } from "@/lib/asset-path";

interface PlaygroundPiece {
  id: string;
  label: string;
  image: string;
  x: number;
  y: number;
  rot: number;
}

const INITIAL_PIECES: PlaygroundPiece[] = [
  { id: "p1", label: "Paket HeBat", image: assetPath("/images/hero-paket-hebat.jpg"), x: -220, y: 18, rot: -10 },
  { id: "p2", label: "PaNas 1", image: assetPath("/images/hero-panas-1.jpg"), x: -70, y: 34, rot: 8 },
  { id: "p3", label: "Big Mac®", image: assetPath("/images/hero-big-mac.jpg"), x: 95, y: 26, rot: -6 },
  { id: "p4", label: "McNuggets®", image: assetPath("/images/hero-nuggets.jpg"), x: 235, y: 12, rot: 12 },
];

export default function FooterPlaygroundSection() {
  const [pieces, setPieces] = useState<PlaygroundPiece[]>(INITIAL_PIECES);

  const knockPiece = (id: string) => {
    setPieces((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              x: p.x + (Math.random() - 0.5) * 140,
              y: Math.max(-70, Math.min(45, p.y - 45 + Math.random() * 60)),
              rot: p.rot + (Math.random() - 0.5) * 70,
            }
          : p
      )
    );
  };

  return (
    <footer
      id="footer-playground"
      className="wall-plaster relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#E5C58E] px-4 sm:px-8 pt-24 pb-8 text-[#2B110D]"
    >
      <div className="leaf-shadows absolute inset-0 z-0" />

      {/* Center Interactive 3D Letters + Knockable Food Playground */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1360px] flex-col items-center justify-center py-8">
        <div
          className="font-display select-none text-center leading-[0.82] text-[#D92B11]"
          style={{
            fontSize: "clamp(5.5rem, 22vw, 19rem)",
            textShadow:
              "0 6px 0 #9E1908, 0 12px 0 #7A120A, 0 24px 36px rgba(43,17,13,0.32)",
          }}
        >
          MEKDI
        </div>

        {/* Interactive Knockable Food Tokens */}
        <div className="relative -mt-4 sm:-mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-2">
          {pieces.map((p) => (
            <button
              key={p.id}
              onClick={() => knockPiece(p.id)}
              onMouseEnter={() => knockPiece(p.id)}
              style={{
                transform: `translate3d(${p.x * 0.18}px, ${p.y * 0.4}px, 0) rotate(${p.rot}deg)`,
              }}
              className="group h-20 w-24 sm:h-28 sm:w-36 overflow-hidden rounded-2xl border-[3px] sm:border-4 border-[#FAF3E6] shadow-[0_18px_32px_rgba(43,17,13,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-grab active:cursor-grabbing"
              title={`Sentil ${p.label}!`}
            >
              <img
                src={p.image}
                alt={p.label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Self-Contained Dummy Project Footer Navigation */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] border-t border-[#2B110D]/15 pt-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
          {/* Left Tagline */}
          <div className="md:col-span-4">
            <p className="font-extrabold text-base leading-snug">
              Ayo, mainkan makanannya.
              <br />
              Lalu pesan betulan.
            </p>
            <p className="mt-2 text-xs text-[#2B110D]/75">
              Proyek showcase interaktif 3D berbasis konsep menu Paket HeBat.
            </p>
          </div>

          {/* Middle: Internal Section Anchors Only (No External Links) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-bold">
            <a href="#hero" className="hover:text-[#C81912]">Paket HeBat</a>
            <a href="#burger-layers" className="hover:text-[#C81912]">7 Lapis Burger</a>
            <a href="#menu-book" className="hover:text-[#C81912]">Majalah Menu</a>
            <a href="#range" className="hover:text-[#C81912]">Pilihan Menu</a>
            <a href="#offers" className="hover:text-[#C81912]">Poster Promo</a>
            <a href="#order" className="hover:text-[#C81912]">Pesan &amp; Kemas</a>
          </div>

          {/* Right: Opening Hours + Final CTA */}
          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="text-xs">
              <div className="font-extrabold">Buka Setiap Hari</div>
              <div className="text-[#2B110D]/80">
                Simulasi McDelivery &amp; Drive-Thru 24 Jam
              </div>
            </div>

            <a
              href="#order"
              className="btn-tactile-red shrink-0 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#2B110D]/10 pt-4 text-[11px] font-bold text-[#2B110D]/70">
          <span>© 2026 Mekdi Showcase · Dummy Project (Tidak Terafiliasi Resmi)</span>
          <div className="flex gap-4">
            <span>Mode Simulasi</span>
            <span>·</span>
            <span>Tanpa Transaksi Nyata</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

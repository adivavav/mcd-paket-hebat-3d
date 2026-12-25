import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import Poster3DStage from "@/components/Poster3DStage";

const playfair = Playfair_Display({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Poster Promosi 16:9 — Paket HeBat 3D Showcase",
  description: "Poster promosi 16:9 multi-device 3D website Paket HeBat",
};

export default function PromoPosterPage() {
  return (
    <div className="min-h-screen w-full bg-[#16110F] flex items-center justify-center overflow-auto">
      {/* Exact 16:9 Widescreen Agency Showcase Poster (1440x810) */}
      <div
        id="poster-canvas"
        className="relative h-[810px] w-[1440px] shrink-0 overflow-hidden bg-[#FAF6EE] text-[#1A1210] select-none"
      >
        {/* Clean Loomtak-Style Background Geometry:
            1. Subtle vertical light band on center-right
            2. Single smooth rounded-bottom-left crimson/terracotta arch flush to right edge */}
        <div
          className="pointer-events-none absolute top-0 right-[340px] h-[590px] w-[260px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(200,25,18,0.03) 0%, rgba(200,25,18,0.11) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 h-[620px] w-[520px] rounded-bl-[260px]"
          style={{
            background:
              "linear-gradient(180deg, #F4E0D8 0%, #E5A596 55%, #C83E2B 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 52% 62% at 16% 22%, rgba(255,255,255,0.8) 0%, transparent 72%)",
          }}
        />

        {/* LEFT EDITORIAL COLUMN — Exact Loomtak Top-Grouped Hierarchy */}
        <div className="relative z-20 flex h-full w-[480px] flex-col justify-between px-16 py-12">
          {/* Top Block: Brand Logo + Headline grouped tightly together (zero awkward middle gap!) */}
          <div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#C81912] shadow-lg">
                <svg
                  className="h-8 w-9"
                  viewBox="0 0 120 96"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14 88C14 38 28 10 40 10C52 10 58 38 60 62C62 38 68 10 80 10C92 10 106 38 106 88"
                    stroke="#FFC72C"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <div className="font-display text-2xl leading-none tracking-wide text-[#1A1210]">
                  MEKDI 3D
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-[#C81912]">
                  Interactive Showcase
                </div>
              </div>
            </div>

            <h1
              className={`${playfair.className} mt-9 text-[80px] font-normal leading-[1.01] tracking-[-0.025em] text-[#1A1210]`}
            >
              Designed.
              <br />
              Developed.
              <br />
              Delivered.
            </h1>
          </div>

          {/* Bottom Block: Clean 3-Line Signature (no orphan wrap!) */}
          <div>
            <div
              className={`${playfair.className} text-[48px] font-normal leading-none tracking-[-0.02em] text-[#1A1210]`}
            >
              Paket HeBat 3D
            </div>
            <div className="mt-2.5 text-[20px] font-medium text-[#1A1210]/85">
              #Website Development
            </div>
            <div className="mt-1 text-[16px] font-semibold tracking-wide text-[#C81912] whitespace-nowrap">
              Interactive 3D Food Showcase
            </div>
          </div>
        </div>

        {/* RIGHT 3D WEBGL STUDIO STAGE */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-[810px] w-[1020px]">
          <Poster3DStage />
        </div>
      </div>
    </div>
  );
}

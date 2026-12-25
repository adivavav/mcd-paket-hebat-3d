"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        ".preloader-bun-bottom",
        { y: 24, opacity: 0, scaleX: 0.7 },
        { y: 0, opacity: 1, scaleX: 1, duration: 0.28, ease: "back.out(1.7)" }
      )
        .fromTo(
          ".preloader-word-mid",
          { y: -36, opacity: 0, scale: 0.85 },
          { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: "bounce.out" },
          "-=0.08"
        )
        .fromTo(
          ".preloader-arches",
          { y: -44, opacity: 0, scale: 0.75 },
          { y: 0, opacity: 1, scale: 1, duration: 0.32, ease: "back.out(2)" },
          "-=0.1"
        )
        .fromTo(
          ".preloader-confetti",
          { scale: 0, opacity: 1 },
          {
            scale: 1,
            opacity: 0,
            x: (i) => Math.cos((i * Math.PI) / 4) * 95,
            y: (i) => Math.sin((i * Math.PI) / 4) * 70,
            rotation: (i) => i * 45,
            duration: 0.45,
            ease: "power3.out",
          },
          "-=0.1"
        )
        .to(".preloader-logo-group", {
          y: -260,
          x: -280,
          scale: 0.35,
          opacity: 0,
          duration: 0.42,
          ease: "power3.in",
        })
        .to(
          ".preloader-backdrop",
          {
            yPercent: -100,
            duration: 0.45,
            ease: "power4.inOut",
          },
          "-=0.28"
        );
    });

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  const confettiColors = [
    "#C81912",
    "#FFC72C",
    "#55A630",
    "#E89B00",
    "#C81912",
    "#FFC72C",
    "#55A630",
    "#D95D39",
  ];

  return (
    <div
      className="preloader-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-[#FFFFFF]"
      aria-hidden="true"
    >
      <div className="preloader-logo-group relative flex flex-col items-center">
        {/* Confetti ingredient burst */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {confettiColors.map((color, idx) => (
            <span
              key={idx}
              className="preloader-confetti absolute h-3 w-3 rounded-full"
              style={{
                backgroundColor: color,
                borderRadius: idx % 2 === 0 ? "9999px" : "2px",
              }}
            />
          ))}
        </div>

        {/* Golden Arches */}
        <svg
          className="preloader-arches h-16 w-20"
          viewBox="0 0 120 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 88C14 38 28 10 40 10C52 10 58 38 60 62C62 38 68 10 80 10C92 10 106 38 106 88"
            stroke="#FFC72C"
            strokeWidth="15"
            strokeLinecap="round"
          />
        </svg>

        {/* Wordmark */}
        <div className="preloader-word-mid font-display mt-1 text-4xl tracking-tight text-[#2B110D]">
          PAKET HEBAT
        </div>

        {/* Bottom bun bar */}
        <div className="preloader-bun-bottom mt-1.5 h-3.5 w-36 rounded-b-xl rounded-t-sm bg-[#2B110D]" />
      </div>
    </div>
  );
}

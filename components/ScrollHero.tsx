"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollHero() {
  const { t } = useLanguage();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 500));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#0E2A1D]">
      {/* Layer 1: Full-Bleed Sunlit Apple Orchard Background */}
      <Image
        src="/images/orchard/apples-sunlit.jpg"
        alt="Nutrifield High-Density Apple Orchard"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Soft top & bottom atmospheric gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0E2A1D]/35 via-transparent to-[#0E2A1D]/92"
      />

      {/* Layer 2: Giant Background Brand Typography ("NUTRIFIELD") with gentle parallax */}
      <div
        aria-hidden="true"
        style={{ transform: `translateY(${scrollY * 0.14}px)` }}
        className="pointer-events-none absolute inset-x-0 top-[22%] z-10 flex select-none justify-center overflow-hidden sm:top-[18%] lg:top-[15%]"
      >
        <span className="bg-gradient-to-b from-white/95 via-white/75 to-white/10 bg-clip-text text-[15.5vw] font-black uppercase leading-none tracking-[-0.04em] text-transparent drop-shadow-sm sm:text-[14.5vw]">
          NUTRIFIELD
        </span>
      </div>

      {/* Layer 3: Foreground Apple Canopy Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[55%] bg-gradient-to-t from-[#0E2A1D] via-[#0E2A1D]/70 to-transparent sm:h-[48%]"
      />

      {/* Layer 4: Foreground Details (Bottom Left Headline + Bottom Right Copy & CTAs) */}
      <div className="relative z-30 flex w-full flex-col justify-between gap-6 px-4 pb-10 pt-28 sm:gap-8 sm:px-8 sm:pb-12 sm:pt-36 lg:flex-row lg:items-end lg:px-12 lg:pb-14 xl:px-14">
        {/* Bottom Left: Big Headline */}
        <div className="max-w-xl lg:max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-black/30 px-3.5 py-1.5 text-[11px] font-semibold text-[#FBFCF8] backdrop-blur-md sm:px-4 sm:text-xs">
            {t({
              en: "Sonipat, Haryana • Science-Backed Farming",
              hi: "सोनीपत, हरियाणा • विज्ञान-आधारित खेती",
            })}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold leading-[1.08] tracking-tight text-white sm:mt-4 sm:text-5xl lg:text-[52px] xl:text-6xl">
            {t({
              en: "Better crops, backed by science.",
              hi: "विज्ञान से बेहतर फसलें।",
            })}
          </h1>
        </div>

        {/* Bottom Right: Description + Action Pills */}
        <div className="max-w-md space-y-4 sm:space-y-5">
          <p className="text-sm leading-relaxed text-[#EEF5EA]/95 sm:text-base">
            {t({
              en: "Nutrifield combines Lab-to-Soil diagnostics, precision crop nutrition, and certified virus-free HDP apple saplings to build healthier harvests for Indian farmers.",
              hi: "न्यूट्रीफील्ड भारतीय किसानों के लिए लैब-टू-सॉइल जांच, सटीक फसल पोषण और प्रमाणित वायरस-मुक्त HDP सेब के पौधे लेकर आता है।",
            })}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/agronomy-advisory"
              className="tap-target inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F2B705] px-6 py-3.5 text-sm font-bold text-[#14532D] shadow-lg transition hover:bg-[#e0a800] sm:flex-initial sm:px-7"
            >
              {t({ en: "Get free advice", hi: "मुफ्त सलाह लें" })}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/crop-nutrition"
              className="tap-target inline-flex flex-1 items-center justify-center rounded-full border border-white/50 bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25 sm:flex-initial sm:px-7"
            >
              {t({ en: "See products", hi: "उत्पाद देखें" })}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

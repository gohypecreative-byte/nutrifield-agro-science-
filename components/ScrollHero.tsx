"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Activity, ArrowRight, Droplets, RotateCcw, Sprout, Timer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollHero() {
  const { t } = useLanguage();
  const [scrollY, setScrollY] = useState(0);
  const [activeClip, setActiveClip] = useState<1 | 2>(1);
  const [contentRevealed, setContentRevealed] = useState(false);

  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const handedOffRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 500));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const switchToClip2 = () => {
    if (handedOffRef.current) return;
    handedOffRef.current = true;
    setActiveClip(2);
    const v2 = video2Ref.current;
    if (v2) {
      v2.currentTime = 0;
      v2.play().catch(() => {});
    }
  };

  const handleClip1TimeUpdate = () => {
    const v1 = video1Ref.current;
    if (!v1 || handedOffRef.current) return;
    const cutoff = Number.isFinite(v1.duration) && v1.duration > 1.5 ? v1.duration - 0.85 : 7.0;
    if (v1.currentTime >= cutoff) {
      switchToClip2();
    }
  };

  const handleSkip = () => {
    handedOffRef.current = true;
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (v1) v1.pause();
    setActiveClip(2);
    if (v2) {
      if (Number.isFinite(v2.duration) && v2.duration > 0.2) {
        v2.currentTime = v2.duration - 0.1;
      }
      v2.pause();
    }
    setContentRevealed(true);
  };

  const handleReplay = () => {
    handedOffRef.current = false;
    setContentRevealed(false);
    setActiveClip(1);
    const v1 = video1Ref.current;
    const v2 = video2Ref.current;
    if (v2) {
      v2.pause();
      v2.currentTime = 0;
    }
    if (v1) {
      v1.currentTime = 0;
      v1.play().catch(() => {});
    }
  };

  const scrollProgress = Math.min(scrollY / 360, 1);

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#0B2616]">
      {/* Layer 1: Seamless Two-Clip Hero Video Sequence */}
      <video
        ref={video1Ref}
        src="/videos/hero-clip-1.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleClip1TimeUpdate}
        onEnded={switchToClip2}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out ${
          activeClip === 1 ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <video
        ref={video2Ref}
        src="/videos/hero-clip-2.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={() => setContentRevealed(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out ${
          activeClip === 2 ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Soft top & bottom atmospheric gradients (deepens when hero content reveals) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0A2415]/45 via-[#0B2616]/15 to-[#091F12]/90 transition-opacity duration-1000 ${
          contentRevealed ? "opacity-100" : "opacity-40"
        }`}
      />

      {/* Layer 2: Large Center Nutrifield Wordmark Logo (animates in from left when video ends) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(0, ${-scrollProgress * 110}px, 0) scale(${
            1 - scrollProgress * 0.05
          })`,
          opacity: contentRevealed ? Math.max(0, 1 - scrollProgress * 1.15) : 0,
        }}
        className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex select-none justify-center px-6 transition-[transform,opacity] duration-300 ease-out will-change-transform sm:top-[17%] lg:top-[15%]"
      >
        <div
          className={`relative w-[78vw] max-w-[740px] transition-all duration-1000 ease-out ${
            contentRevealed ? "translate-x-0 opacity-95" : "-translate-x-12 opacity-0"
          }`}
        >
          <Image
            src="/images/blueprint/nutrifield-wordmark.png"
            alt="Nutrifield Agro Science"
            width={1200}
            height={400}
            priority
            className="h-auto w-full object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>

      {/* Layer 3: Bottom Gradient (deepens smoothly when hero content reveals) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[55%] bg-gradient-to-t from-[#081D11] via-[#0B2616]/75 to-transparent transition-opacity duration-1000 sm:h-[48%] ${
          contentRevealed ? "opacity-100" : "opacity-25"
        }`}
      />

      {/* Skip Intro Button (while video is playing) */}
      {!contentRevealed && (
        <div className="relative z-30 flex items-center justify-end px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12 xl:px-14">
          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/45 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            {t({ en: "Skip Intro", hi: "स्किप करें" })}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Layer 4: Foreground Details (Staggered smooth animation when video ends) */}
      <div
        aria-hidden={!contentRevealed}
        className={`absolute inset-x-0 bottom-0 z-30 flex w-full flex-col justify-between gap-6 px-4 pb-10 pt-36 sm:gap-8 sm:px-8 sm:pb-12 sm:pt-44 lg:flex-row lg:items-end lg:px-12 lg:pb-14 xl:px-14 ${
          contentRevealed ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Bottom Left: Tag, Heading, Subheading & CTA */}
        <div className="max-w-xl space-y-3.5 lg:max-w-2xl">
          <span
            style={{ transitionDelay: contentRevealed ? "0ms" : "0ms" }}
            className={`inline-flex items-center gap-2 rounded-full border border-[#567428] bg-[#364A18]/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#E2F0B2] shadow-sm transition-all duration-700 ease-out sm:text-xs ${
              contentRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B4E157]" aria-hidden="true" />
            {t({
              en: "Space-to-soil smart agriculture",
              hi: "स्पेस-टू-सॉइल स्मार्ट कृषि",
            })}
          </span>

          <h1
            style={{ transitionDelay: contentRevealed ? "120ms" : "0ms" }}
            className={`font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white transition-all duration-700 ease-out sm:text-4xl lg:text-[42px] xl:text-[48px] ${
              contentRevealed ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
            }`}
          >
            {t({
              en: "Connected intelligence, from orbit to the nanoscale",
              hi: "ऑर्बिट से नैनोस्केल तक जुड़ी स्मार्ट कृषि तकनीक",
            })}
          </h1>

          <p
            style={{ transitionDelay: contentRevealed ? "240ms" : "0ms" }}
            className={`max-w-xl text-sm leading-relaxed text-[#EEF5EA]/90 transition-all duration-700 ease-out sm:text-base ${
              contentRevealed ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
            }`}
          >
            {t({
              en: "We combine satellite GIS, IoT field sensors, AI and agricultural nanotechnology to grow more food with less water, fewer chemicals and a lighter footprint.",
              hi: "हम सैटेलाइट GIS, IoT सेंसर, AI और कृषि नैनोटेक्नोलॉजी को जोड़कर कम पानी और कम रसायन में अधिक उपज दिलाते हैं।",
            })}
          </p>

          <div
            style={{ transitionDelay: contentRevealed ? "360ms" : "0ms" }}
            className={`flex flex-wrap items-center gap-3 pt-1 transition-all duration-700 ease-out ${
              contentRevealed ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
            }`}
          >
            <Link
              href="#tech"
              className="tap-target inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F4B400] px-7 py-3.5 text-sm font-bold text-[#0F4D22] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e5a800]"
            >
            >
              {t({ en: "Explore Technologies", hi: "तकनीक देखें" })}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-3.5 text-xs font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/15"
            >
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t({ en: "Replay", hi: "फिर देखें" })}
            </button>
          </div>
        </div>

        {/* Bottom Right: 4 Standalone Floating Glass Cards */}
        <div
          style={{ transitionDelay: contentRevealed ? "220ms" : "0ms" }}
          className={`grid w-full max-w-sm grid-cols-2 gap-3.5 text-white transition-all duration-700 ease-out sm:gap-4 ${
            contentRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div
            style={{ animationDelay: "0s" }}
            className="animate-nf-float rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-br from-[#0F362B]/75 to-[#092019]/80 p-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38BDF8]/65"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#BAE6FD]">
              <span>{t({ en: "Soil moisture", hi: "मिट्टी की नमी" })}</span>
              <Droplets className="h-4 w-4 text-[#38BDF8]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-white">38%</p>
          </div>

          <div
            style={{ animationDelay: "0.7s" }}
            className="animate-nf-float rounded-2xl border border-[#8CE027]/40 bg-gradient-to-br from-[#184022]/75 to-[#0A2213]/80 p-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8CE027]/75"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#D9F99D]">
              <span>{t({ en: "NDVI health", hi: "NDVI स्वास्थ्य" })}</span>
              <Activity className="h-4 w-4 text-[#8CE027]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-[#B4E157]">0.82</p>
          </div>

          <div
            style={{ animationDelay: "1.4s" }}
            className="animate-nf-float rounded-2xl border border-[#34D399]/35 bg-gradient-to-br from-[#103828]/75 to-[#081F16]/80 p-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#34D399]/70"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#A7F3D0]">
              <span>{t({ en: "Soil pH", hi: "मिट्टी pH" })}</span>
              <Sprout className="h-4 w-4 text-[#34D399]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-[#6EE7B7]">6.4</p>
          </div>

          <div
            style={{ animationDelay: "2.1s" }}
            className="animate-nf-float rounded-2xl border border-[#F4B400]/45 bg-gradient-to-br from-[#2B3513]/75 to-[#102112]/80 p-4 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F4B400]/80"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#FDE68A]">
              <span>{t({ en: "Next irrigation", hi: "अगली सिंचाई" })}</span>
              <Timer className="h-4 w-4 text-[#F4B400]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold text-[#F4B400]">36 hrs</p>
          </div>
        </div>
      </div>
    </section>
  );
}

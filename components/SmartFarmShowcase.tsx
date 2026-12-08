"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CloudSun,
  Droplets,
  Layers,
  Leaf,
  MapPin,
  MessageSquare,
  Sprout,
  Wind,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface WeatherSummary {
  location: string;
  temperature: number;
  windSpeed: number;
  humidity?: number;
  condition: string;
}

export function SmartFarmShowcase() {
  const { t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState<"Shimla" | "Sonipat">("Shimla");
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/weather?city=${selectedCity}`)
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.current) {
          setWeather({
            location: data.location || selectedCity,
            temperature: data.current.temperature,
            windSpeed: data.current.windSpeed,
            humidity: data.current.humidity,
            condition: data.current.condition,
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedCity]);

  return (
    <section className="w-full bg-[#EEF5EA]/70">
      {/* Desktop: Exact Uploaded Banner with Clickable Button Overlays */}
      <div className="relative hidden w-full overflow-hidden lg:block">
        <Image
          src="/images/blueprint/smart-farm-banner.png"
          alt="Your Farm, Soil & Weather in One Place"
          width={2170}
          height={725}
          quality={95}
          sizes="100vw"
          className="block h-auto w-full object-cover"
        />

        {/* Interactive Shimla | Sonipat Pill Switcher */}
        <div
          style={{ left: "36.2%", top: "47.0%", width: "9.8%", height: "6.9%" }}
          className="absolute z-20 flex items-center rounded-full border border-[#E4D8BC] bg-[#FBF3DE] p-0.5 shadow-xs"
        >
          {(["Shimla", "Sonipat"] as const).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`flex h-full flex-1 cursor-pointer items-center justify-center rounded-full text-[clamp(10px,0.8vw,13px)] font-semibold transition ${
                selectedCity === city
                  ? "bg-[#225128] text-white shadow-xs"
                  : "text-[#3D4B3A]"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Live Weather Stats Overlay (updates when Shimla/Sonipat is clicked) */}
        <div
          style={{ left: "4.5%", top: "54.2%", width: "34.5%", height: "7.8%" }}
          className="absolute z-10 flex items-center bg-[#F6F9F0] pr-2"
        >
          {loading ? (
            <div className="h-4 w-40 animate-pulse rounded bg-[#DCE7D5]" />
          ) : weather ? (
            <div className="flex flex-wrap items-center gap-x-3 text-[clamp(11px,0.85vw,13px)]">
              <span className="border-r border-[#DCE4CE] pr-3 font-heading text-[clamp(16px,1.5vw,24px)] font-bold leading-none text-[#14532D]">
                {Math.round(weather.temperature)}°C
              </span>
              <span className="font-bold text-[#1E5E2F]">{weather.condition}</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#3C4B3E]">
                <Wind className="h-3.5 w-3.5 text-[#2F7BE8]" />
                {weather.windSpeed} km/h
              </span>
              {weather.humidity !== undefined && (
                <span className="inline-flex items-center gap-1 font-medium text-[#3C4B3E]">
                  <Droplets className="h-3.5 w-3.5 text-[#2F7BE8]" />
                  {weather.humidity}% RH
                </span>
              )}
            </div>
          ) : null}
        </div>

        {/* Clickable Overlay: Explore Digital Platform -> /digital-platform */}
        <Link
          href="/digital-platform"
          aria-label="Explore Digital Platform"
          style={{ left: "3.8%", top: "71.8%", width: "16.5%", height: "10%" }}
          className="absolute z-10 rounded-full"
        />

        {/* Clickable Overlay: 7-Day Farm Weather -> /weather */}
        <Link
          href="/weather"
          aria-label="7-Day Farm Weather"
          style={{ left: "21.1%", top: "71.8%", width: "13.8%", height: "10%" }}
          className="absolute z-10 rounded-full"
        />

        {/* Right Side: Orchard Video inside the exact banner media frame */}
        <div
          style={{ left: "48.8%", top: "8.4%", width: "47.4%", height: "74.0%" }}
          className="absolute z-10 overflow-hidden rounded-2xl bg-[#0E2A1D] shadow-md"
        >
          <video
            ref={videoRef}
            src="/videos/orchard-clip-3.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/orchard/red-apples-cluster.jpg"
            className="h-full w-full object-cover contrast-[1.04] saturate-[1.04]"
          />
        </div>
      </div>

      {/* Mobile & Tablet: Crisp Responsive Layout */}
      <div className="px-4 py-10 sm:px-8 sm:py-12 lg:hidden">
        <div className="relative grid w-full items-center gap-7 overflow-hidden rounded-3xl border border-[#DCE6D3] bg-gradient-to-br from-[#FBF9F2] via-[#F7F6EE] to-[#EFF4E8] p-5 shadow-[0_14px_40px_-14px_rgba(20,83,45,0.12)] sm:gap-9 sm:p-8">
        {/* Top-Left Botanical Leaves Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 140"
          className="pointer-events-none absolute left-0 top-0 z-0 h-20 w-24 opacity-90 sm:h-28 sm:w-36"
        >
          <defs>
            <linearGradient id="nfLeafTopA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8CC63E" />
              <stop offset="100%" stopColor="#3B7A1E" />
            </linearGradient>
            <linearGradient id="nfLeafTopB" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A3D65C" />
              <stop offset="100%" stopColor="#4F8D28" />
            </linearGradient>
          </defs>
          {/* Main hanging leaf */}
          <path
            d="M0,0 C34,6 64,26 68,66 C34,64 10,38 0,0 Z"
            fill="url(#nfLeafTopA)"
          />
          <path
            d="M4,4 C28,22 48,40 65,63"
            fill="none"
            stroke="#D6EF9E"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
          {/* Secondary upper leaf */}
          <path
            d="M28,0 C68,-2 104,10 124,38 C86,44 50,28 28,0 Z"
            fill="url(#nfLeafTopB)"
          />
          <path
            d="M34,2 C68,12 94,22 119,36"
            fill="none"
            stroke="#E3F5B8"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          {/* Small inner sprout leaf */}
          <path
            d="M0,26 C18,38 28,62 20,94 C4,74 -2,50 0,26 Z"
            fill="#5C982C"
            fillOpacity="0.85"
          />
        </svg>

        {/* Bottom-Left Sprout & Leaves Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="pointer-events-none absolute bottom-0 left-0 z-0 h-14 w-20 opacity-85 sm:h-24 sm:w-36 sm:opacity-90"
        >
          <defs>
            <linearGradient id="nfLeafBotA" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B7A1E" />
              <stop offset="100%" stopColor="#94CF43" />
            </linearGradient>
          </defs>
          {/* Soft soil mound */}
          <path
            d="M0,120 C35,96 88,96 135,120 Z"
            fill="#5C4428"
            fillOpacity="0.35"
          />
          {/* Stem */}
          <path
            d="M48,112 Q52,82 58,64"
            fill="none"
            stroke="#4C8625"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Left leaf */}
          <path
            d="M54,74 C36,50 14,48 6,58 C18,74 38,80 54,74 Z"
            fill="url(#nfLeafBotA)"
          />
          <path
            d="M51,73 C36,64 22,60 10,58"
            fill="none"
            stroke="#DDF4A6"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />
          {/* Right leaf */}
          <path
            d="M56,66 C74,40 98,38 110,48 C96,66 74,72 56,66 Z"
            fill="url(#nfLeafBotA)"
          />
          <path
            d="M59,65 C76,54 92,50 106,48"
            fill="none"
            stroke="#DDF4A6"
            strokeWidth="1.1"
            strokeOpacity="0.7"
          />
        </svg>

        {/* Subtle Bottom Organic Hill Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full sm:h-14"
        >
          <path
            d="M0,55 C260,90 520,25 840,65 C1100,95 1290,45 1440,60 L1440,100 L0,100 Z"
            className="fill-[#79994E]/25"
          />
          <path
            d="M0,78 C320,45 640,98 980,68 C1200,50 1340,78 1440,70 L1440,100 L0,100 Z"
            className="fill-[#4E7428]/20"
          />
        </svg>

        {/* Left Side: Smart Farm Info + Integrated Live Weather Strip */}
        <div className="relative z-10 space-y-6 lg:col-span-6">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-[#14532D] sm:text-4xl">
              {t({
                en: "Your Farm, Soil & Weather in One Place",
                hi: "आपका खेत, मिट्टी और मौसम — सब एक जगह",
              })}
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 160 12"
              className="mt-1 h-2.5 w-32 overflow-visible"
            >
              <path
                d="M2 8 Q 80 2 158 6"
                fill="none"
                stroke="#6F9A2A"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e51] sm:text-base">
              {t({
                en: "Track crop stages, review periodic soil reports, watch orchard field practices, and check live spray weather without switching apps.",
                hi: "फसल के चरण ट्रैक करें, नियमित मिट्टी रिपोर्ट देखें, बगीचे के वीडियो समझें और लाइव छिड़काव मौसम जांचें।",
              })}
            </p>
          </div>

          {/* 4 Smart Farm Feature Chips */}
          <div className="flex flex-wrap gap-2.5">
            {[
              { icon: MapPin, en: "Plot History", hi: "प्लॉट इतिहास" },
              { icon: Leaf, en: "Soil & Leaf Reports", hi: "मृदा एवं पत्ती रिपोर्ट" },
              { icon: Layers, en: "Crop Stage Alerts", hi: "फसल अवस्था अलर्ट" },
              { icon: MessageSquare, en: "Agronomist Chat", hi: "विशेषज्ञ सलाह" },
            ].map((chip) => {
              const ChipIcon = chip.icon;
              return (
                <span
                  key={chip.en}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E3CE] bg-[#F2F5E8] px-3.5 py-1.5 text-xs font-semibold text-[#14532D] shadow-2xs transition hover:border-[#1E7A43]/40 hover:bg-[#E7EFE0]"
                >
                  <ChipIcon className="h-3.5 w-3.5 text-[#1E7A43]" />
                  {t(chip)}
                </span>
              );
            })}
          </div>

          {/* Integrated Live Open-Meteo Weather Strip */}
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE4CE] bg-gradient-to-r from-[#FAF8EE] via-[#F4F6EA] to-[#E7EFE0] p-4 shadow-[0_4px_16px_-6px_rgba(20,83,45,0.12)] sm:p-5">
            {/* Subtle Rolling Hills on Bottom-Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 110"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 right-0 h-24 w-64 opacity-70"
            >
              <path
                d="M90,110 C170,65 250,40 400,20 L400,110 Z"
                className="fill-[#D7E4C9]/70"
              />
              <path
                d="M155,110 C225,75 300,55 400,45 L400,110 Z"
                className="fill-[#C4D8B2]/75"
              />
            </svg>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border-r border-[#DCE4CE] pr-3 text-xs font-bold text-[#2F7BE8]">
                <CloudSun className="h-4 w-4" />
                {t({ en: "Live Farm Weather", hi: "लाइव खेत मौसम" })}
              </span>
              <div className="inline-flex rounded-full border border-[#E4D8BC] bg-[#FBF3DE] p-0.5 text-xs font-semibold shadow-2xs">
                {(["Shimla", "Sonipat"] as const).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`rounded-full px-3.5 py-1 transition ${
                      selectedCity === city
                        ? "bg-[#225128] text-white shadow-xs"
                        : "text-[#3D4B3A] hover:text-[#14532D]"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="relative z-10 mt-3 h-6 w-48 animate-pulse rounded bg-white/80" />
            ) : weather ? (
              <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="border-r border-[#DCE4CE] pr-4 text-2xl font-bold text-[#14532D]">
                  {Math.round(weather.temperature)}°C
                </span>
                <span className="font-bold text-[#1E5E2F]">{weather.condition}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3C4B3E]">
                  <Wind className="h-3.5 w-3.5 text-[#2F7BE8]" />
                  {weather.windSpeed} km/h
                </span>
                {weather.humidity !== undefined && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3C4B3E]">
                    <Droplets className="h-3.5 w-3.5 text-[#2F7BE8]" />
                    {weather.humidity}% RH
                  </span>
                )}
              </div>
            ) : null}

            <p className="relative z-10 mt-2.5 text-[11px] text-[#4b5e51]">
              {t({
                en: "Spray Tip: Prefer calm morning or evening hours. Advice is indicative only.",
                hi: "छिड़काव सलाह: शांत सुबह या शाम का समय चुनें। यह केवल संकेतात्मक सलाह है।",
              })}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pb-4 sm:pb-0 xl:gap-3.5">
            <Link
              href="/digital-platform"
              className="group tap-target inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#4D2706] bg-gradient-to-b from-[#9B5E1A] via-[#7A430D] to-[#562B05] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(86,43,5,0.48),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#A86820] hover:via-[#864B12] hover:to-[#633207] hover:shadow-[0_10px_22px_-4px_rgba(86,43,5,0.55),inset_0_1px_1px_rgba(255,255,255,0.34)] xl:px-7 xl:py-3.5"
            >
              <Sprout className="h-4 w-4 shrink-0 text-[#B6D96B]" />
              {t({ en: "Explore Digital Platform", hi: "डिजिटल प्लेटफॉर्म देखें" })}
              <ArrowRight className="h-4 w-4 shrink-0 text-white/95 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/weather"
              className="tap-target inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#2A5A2F] bg-[#FAF9F2] px-5 py-3 text-sm font-bold text-[#144522] shadow-[0_4px_12px_-4px_rgba(20,69,34,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5EA] xl:px-6 xl:py-3.5"
            >
              <Calendar className="h-4 w-4 shrink-0 text-[#1D5B2B]" />
              {t({ en: "7-Day Farm Weather", hi: "7-दिन का मौसम देखें" })}
            </Link>
          </div>
        </div>

        {/* Right Side: Orchard Video Showcase */}
        <div className="relative z-10 lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#DCE6D3] bg-[#0E2A1D] shadow-lg ring-1 ring-inset ring-black/10">
            <video
              ref={videoRef}
              src="/videos/orchard-clip-3.mp4"
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/orchard/red-apples-cluster.jpg"
              className="aspect-video w-full object-cover contrast-[1.05] saturate-[1.05]"
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

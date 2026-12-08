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
          style={{
            left: "4.5%",
            top: "54.2%",
            width: "33.5%",
            height: "7.8%",
            background: "linear-gradient(to right, #F6F9F0 72%, rgba(246, 249, 240, 0) 100%)",
          }}
          className="absolute z-10 flex items-center pr-6"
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

      {/* Mobile & Tablet: Crisp Responsive Layout matching the new Farm, Soil & Weather theme */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#F5FAF4] via-white to-[#EEF7EC] px-4 py-8 sm:px-8 sm:py-12 lg:hidden">
        <div className="relative grid w-full items-center gap-6 overflow-hidden rounded-3xl border border-[#D8E8D4] bg-white p-5 pb-12 shadow-[0_16px_42px_-14px_rgba(17,75,34,0.14)] sm:gap-8 sm:p-8 sm:pb-14">
          {/* Top-Left Fresh Green Leaves Accent */}
          <Image
            src="/images/blueprint/about-leaves-branch.png"
            alt=""
            width={240}
            height={120}
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 -top-3 z-0 h-16 w-auto -scale-x-100 object-contain opacity-95 drop-shadow-[0_6px_12px_rgba(20,83,45,0.18)] sm:-left-10 sm:-top-4 sm:h-24"
          />

          {/* Bottom Lush Green Farmland Strip Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 overflow-hidden sm:h-12"
          >
            <svg
              viewBox="0 0 800 70"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="nfMobileHillA" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1E7B34" />
                  <stop offset="50%" stopColor="#8CC63E" />
                  <stop offset="100%" stopColor="#14532D" />
                </linearGradient>
                <linearGradient id="nfMobileHillB" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0F4D22" />
                  <stop offset="55%" stopColor="#2E8B3C" />
                  <stop offset="100%" stopColor="#0B3B19" />
                </linearGradient>
              </defs>
              <path
                d="M0,36 C190,10 380,52 600,24 C690,12 755,22 800,16 L800,70 L0,70 Z"
                fill="url(#nfMobileHillA)"
                fillOpacity="0.88"
              />
              <path
                d="M0,48 C220,30 430,62 650,36 C725,28 770,38 800,32 L800,70 L0,70 Z"
                fill="url(#nfMobileHillB)"
              />
            </svg>
          </div>

          {/* Smart Farm Info + Integrated Live Weather Card */}
          <div className="relative z-10 space-y-5 pt-4 sm:pt-6">
            <div>
              <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
                {t({
                  en: "Your Farm, Soil & Weather in One Place",
                  hi: "आपका खेत, मिट्टी और मौसम — सब एक जगह",
                })}
              </h2>
              {/* Warm Golden Swoosh Accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                className="mt-1.5 h-2.5 w-32 overflow-visible"
              >
                <path
                  d="M2 8 Q 90 1 178 6"
                  fill="none"
                  stroke="#E5A51A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <p className="mt-2.5 text-sm leading-relaxed text-[#46594C] sm:text-base">
                {t({
                  en: "Track crop stages, review periodic soil reports, watch orchard field practices, and check live spray weather without switching apps.",
                  hi: "फसल के चरण ट्रैक करें, नियमित मिट्टी रिपोर्ट देखें, बगीचे के वीडियो समझें और लाइव छिड़काव मौसम जांचें।",
                })}
              </p>
            </div>

            {/* 4 Smart Farm Feature Chips */}
            <div className="flex flex-wrap gap-2">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6D0] bg-[#F3FAF1] px-3 py-1.5 text-xs font-semibold text-[#14532D] shadow-2xs"
                  >
                    <ChipIcon className="h-3.5 w-3.5 text-[#1E7A43]" />
                    {t(chip)}
                  </span>
                );
              })}
            </div>

            {/* Integrated Live Open-Meteo Weather Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E6D1] bg-gradient-to-r from-white via-[#F6FBF4] to-[#E6F3E2] p-4 shadow-[0_6px_20px_-8px_rgba(20,83,45,0.14)] sm:p-5">
              {/* Subtle Rolling Hills on Bottom-Right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 110"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 right-0 h-20 w-56 opacity-65"
              >
                <path
                  d="M90,110 C170,65 250,40 400,20 L400,110 Z"
                  className="fill-[#CBE3C2]/70"
                />
                <path
                  d="M155,110 C225,75 300,55 400,45 L400,110 Z"
                  className="fill-[#B5D6AA]/75"
                />
              </svg>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB]">
                  <CloudSun className="h-4 w-4" />
                  {t({ en: "Live Farm Weather", hi: "लाइव खेत मौसम" })}
                </span>
                <div className="inline-flex rounded-full border border-[#E6DFCE] bg-[#FAF6EC] p-0.5 text-xs font-semibold shadow-2xs">
                  {(["Shimla", "Sonipat"] as const).map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`rounded-full px-3.5 py-1 transition ${
                        selectedCity === city
                          ? "bg-[#145B2A] text-white shadow-xs"
                          : "text-[#3D4B3A]"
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
                <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-sm">
                  <span className="border-r border-[#D5E6D1] pr-3.5 text-2xl font-extrabold text-[#114B22]">
                    {Math.round(weather.temperature)}°C
                  </span>
                  <span className="font-bold text-[#1B572B]">{weather.condition}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3C4B3E]">
                    <Wind className="h-3.5 w-3.5 text-[#2563EB]" />
                    {weather.windSpeed} km/h
                  </span>
                  {weather.humidity !== undefined && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3C4B3E]">
                      <Droplets className="h-3.5 w-3.5 text-[#2563EB]" />
                      {weather.humidity}% RH
                    </span>
                  )}
                </div>
              ) : null}

              <p className="relative z-10 mt-2.5 text-[11px] text-[#4B5E51]">
                {t({
                  en: "Spray Tip: Prefer calm morning or evening hours. Advice is indicative only.",
                  hi: "छिड़काव सलाह: शांत सुबह या शाम का समय चुनें। यह केवल संकेतात्मक सलाह है।",
                })}
              </p>
            </div>

            {/* Action Buttons (Golden Primary + Crisp White Secondary) */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/digital-platform"
                className="tap-target inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D48B08] bg-gradient-to-b from-[#F5C130] via-[#E8A514] to-[#D48907] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(212,137,7,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] sm:w-auto"
              >
                <Sprout className="h-4 w-4 shrink-0 text-white" />
                {t({ en: "Explore Digital Platform", hi: "डिजिटल प्लेटफॉर्म देखें" })}
                <ArrowRight className="h-4 w-4 shrink-0 text-white" />
              </Link>
              <Link
                href="/weather"
                className="tap-target inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1E6B34]/35 bg-white px-5 py-3 text-sm font-bold text-[#144522] shadow-[0_4px_12px_-4px_rgba(20,69,34,0.12)] sm:w-auto"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#1D5B2B]" />
                {t({ en: "7-Day Farm Weather", hi: "7-दिन का मौसम देखें" })}
              </Link>
            </div>
          </div>

          {/* Orchard Video Showcase */}
          <div className="relative z-10">
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E6D1] bg-[#0E2A1D] shadow-lg ring-1 ring-inset ring-black/10">
              <video
                src="/videos/orchard-clip-3.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/orchard/red-apples-cluster.jpg"
                className="aspect-video w-full object-cover contrast-[1.04] saturate-[1.04]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

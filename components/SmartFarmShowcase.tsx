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
    <section className="relative w-full overflow-x-clip px-4 sm:px-8 lg:px-12 xl:px-14">
      {/* Top-Left Animated Apple Leaf Branch starting from the left edge */}
      <Image
        src="/images/blueprint/animated-apple-leaf-branch-grid.gif"
        alt=""
        width={420}
        height={300}
        unoptimized
        aria-hidden="true"
        className="pointer-events-none absolute left-0 -top-6 z-20 h-20 w-auto object-contain drop-shadow-[0_10px_20px_rgba(15,77,34,0.2)] sm:-top-10 sm:h-28 lg:-top-12 lg:h-36"
      />
      <div className="relative overflow-hidden rounded-3xl border border-[#DCE8D6] bg-gradient-to-br from-white via-[#F9FCF8] to-[#EDF6EA] p-5 shadow-[0_18px_46px_-16px_rgba(15,77,34,0.14)] sm:p-8 lg:p-10 xl:p-12">
        <div className="relative z-10 grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column: Heading, Chips, Live Farm Weather & CTAs */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
                {t({
                  en: "Your Farm, Soil & Weather in One Place",
                  hi: "आपका खेत, मिट्टी और मौसम — सब एक जगह",
                })}
              </h2>
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                className="mt-1.5 h-2.5 w-36 overflow-visible"
              >
                <path
                  d="M2 8 Q 90 1 178 6"
                  fill="none"
                  stroke="#E5A51A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <p className="mt-3 text-sm leading-relaxed text-[#46594C] sm:text-base">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6D0] bg-[#F3FAF1] px-3.5 py-1.5 text-xs font-semibold text-[#14532D] shadow-2xs"
                  >
                    <ChipIcon className="h-3.5 w-3.5 text-[#1E7A43]" />
                    {t(chip)}
                  </span>
                );
              })}
            </div>

            {/* Integrated Live Open-Meteo Weather Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E6D1] bg-gradient-to-r from-white via-[#F6FBF4] to-[#E6F3E2] p-4 shadow-[0_6px_20px_-8px_rgba(20,83,45,0.14)] sm:p-5">
              {/* Subtle Rolling Hills on Bottom-Right inside Weather Card */}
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
                      className={`cursor-pointer rounded-full px-3.5 py-1 transition-colors ${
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
                <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                  <span className="border-r border-[#D5E6D1] pr-4 text-2xl font-extrabold text-[#114B22] sm:text-[28px]">
                    {Math.round(weather.temperature)}°C
                  </span>
                  <span className="font-bold text-[#1B572B]">{weather.condition}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3C4B3E]">
                    <Wind className="h-3.5 w-3.5 text-[#2563EB]" />
                    {weather.windSpeed} km/h
                  </span>
                  {weather.humidity !== undefined && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3C4B3E]">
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

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/digital-platform"
                className="tap-target inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D48B08] bg-gradient-to-b from-[#F5C130] via-[#E8A514] to-[#D48907] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(212,137,7,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] sm:w-auto"
              >
                <Sprout className="h-4 w-4 shrink-0 text-white" />
                {t({ en: "Explore Digital Platform", hi: "डिजिटल प्लेटफॉर्म देखें" })}
                <ArrowRight className="h-4 w-4 shrink-0 text-white" />
              </Link>
              <Link
                href="/weather"
                className="tap-target inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1E6B34]/35 bg-white px-6 py-3 text-sm font-bold text-[#144522] shadow-[0_4px_12px_-4px_rgba(20,69,34,0.12)] sm:w-auto"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#1D5B2B]" />
                {t({ en: "7-Day Farm Weather", hi: "7-दिन का मौसम देखें" })}
              </Link>
            </div>
          </div>

          {/* Right Column: Crisp Orchard Video */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E6D1] bg-[#0E2A1D] shadow-[0_18px_40px_-14px_rgba(15,77,34,0.28)] ring-1 ring-inset ring-black/10">
              <video
                ref={videoRef}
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

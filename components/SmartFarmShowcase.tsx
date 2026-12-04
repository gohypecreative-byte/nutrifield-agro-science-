"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CloudSun, Droplets, Wind } from "lucide-react";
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
    <section className="w-full bg-[#EEF5EA]/70 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
      <div className="grid w-full items-center gap-6 overflow-hidden rounded-[14px] bg-white p-5 shadow-sm sm:gap-8 sm:p-8 lg:grid-cols-12 lg:p-10">
        {/* Left Side: Smart Farm Info + Integrated Live Weather Strip */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <span className="inline-block rounded-full bg-[#14532D] px-3.5 py-1 text-xs font-semibold text-[#A3D65C]">
              {t({ en: "Smart Farm & Digital Platform", hi: "स्मार्ट फार्म एवं डिजिटल प्लेटफॉर्म" })}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-[#14532D] sm:text-4xl">
              {t({
                en: "Your Farm, Soil & Weather in One Place",
                hi: "आपका खेत, मिट्टी और मौसम — सब एक जगह",
              })}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e51] sm:text-base">
              {t({
                en: "Track crop stages, review periodic soil reports, watch orchard field practices, and check live spray weather without switching apps.",
                hi: "फसल के चरण ट्रैक करें, नियमित मिट्टी रिपोर्ट देखें, बगीचे के वीडियो समझें और लाइव छिड़काव मौसम जांचें।",
              })}
            </p>
          </div>

          {/* 4 Smart Farm Feature Chips */}
          <div className="flex flex-wrap gap-2">
            {[
              { en: "Plot History", hi: "प्लॉट इतिहास" },
              { en: "Soil & Leaf Reports", hi: "मृदा एवं पत्ती रिपोर्ट" },
              { en: "Crop Stage Alerts", hi: "फसल अवस्था अलर्ट" },
              { en: "Agronomist Chat", hi: "विशेषज्ञ सलाह" },
            ].map((chip) => (
              <span
                key={chip.en}
                className="rounded-full border border-[#DCE7D5] bg-[#FBFCF8] px-3.5 py-1.5 text-xs font-semibold text-[#14532D]"
              >
                {t(chip)}
              </span>
            ))}
          </div>

          {/* Integrated Live Open-Meteo Weather Strip */}
          <div className="rounded-2xl border border-[#DCE7D5] bg-[#EEF5EA]/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F7BE8]">
                <CloudSun className="h-4 w-4" />
                {t({ en: "Live Farm Weather (Open-Meteo)", hi: "लाइव खेत मौसम (Open-Meteo)" })}
              </span>
              <div className="inline-flex rounded-full border border-[#DCE7D5] bg-white p-0.5 text-xs font-semibold">
                {(["Shimla", "Sonipat"] as const).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`rounded-full px-3 py-1 transition ${
                      selectedCity === city
                        ? "bg-[#14532D] text-white"
                        : "text-[#4b5e51] hover:text-[#14532D]"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="mt-2.5 h-6 w-48 animate-pulse rounded bg-white" />
            ) : weather ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                <span className="font-heading text-2xl font-bold text-[#14532D]">
                  {Math.round(weather.temperature)}°C
                </span>
                <span className="font-semibold text-[#1E7A43]">{weather.condition}</span>
                <span className="inline-flex items-center gap-1 text-xs text-[#4b5e51]">
                  <Wind className="h-3.5 w-3.5 text-[#2F7BE8]" />
                  {weather.windSpeed} km/h
                </span>
                {weather.humidity !== undefined && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#4b5e51]">
                    <Droplets className="h-3.5 w-3.5 text-[#2F7BE8]" />
                    {weather.humidity}% RH
                  </span>
                )}
              </div>
            ) : null}

            <p className="mt-2 text-[11px] text-[#4b5e51]">
              {t({
                en: "Spray Tip: Prefer calm morning or evening hours. Advice is indicative only.",
                hi: "छिड़काव सलाह: शांत सुबह या शाम का समय चुनें। यह केवल संकेतात्मक सलाह है।",
              })}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/digital-platform"
              className="tap-target inline-flex items-center gap-2 rounded-full bg-[#F2B705] px-7 py-3 text-sm font-bold text-[#14532D] shadow-sm transition hover:bg-[#e0a800]"
            >
              {t({ en: "Explore Digital Platform", hi: "डिजिटल प्लेटफॉर्म देखें" })}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/weather"
              className="tap-target inline-flex items-center gap-2 rounded-full border border-[#14532D] bg-white px-6 py-3 text-sm font-semibold text-[#14532D] transition hover:bg-[#EEF5EA]"
            >
              {t({ en: "7-Day Farm Weather", hi: "7-दिन का मौसम देखें" })}
            </Link>
          </div>
        </div>

        {/* Right Side: Orchard Video Showcase (53s auto-play on scroll, clean borderless) */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl bg-black shadow-md">
            <video
              ref={videoRef}
              src="/videos/orchard-clip-3.mp4"
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/orchard/red-apples-cluster.jpg"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

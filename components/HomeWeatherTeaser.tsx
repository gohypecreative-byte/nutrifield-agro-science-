"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CloudSun, Droplets, Wind, ArrowRight, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface WeatherSummary {
  location: string;
  temperature: number;
  windSpeed: number;
  humidity?: number;
  condition: string;
  updatedAt: string;
  fallback?: boolean;
}

export function HomeWeatherTeaser() {
  const { t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState<"Shimla" | "Sonipat">("Shimla");
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [loading, setLoading] = useState(true);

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
            updatedAt: data.updatedAt,
            fallback: data.fallback,
          });
        }
      })
      .catch(() => {
        // Keep clean fallback UI
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedCity]);

  return (
    <div className="nf-card flex h-full flex-col justify-between bg-white p-6 shadow-sm sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F7BE8]/10 px-3 py-1 text-xs font-semibold text-[#2F7BE8]">
            <CloudSun className="h-4 w-4" />
            {t({ en: "Live Farm Weather", hi: "लाइव खेत मौसम" })}
          </span>

          {/* Quick City Toggle: Shimla | Sonipat */}
          <div className="inline-flex rounded-full border border-[#DCE7D5] bg-[#FBFCF8] p-0.5 text-xs font-semibold">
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
          <div className="mt-5 space-y-3 animate-pulse">
            <div className="h-8 w-32 rounded bg-[#EEF5EA]" />
            <div className="h-4 w-48 rounded bg-[#EEF5EA]" />
          </div>
        ) : weather ? (
          <div className="mt-5">
            <p className="text-sm font-medium text-[#4b5e51]">{weather.location}</p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-heading text-4xl font-bold text-[#14532D]">
                {Math.round(weather.temperature)}°C
              </span>
              <span className="text-sm font-semibold text-[#1E7A43]">{weather.condition}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#4b5e51]">
              <span className="inline-flex items-center gap-1">
                <Wind className="h-3.5 w-3.5 text-[#2F7BE8]" />
                {weather.windSpeed} km/h
              </span>
              {weather.humidity !== undefined && (
                <span className="inline-flex items-center gap-1">
                  <Droplets className="h-3.5 w-3.5 text-[#2F7BE8]" />
                  {weather.humidity}% RH
                </span>
              )}
              <span className="ml-auto text-[11px] text-[#4b5e51]">Open-Meteo</span>
            </div>
          </div>
        ) : (
          <p className="mt-4 flex items-center gap-2 text-sm text-[#C0453A]">
            <AlertCircle className="h-4 w-4" />
            {t({ en: "Weather temporarily unavailable.", hi: "मौसम डेटा अभी उपलब्ध नहीं है।" })}
          </p>
        )}

        <p className="mt-4 rounded-xl bg-[#EEF5EA] p-3.5 text-xs text-[#14532D]">
          {t({
            en: "Spray Tip: Prefer calm morning or evening hours. Indicative weather guidance only.",
            hi: "छिड़काव सलाह: शांत सुबह या शाम का समय चुनें। यह केवल संकेतात्मक सलाह है।",
          })}
        </p>
      </div>

      <Link
        href="/weather"
        className="tap-target mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#14532D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1E7A43]"
      >
        {t({ en: "Check 7-Day Farm Forecast", hi: "7-दिन का मौसम पूर्वानुमान देखें" })}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

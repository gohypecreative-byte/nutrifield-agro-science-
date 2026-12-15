"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, Droplets, MapPin, Search, Wind } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DailyForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  precipProb: number;
}

interface WeatherData {
  location: string;
  updatedAt: string;
  fallback?: boolean;
  current: {
    temperature: number;
    windSpeed: number;
    humidity?: number;
    condition: string;
  };
  daily: DailyForecast[];
}

const PRESETS = ["Shimla", "Jubbal", "Kullu", "Kinnaur"];

export function WeatherForecastSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { t } = useLanguage();
  const [city, setCity] = useState("Shimla");
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadWeather = async (targetCity: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(targetCity)}`);
      const json = await res.json();
      setData(json);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather("Shimla");
  }, []);

  const HeadingTag = headingAs;

  return (
    <div>
      <div className="max-w-3xl">
        <HeadingTag
          className={
            headingAs === "h1"
              ? "font-heading text-4xl font-bold text-[#14532D] sm:text-5xl"
              : "font-heading text-2xl font-bold text-[#14532D] sm:text-3xl"
          }
        >
          {t({ en: "Location-Based Agricultural Weather", hi: "खेत के लिए स्थान-आधारित मौसम जानकारी" })}
        </HeadingTag>
        {headingAs === "h2" && (
          <p className="mt-2 text-sm text-[#4b5e51]">
            {t({
              en: "Check live wind speed, humidity, and 7-day rain forecast before scheduling orchard sprays.",
              hi: "बगीचे में छिड़काव से पहले लाइव हवा की गति, नमी और 7-दिन का बारिश पूर्वानुमान देखें।",
            })}
          </p>
        )}
      </div>

      {/* City Search & Presets */}
      <div className="nf-card mt-6 p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (city.trim()) loadWeather(city.trim());
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4b5e51]" />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t({
                en: "Enter district or town (e.g. Shimla, Jubbal)",
                hi: "जिला या शहर लिखें (जैसे शिमला, जुब्बल)",
              })}
              className="min-h-[48px] w-full rounded-full border border-[#DCE7D5] pl-11 pr-4 text-sm"
            />
          </div>
          <button
            type="submit"
            className="tap-target rounded-full bg-[#14532D] px-6 py-2.5 text-sm font-semibold text-white"
          >
            {t({ en: "Check Weather", hi: "मौसम देखें" })}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setCity(p);
                loadWeather(p);
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                city.toLowerCase() === p.toLowerCase()
                  ? "bg-[#14532D] text-white"
                  : "bg-[#EEF5EA] text-[#14532D] hover:bg-[#dcebd3]"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              {p}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="mt-6 nf-card h-48 animate-pulse bg-[#EEF5EA]" />
      ) : data ? (
        <div className="mt-6 space-y-6">
          <div className="nf-card grid gap-6 p-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-[#4b5e51]">{data.location}</p>
              <div className="mt-2 flex items-baseline gap-4">
                <span className="font-heading text-5xl font-bold text-[#14532D]">
                  {Math.round(data.current.temperature)}°C
                </span>
                <span className="text-lg font-semibold text-[#1E7A43]">{data.current.condition}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-6 text-sm text-[#4b5e51]">
                <span className="inline-flex items-center gap-1.5">
                  <Wind className="h-4 w-4 text-[#2F7BE8]" />
                  {data.current.windSpeed} km/h
                </span>
                {data.current.humidity !== undefined && (
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="h-4 w-4 text-[#2F7BE8]" />
                    {data.current.humidity}% RH
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-[#EEF5EA] p-4">
              <h3 className="font-heading text-lg font-bold text-[#14532D]">
                {t({ en: "Today on Your Farm", hi: "आज आपके खेत के लिए सलाह" })}
              </h3>
              <p className="mt-1.5 text-sm text-[#132217]">
                {data.current.windSpeed > 15
                  ? t({
                      en: "Wind speed is elevated — postpone foliar spraying to avoid drift.",
                      hi: "हवा तेज है — छिड़काव अभी टालें।",
                    })
                  : t({
                      en: "Calm wind window — suitable for early morning or evening foliar nutrition.",
                      hi: "हवा शांत है — सुबह या शाम को पर्णीय पोषण के लिए अनुकूल समय।",
                    })}
              </p>
              <p className="mt-3 text-[11px] text-[#4b5e51]">
                Updated: {new Date(data.updatedAt).toLocaleString()}
                {data.fallback ? " (Cached fallback)" : ""}
              </p>
            </div>
          </div>

          {/* 7-Day Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {data.daily.map((d) => (
              <div key={d.date} className="nf-card p-4 text-center">
                <p className="text-xs font-bold text-[#4b5e51]">{d.date}</p>
                <p className="mt-2 font-heading text-xl font-bold text-[#14532D]">
                  {Math.round(d.maxTemp)}° / {Math.round(d.minTemp)}°
                </p>
                <p className="mt-1 text-xs text-[#2F7BE8]">Rain: {d.precipProb}%</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 nf-card flex items-center gap-3 p-6 text-[#C0453A]">
          <AlertTriangle className="h-5 w-5" />
          <span>{t({ en: "Weather service unavailable. Please retry.", hi: "मौसम सेवा उपलब्ध नहीं है।" })}</span>
        </div>
      )}
    </div>
  );
}

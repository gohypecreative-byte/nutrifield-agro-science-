"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Droplets, Leaf, ShieldCheck, Sprout } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const HIGHLIGHTS = [
  {
    icon: Sprout,
    en: "Crop stress spotted early from orbit",
    hi: "ऑर्बिट से फसल तनाव की शुरुआती पहचान",
  },
  {
    icon: Droplets,
    en: "Irrigation triggered by real root-zone moisture",
    hi: "जड़ क्षेत्र की वास्तविक नमी के आधार पर सिंचाई",
  },
  {
    icon: ShieldCheck,
    en: "Nutrients and crop protection delivered at the cellular level",
    hi: "कोशिकीय स्तर पर सटीक पोषण और फसल सुरक्षा",
  },
];

export function AboutPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full overflow-x-clip bg-gradient-to-b from-white via-[#FCFDFB] to-[#F4F8F4] px-4 pt-20 pb-16 sm:px-8 sm:pt-24 sm:pb-20 lg:px-12 lg:pt-16 xl:px-14">
      {/* Top-Left Larger Animated Leaves Branch overlapping up into StatsStrip (stem tucked off-screen) */}
      <Image
        src="/images/blueprint/about-leaves-branch.png"
        alt=""
        width={480}
        height={240}
        aria-hidden="true"
        className="animate-nf-float pointer-events-none absolute -left-12 -top-2 z-30 h-24 w-auto -scale-x-100 object-contain drop-shadow-[0_12px_24px_rgba(15,77,34,0.24)] sm:-left-20 sm:-top-14 sm:h-36 lg:-left-24 lg:-top-16 lg:h-52"
      />

      {/* Subtle Bottom Rolling Sage Hills */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"
      >
        <path
          d="M0,74 C280,26 560,108 900,62 C1150,28 1320,78 1440,58 L1440,120 L0,120 Z"
          className="fill-[#DCEAD7]/60"
        />
        <path
          d="M0,96 C340,64 680,118 1040,82 C1240,62 1360,94 1440,84 L1440,120 L0,120 Z"
          className="fill-[#CBE0C4]/50"
        />
      </svg>

      <div className="relative z-20 grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Content */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#1E7B34]/25 bg-gradient-to-r from-[#0F4D22] to-[#1E7B34] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#EAF5CC] shadow-sm">
              {t({ en: "About Nutrifield", hi: "न्यूट्रीफील्ड के बारे में" })}
            </span>

            <h2 className="mt-4 font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B3B19] sm:text-4xl lg:text-[42px]">
              {t({
                en: "Farming that treats every square meter differently",
                hi: "खेती जो हर वर्ग मीटर की अलग देखभाल करे",
              })}
            </h2>

            {/* Warm Golden-Yellow Swoosh Accent aligned under "differently" */}
            <div className="flex justify-start">
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                className="mt-1 h-3 w-36 overflow-visible sm:w-44"
              >
                <path
                  d="M2 10 Q 95 2 178 6"
                  fill="none"
                  stroke="#F4B400"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4b5e51] sm:text-base">
              {t({
                en: "Instead of blanket irrigation, fertilizer and spray, we manage crops with sub-meter precision. Satellites map the field, sensors read the soil, AI makes the call and drones or nano-inputs deliver exactly what is needed.",
                hi: "अंधाधुंध सिंचाई, खाद और छिड़काव के बजाय हम सब-मीटर सटीकता से फसल प्रबंधन करते हैं। सैटेलाइट खेत मैप करते हैं, सेंसर मिट्टी पढ़ते हैं, AI निर्णय लेता है और ड्रोन या नैनो-इनपुट सटीक पोषण पहुंचाते हैं।",
              })}
            </p>
          </div>

          {/* 3 Clean Capsule Pill Cards */}
          <ul className="space-y-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.en}
                  className="flex items-center gap-3.5 rounded-full border border-[#DDE8DA] bg-white px-2.5 py-2 shadow-[0_6px_18px_-8px_rgba(15,77,34,0.12)] transition hover:-translate-y-0.5 hover:border-[#1E7B34]/40"
                >
                  <span className="inline-flex h-9 w-11 shrink-0 items-center justify-center rounded-full bg-[#E4F2E7] text-[#1E7B34]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="pr-3 text-sm font-medium text-[#132217] sm:text-[15px]">
                    {t(item)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="pt-1">
            <Link
              href="/about"
              className="group tap-target inline-flex items-center gap-2 rounded-full bg-[#F4B400] px-7 py-3.5 text-sm font-bold text-[#0F4D22] shadow-[0_8px_20px_-6px_rgba(244,180,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5a800]"
            >
              {t({ en: "Learn More About Us", hi: "हमारे बारे में और जानें" })}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Aerial Farm Photo with GIS Plot Highlight Overlay */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE7D5] bg-[#E8F4EA] shadow-[0_22px_50px_-15px_rgba(15,77,34,0.22)]">
            <Image
              src="/images/blueprint/about-aerial-orchard.jpg"
              alt="Aerial view of precision-managed orchard rows"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />

            {/* Subtle GIS Plot Polygon & Pin Overlay */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 300"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polygon
                points="146,184 294,132 332,202 178,248"
                fill="rgba(163, 214, 92, 0.24)"
                stroke="rgba(255, 255, 255, 0.92)"
                strokeWidth="1.8"
              />
              <circle cx="146" cy="184" r="3.5" fill="#FFFFFF" />
              <circle cx="294" cy="132" r="3.5" fill="#FFFFFF" />
              <circle cx="332" cy="202" r="3.5" fill="#FFFFFF" />
              <circle cx="178" cy="248" r="3.5" fill="#FFFFFF" />
            </svg>

            {/* Center Plot Pin Badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[59%] top-[56%] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1E7B34] bg-white text-[#1E7B34] shadow-lg">
                <Leaf className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

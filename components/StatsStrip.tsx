"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const STATS = [
  {
    value: "30-50%",
    label: {
      en: "less irrigation water wasted",
      hi: "कम सिंचाई जल की बर्बादी",
    },
  },
  {
    value: "5",
    label: {
      en: "connected technology pillars",
      hi: "एकीकृत तकनीकी स्तंभ",
    },
  },
  {
    value: "90%",
    label: {
      en: "less water in controlled farms",
      hi: "नियंत्रित खेती में कम पानी",
    },
  },
  {
    value: "24/7",
    label: {
      en: "soil and crop monitoring",
      hi: "मिट्टी और फसल की निरंतर निगरानी",
    },
  },
];

export function StatsStrip() {
  const { t } = useLanguage();
  const trackItems = [...STATS, ...STATS];

  return (
    <section
      aria-label="Key agricultural impact metrics"
      className="relative w-full border-y border-white/10 bg-gradient-to-r from-[#0F4D22] via-[#18682E] to-[#0F4D22] py-3.5 text-white sm:py-4"
    >
      <div className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max animate-nf-marquee items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center"
            >
              {trackItems.map((stat, idx) => (
                <div
                  key={`${dupIdx}-${stat.value}-${idx}`}
                  className="flex shrink-0 items-center gap-3 px-6 sm:gap-4 sm:px-9 lg:px-12"
                >
                  <span className="font-heading text-2xl font-extrabold tracking-tight text-[#F4B400] sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="whitespace-nowrap text-xs font-medium text-[#EEF5EA]/90 sm:text-sm">
                    {t(stat.label)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function ExploreButton({
  label,
  size = "sm",
}: {
  label: string;
  size?: "sm" | "md";
}) {
  const sizeClasses =
    size === "md" ? "px-5 py-2.5 text-sm" : "px-4 py-2 text-xs sm:text-sm";

  return (
    <span
      className={`group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#C6D8BA] bg-[#E8F2E2] font-bold text-[#14532D] shadow-sm transition-colors duration-300 hover:border-[#2B410F] hover:text-white ${sizeClasses}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0 bg-gradient-to-b from-[#496A1D] via-[#3B5715] to-[#2B410F] shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)] transition-[width] duration-500 ease-out group-hover/btn:w-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {label}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </span>
    </span>
  );
}

export function SolutionsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = (delayClass: string) =>
    `transition-all duration-700 ease-out ${delayClass} ${
      visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
    }`;

  return (
    <section
      ref={sectionRef}
      id="quick-tiles"
      className="w-full bg-[#F6F5EE] px-4 pt-12 pb-10 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12 xl:px-14"
    >
      {/* Header Row */}
      <div
        className={`flex flex-col gap-4 border-b border-[#DCE7D5] pb-5 lg:flex-row lg:items-center lg:justify-between ${revealClass(
          "delay-0"
        )}`}
      >
        <h2 className="min-w-0 font-heading text-2xl font-bold leading-tight text-[#14532D] sm:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[38px] xl:whitespace-nowrap">
          {t({
            en: "Key solutions for a healthier, higher-yield farm",
            hi: "स्वस्थ और अधिक उपज वाले खेत के लिए मुख्य समाधान",
          })}
        </h2>

        <Link
          href="/agronomy-advisory"
          className="group tap-target inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-[#2B410F] bg-gradient-to-b from-[#496A1D] via-[#3B5715] to-[#2B410F] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_-4px_rgba(38,58,12,0.48),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#537822] hover:via-[#436319] hover:to-[#324B12] hover:shadow-[0_10px_22px_-4px_rgba(38,58,12,0.55),inset_0_1px_1px_rgba(255,255,255,0.34)] xl:px-6 xl:py-3.5"
        >
          <Leaf className="h-4 w-4 text-[#D5E88A] transition-transform duration-300 group-hover:rotate-[-8deg]" />
          {t({ en: "Get free crop advice", hi: "मुफ्त फसल सलाह लें" })}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* 2-Column Asymmetric Bento Grid */}
      <div className="mt-8 grid w-full grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left Column: Tall Featured Card — Test your soil */}
        <div className={`lg:col-span-6 ${revealClass("delay-100")}`}>
          <Link
            href="/soil-lab"
            className="relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl rounded-tl-[72px] bg-[#0E2A1D] p-6 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_24px_48px_-12px_rgba(20,83,45,0.34)] sm:min-h-[420px] sm:rounded-tl-[110px] sm:p-8 lg:min-h-[500px] xl:min-h-[540px] xl:p-9"
          >
            <Image
              src="/images/orchard/soil-sprout.jpg"
              alt="Test your soil"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D261A]/90 via-[#0D261A]/25 to-transparent"
          />

          <div className="relative z-10 mt-auto pt-28">
            <h3 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
              {t({ en: "Test your soil", hi: "मिट्टी की जांच करें" })}
            </h3>
            <p className="mt-2.5 text-sm text-white/90 sm:text-base">
              {t({
                en: "SOC, NPK & leaf lab analysis",
                hi: "कार्बन, NPK और पत्ती लैब जांच",
              })}
            </p>

            <div className="mt-6 border-t border-white/25 pt-5">
              <ExploreButton label={t({ en: "Explore", hi: "देखें" })} size="md" />
            </div>
          </div>
          </Link>
        </div>

        {/* Right Column: Top Wide Split Card + Bottom 2-Card Split */}
        <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
          {/* Top Wide Card — Ask AI about any crop */}
          <div className={`lg:flex-1 ${revealClass("delay-200")}`}>
            <Link
              href="/ai-agriculture"
              className="flex h-full min-h-[240px] flex-col overflow-hidden rounded-2xl border border-[#CEDCC6] bg-[#DCE7D3] shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_22px_44px_-12px_rgba(20,83,45,0.2)] sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#CFE0C4] sm:aspect-auto sm:w-[46%] lg:w-[48%]">
                <Image
                  src="/images/orchard/ai-drone-weather.jpg"
                  alt="Ask AI about any crop"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 24vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="relative flex min-w-0 flex-1 flex-col justify-between bg-[#DCE7D3] p-5 sm:p-6 sm:pl-4 xl:p-8 xl:pl-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 240"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -left-[62px] top-0 hidden h-full w-16 fill-[#DCE7D3] sm:block xl:-left-[78px] xl:w-20"
                >
                  <path d="M86 0 C54 70, 44 236, 0 240 L100 240 L100 0 Z" />
                </svg>

                <div className="relative z-10">
                  <h3 className="font-heading text-xl font-bold leading-snug text-[#143A24] sm:text-2xl lg:text-[22px] xl:text-[28px]">
                    {t({
                      en: "Ask AI about any crop",
                      hi: "फसल के बारे में AI से पूछें",
                    })}
                  </h3>
                  <p className="mt-2 text-sm text-[#39523D] sm:text-base">
                    {t({
                      en: "Guided crop & weather check",
                      hi: "निर्देशित फसल एवं मौसम जांच",
                    })}
                  </p>
                </div>

                <div className="relative z-10 mt-6">
                  <ExploreButton label={t({ en: "Explore", hi: "देखें" })} size="md" />
                </div>
              </div>
            </Link>
          </div>

          {/* Bottom 2-Card Row: Nursery and plants & Farmer stories */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex-1 lg:gap-6">
            {/* Nursery and plants */}
            <div className={revealClass("delay-300")}>
              <Link
                href="/hdp-nursery"
                className="relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0E2A1D] p-5 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_22px_44px_-12px_rgba(20,83,45,0.34)] xl:min-h-[250px] xl:p-7"
              >
                <Image
                  src="/images/orchard/nursery-blossom-pots.jpg"
                  alt="Nursery and plants"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover object-center"
                />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D261A]/90 via-[#0D261A]/30 to-transparent"
              />

              <div className="relative z-10 mt-auto pt-14">
                <h3 className="font-heading text-xl font-bold leading-tight text-white xl:text-2xl">
                  {t({ en: "Nursery and plants", hi: "नर्सरी और पौधे" })}
                </h3>
                <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
                  {t({
                    en: "Virus-free HDP clonal rootstocks",
                    hi: "वायरस-मुक्त HDP क्लोनल पौधे",
                  })}
                </p>
                <div className="mt-4">
                  <ExploreButton label={t({ en: "Explore", hi: "देखें" })} />
                </div>
              </div>
              </Link>
            </div>

            {/* Farmer stories */}
            <div className={revealClass("delay-300")}>
              <Link
                href="/farmers-centre"
                className="relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0E2A1D] p-5 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_22px_44px_-12px_rgba(20,83,45,0.34)] xl:min-h-[250px] xl:p-7"
              >
                <Image
                  src="/images/orchard/indian-farmer-orchard.jpg"
                  alt="Farmer stories"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover object-top"
                />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D261A]/90 via-[#0D261A]/25 to-transparent"
              />

              <div className="relative z-10 mt-auto pt-14">
                <h3 className="font-heading text-xl font-bold leading-tight text-white xl:text-2xl">
                  {t({ en: "Farmer stories", hi: "किसान कहानियां" })}
                </h3>
                <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
                  {t({
                    en: "Field guides, calendar & results",
                    hi: "फील्ड गाइड, कैलेंडर एवं परिणाम",
                  })}
                </p>
                <div className="mt-4">
                  <ExploreButton label={t({ en: "Explore", hi: "देखें" })} />
                </div>
              </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

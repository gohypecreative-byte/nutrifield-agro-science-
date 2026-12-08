"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ScrollHero } from "@/components/ScrollHero";
import { StatsStrip } from "@/components/StatsStrip";
import { AboutPreviewSection } from "@/components/AboutPreviewSection";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { SmartFarmShowcase } from "@/components/SmartFarmShowcase";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCTS } from "@/data/products";

const CTA_FLOATING_CARDS = [
  {
    href: "/soil-lab",
    image: "/images/orchard/soil-sprout.jpg",
    title: { en: "Test your soil", hi: "मिट्टी की जांच करें" },
    sub: { en: "SOC, NPK & leaf lab analysis", hi: "कार्बन, NPK और पत्ती लैब जांच" },
    delay: "0s",
  },
  {
    href: "/ai-agriculture",
    image: "/images/orchard/ai-drone-weather.jpg",
    title: { en: "Ask AI about any crop", hi: "फसल के बारे में AI से पूछें" },
    sub: { en: "Guided crop & weather check", hi: "निर्देशित फसल एवं मौसम जांच" },
    delay: "0.6s",
  },
  {
    href: "/hdp-nursery",
    image: "/images/orchard/nursery-blossom-pots.jpg",
    title: { en: "Nursery and plants", hi: "नर्सरी और पौधे" },
    sub: { en: "Virus-free HDP clonal rootstocks", hi: "वायरस-मुक्त HDP क्लोनल पौधे" },
    delay: "1.2s",
  },
  {
    href: "/farmers-centre",
    image: "/images/orchard/indian-farmer-orchard.jpg",
    title: { en: "Farmer stories", hi: "किसान कहानियां" },
    sub: { en: "Field guides, calendar & results", hi: "फील्ड गाइड, कैलेंडर एवं परिणाम" },
    delay: "1.8s",
  },
];

export default function HomePage() {
  const { t } = useLanguage();

  const WORKFLOW_STAGES = [
    {
      key: "test",
      title: { en: "Test Your Soil", hi: "मिट्टी और पत्ती जांचें" },
      desc: {
        en: "Periodic Lab-to-Soil testing measures Soil Organic Carbon (SOC), NPK, and hidden trace mineral gaps before you invest.",
        hi: "नियमित लैब जांच से मिट्टी का जैविक कार्बन (SOC), NPK और सूक्ष्म पोषक तत्वों की कमी का सटीक पता चलता है।",
      },
      badges: ["Soil Organic Carbon", "NPK Profiling", "Zn • B • Fe • S • Mg"],
      image: "/images/orchard/stage-test-lab.jpg",
      href: "/soil-lab",
      cta: { en: "Book Soil Test", hi: "मृदा जांच बुक करें" },
    },
    {
      key: "match",
      title: { en: "Get Matched", hi: "सटीक पोषण मिलान" },
      desc: {
        en: "Receive residue-conscious specialty nutrition, bio-stimulants, and PGR schedules tailored to your crop stage and field history.",
        hi: "फसल की अवस्था और खेत के इतिहास के अनुसार विशेष पोषण, बायो-स्टिमुलेंट्स और PGR की सटीक सलाह पाएं।",
      },
      badges: ["Pink Bud & Bloom", "Fruit Set & Sizing", "Custom Blends"],
      image: "/images/orchard/stage-match-nutrition.jpg",
      href: "/crop-nutrition",
      cta: { en: "See Nutrition Range", hi: "पोषण उत्पाद देखें" },
    },
    {
      key: "grow",
      title: { en: "Grow Regeneratively", hi: "टिकाऊ और समृद्ध उपज" },
      desc: {
        en: "Combine certified virus-free HDP saplings with organic-first soil care for stronger root systems and richer harvests every season.",
        hi: "वायरस-मुक्त HDP पौधों और जैविक मृदा देखभाल से हर मौसम मजबूत जड़ें और बेहतर गुणवत्ता वाली फसल पाएं।",
      },
      badges: ["Virus-Free HDP", "Living Topsoil", "Higher Market Grade"],
      image: "/images/orchard/stage-grow-orchard.jpg",
      href: "/hdp-nursery",
      cta: { en: "Explore HDP Nursery", hi: "HDP नर्सरी देखें" },
    },
  ];

  return (
    <div className="bg-[#FBFCF8]">
      {/* 1. Scroll-Scrubbed Hero */}
      <ScrollHero />

      {/* 1b. Stats Strip (2.3) */}
      <StatsStrip />

      {/* 2.4 About Preview */}
      <AboutPreviewSection />

      {/* 2.5 Technologies (#tech) */}
      <TechnologiesSection />

      {/* 3. Soft Sage "Test • Match • Nourish" & Services Showcase */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#F9FAF3] via-[#F2F6EC] to-[#E6EFE0] px-4 pt-10 pb-14 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12 xl:px-14">
        {/* Subtle Organic Background Waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full sm:h-32"
        >
          <path
            d="M0,70 C280,130 560,25 900,85 C1150,125 1320,55 1440,75 L1440,160 L0,160 Z"
            className="fill-[#D4E2C9]/55"
          />
          <path
            d="M0,105 C340,55 680,145 1040,95 C1240,70 1360,105 1440,90 L1440,160 L0,160 Z"
            className="fill-[#C5D8B8]/45"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-block rounded-full border border-[#DCE7D5] bg-white/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E7A43] shadow-xs">
              {t({ en: "How Nutrifield Works", hi: "न्यूट्रीफील्ड कैसे काम करता है" })}
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#14532D] sm:text-4xl lg:text-[42px]">
              {t({
                en: "Test Match Nourish",
                hi: "जांच मिलान पोषण",
              })}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-[#4b5e51] sm:text-base">
              {t({
                en: "Every crop recommendation starts with your soil and leaf data — never guesswork.",
                hi: "हर फसल सलाह आपकी मिट्टी और पत्ती की जांच से शुरू होती है — अंदाज़े से नहीं।",
              })}
            </p>
          </div>
          <Link
            href="/soil-lab"
            className="group tap-target relative inline-flex w-fit shrink-0 items-center gap-3.5 overflow-hidden rounded-full border-2 border-[#7CC423] bg-[#0F2C14] py-2.5 pl-9 pr-3 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(20,83,45,0.55),inset_0_1px_1px_rgba(255,255,255,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9BE43E] hover:shadow-[0_12px_28px_-6px_rgba(68,145,28,0.5)] sm:text-base"
          >
            <Image
              src="/images/orchard/soil-sprout.jpg"
              alt=""
              fill
              sizes="240px"
              aria-hidden="true"
              className="object-cover object-left opacity-85 transition-transform duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0E2B14]/45 via-[#0F2F16]/75 to-[#0B2210]/90"
            />
            <span className="relative z-10 flex flex-col items-center">
              <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                {t({ en: "Book Soil Test", hi: "मृदा जांच बुक करें" })}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 120 10"
                className="mt-0.5 h-2 w-24 overflow-visible"
              >
                <path
                  d="M2 7 Q 60 1 118 6"
                  fill="none"
                  stroke="#8CE027"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/85 bg-black/20 text-white transition-all duration-300 group-hover:border-[#8CE027] group-hover:bg-[#8CE027] group-hover:text-[#0B2210]">
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* 3 Full-Bleed Photo-Overlay Process Cards */}
        <div className="relative z-10 mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {WORKFLOW_STAGES.map((stage, idx) => (
            <Link
              key={stage.key}
              href={stage.href}
              className={`group relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl bg-[#0E2A1D] p-6 text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_24px_48px_-12px_rgba(14,42,29,0.34)] sm:min-h-[340px] lg:min-h-[370px] xl:min-h-[390px] xl:p-7 ${idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
            >
              <Image
                src={stage.image}
                alt={stage.title.en}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B2217]/95 via-[#0E2A1D]/30 to-transparent"
              />

              <div className="relative z-10 mt-auto space-y-2.5 pt-24">
                <h3 className="text-2xl font-bold text-white sm:text-[26px]">
                  {t(stage.title)}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F2B705]">
                  {t(stage.cta)}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Popular Products (Full-Width, Compact & Professional) */}
      <section className="w-full px-4 py-12 sm:px-8 sm:py-14 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-4 border-b border-[#DCE7D5] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#14532D] sm:text-4xl">
              {t({ en: "Precision Crop Nutrition & PGRs", hi: "सटीक फसल पोषण एवं PGR उत्पाद" })}
            </h2>
          </div>
          <Link
            href="/crop-nutrition"
            className="tap-target inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#14532D] bg-white px-6 py-2.5 text-sm font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
          >
            {t({ en: "View all products", hi: "सभी उत्पाद देखें" })}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="nf-card group flex flex-col justify-between overflow-hidden bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-lg"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF5EA]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-4 pt-4 pb-2 xl:px-5 xl:pt-5">
                  <h3 className="text-base font-bold text-[#14532D] sm:truncate sm:text-[14px] xl:text-base">
                    {product.name}{" "}
                    <span className="text-xs font-semibold text-[#4b5e51] xl:text-sm">
                      ({product.packSize})
                    </span>
                  </h3>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2">
                <Link
                  href={`/crop-nutrition#${product.id}`}
                  className="tap-target flex w-full items-center justify-center gap-1.5 rounded-full bg-[#EEF5EA] px-4 py-2.5 text-sm font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
                >
                  {t({ en: "Composition & Dose", hi: "संरचना और मात्रा देखें" })}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Unified Smart Farm, Live Weather & Orchard Video Showcase */}
      <SmartFarmShowcase />

      {/* 6. Full-Width Harvest Planning CTA Banner with 4 Floating Solution Cards */}
      <section className="w-full px-4 py-12 pb-20 sm:px-8 sm:py-14 md:pb-16 lg:px-12 xl:px-14">
        <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-[#DCE7D5] bg-[#F7F9F1] p-6 shadow-[0_14px_40px_-14px_rgba(20,83,45,0.14)] sm:p-10 lg:p-12">
          {/* Background Sprout & Sunlit Soil Photo */}
          <Image
            src="/images/orchard/soil-sprout.jpg"
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="object-cover object-[center_72%]"
          />

          {/* Smooth Cream Fade from Top-Left for Text Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#F9FAF4] via-[#F6F8F0]/90 to-[#F6F8F0]/55 sm:bg-gradient-to-br sm:from-[#F9FAF4] sm:via-[#F6F8F0]/88 sm:to-[#F6F8F0]/45"
          />

          {/* Subtle Bottom-Left Sage Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-20 w-[65%] sm:h-24"
          >
            <path
              d="M0,45 C140,15 280,85 460,120 L0,120 Z"
              className="fill-[#7FA056]/25"
            />
            <path
              d="M0,78 C160,55 300,100 420,120 L0,120 Z"
              className="fill-[#4E7428]/20"
            />
          </svg>

          {/* Top Row: Heading & CTA Buttons */}
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-3">
              <h2 className="text-3xl font-bold leading-tight text-[#14532D] sm:text-4xl lg:text-[40px]">
                {t({
                  en: "Ready to plan your next harvest with science?",
                  hi: "क्या आप विज्ञान के साथ अपनी अगली फसल की योजना बनाने के लिए तैयार हैं?",
                })}
              </h2>
              <p className="text-sm leading-relaxed text-[#4b5e51] sm:text-base">
                {t({
                  en: "Book a Lab-to-Soil test, request virus-free HDP saplings, or speak directly with our agronomy team.",
                  hi: "मृदा जांच बुक करें, वायरस-मुक्त HDP पौधे मांगें, या हमारे कृषि विशेषज्ञों से बात करें।",
                })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/soil-lab"
                className="group tap-target inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FAD02C] to-[#F2B705] px-7 py-3.5 text-sm font-bold text-[#132217] shadow-[0_6px_18px_-4px_rgba(242,183,5,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-4px_rgba(242,183,5,0.62)] sm:flex-initial"
              >
                {t({ en: "Book Soil Test", hi: "मृदा जांच बुक करें" })}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="tap-target inline-flex flex-1 items-center justify-center rounded-full border border-[#14532D] bg-white/95 px-7 py-3.5 text-sm font-bold text-[#14532D] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#14532D] hover:text-white sm:flex-initial"
              >
                {t({ en: "Contact Us", hi: "संपर्क करें" })}
              </Link>
            </div>
          </div>

          {/* Bottom Row: 4 Animated Floating Quick-Solution Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {CTA_FLOATING_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                style={{ animationDelay: card.delay }}
                className="animate-nf-float group flex items-center gap-3.5 rounded-2xl border border-white/75 bg-white/85 p-3.5 shadow-[0_14px_30px_-10px_rgba(15,77,34,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E7B34]/45 hover:bg-white hover:shadow-[0_20px_38px_-10px_rgba(15,77,34,0.3)]"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#E8F4EA]">
                  <Image
                    src={card.image}
                    alt={card.title.en}
                    fill
                    sizes="64px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-heading text-sm font-bold text-[#14532D] sm:text-[15px]">
                    {t(card.title)}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#4b5e51]">
                    {t(card.sub)}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#1E7B34]">
                    {t({ en: "Explore", hi: "देखें" })}
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

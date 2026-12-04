"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  FlaskConical,
  Leaf,
  Microscope,
  ScanSearch,
  Sprout,
  Users,
} from "lucide-react";
import { ScrollHero } from "@/components/ScrollHero";
import { SmartFarmShowcase } from "@/components/SmartFarmShowcase";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCTS } from "@/data/products";

const QUICK_TILES = [
  {
    href: "/soil-lab",
    icon: FlaskConical,
    image: "/images/orchard/soil-sprout.jpg",
    title: { en: "Test your soil", hi: "मिट्टी की जांच करें" },
    sub: { en: "SOC, NPK & leaf lab analysis", hi: "कार्बन, NPK और पत्ती लैब जांच" },
  },
  {
    href: "/ai-agriculture",
    icon: ScanSearch,
    image: "/images/orchard/ai-drone-weather.jpg",
    title: { en: "Ask AI about any crop", hi: "फसल के बारे में AI से पूछें" },
    sub: { en: "Guided crop & weather check", hi: "निर्देशित फसल एवं मौसम जांच" },
  },
  {
    href: "/hdp-nursery",
    icon: Sprout,
    image: "/images/orchard/nursery-blossom-pots.jpg",
    title: { en: "Nursery and plants", hi: "नर्सरी और पौधे" },
    sub: { en: "Virus-free HDP clonal rootstocks", hi: "वायरस-मुक्त HDP क्लोनल पौधे" },
  },
  {
    href: "/farmers-centre",
    icon: Users,
    image: "/images/orchard/indian-farmer-orchard.jpg",
    title: { en: "Farmer stories", hi: "किसान कहानियां" },
    sub: { en: "Field guides, calendar & results", hi: "फील्ड गाइड, कैलेंडर एवं परिणाम" },
  },
];

export default function HomePage() {
  const { t } = useLanguage();

  const WORKFLOW_STAGES = [
    {
      key: "test",
      icon: Microscope,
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
      icon: Leaf,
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
      icon: Sprout,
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

      {/* 2. Four Photo-Backed Quick-Action Cards (Full-Width) */}
      <section id="quick-tiles" className="w-full px-4 py-12 sm:px-8 sm:py-14 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-4 border-b border-[#DCE7D5] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-heading text-2xl font-bold text-[#14532D] sm:text-3xl lg:text-[34px] 2xl:whitespace-nowrap">
            {t({
              en: "Key solutions for a healthier, higher-yield farm",
              hi: "स्वस्थ और अधिक उपज वाले खेत के लिए मुख्य समाधान",
            })}
          </h2>
          <Link
            href="/agronomy-advisory"
            className="tap-target inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#14532D] bg-white px-6 py-3 text-sm font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
          >
            {t({ en: "Get free crop advice", hi: "मुफ्त फसल सलाह लें" })}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid w-full grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className="nf-card group flex flex-col justify-between overflow-hidden shadow-sm transition hover:-translate-y-1 hover:border-[#1E7A43] hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF5EA]">
                    <Image
                      src={tile.image}
                      alt={tile.title.en}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative z-10 -mt-8 ml-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-[#EEF5EA] text-[#14532D] shadow-md transition group-hover:bg-[#14532D] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="px-6 pt-4 pb-3">
                    <h3 className="font-heading text-2xl font-bold text-[#14532D]">
                      {t(tile.title)}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4b5e51]">{t(tile.sub)}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF5EA] px-5 py-2.5 text-sm font-bold text-[#14532D] transition group-hover:bg-[#14532D] group-hover:text-white">
                    {t({ en: "Explore", hi: "देखें" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Soft Sage "Test • Match • Nourish" & Services Showcase */}
      <section className="w-full bg-[#EEF5EA] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-4 border-b border-[#DCE7D5] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7A43]">
              {t({ en: "How Nutrifield Works", hi: "न्यूट्रीफील्ड कैसे काम करता है" })}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#14532D] sm:text-4xl lg:text-[40px]">
              {t({
                en: "Test. Match. Nourish.",
                hi: "जांच. मिलान. पोषण.",
              })}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4b5e51] sm:text-base">
              {t({
                en: "Every crop recommendation starts with your soil and leaf data — never guesswork.",
                hi: "हर फसल सलाह आपकी मिट्टी और पत्ती की जांच से शुरू होती है — अंदाज़े से नहीं।",
              })}
            </p>
          </div>
          <Link
            href="/soil-lab"
            className="tap-target inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#F2B705] px-7 py-3.5 text-sm font-bold text-[#14532D] shadow-sm transition hover:bg-[#e0a800]"
          >
            {t({ en: "Book Soil Test", hi: "मृदा जांच बुक करें" })}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Full-Bleed Photo-Overlay Process Cards (Clean, No Clutter, No Shadow) */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-7">
          {WORKFLOW_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <Link
                key={stage.key}
                href={stage.href}
                className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[14px] bg-[#0E2A1D] p-5 text-white transition hover:-translate-y-0.5 sm:min-h-[380px] sm:p-6"
              >
                <Image
                  src={stage.image}
                  alt={stage.title.en}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E2A1D]/90 via-[#0E2A1D]/25 to-transparent"
                />

                <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-[#A3D65C] backdrop-blur-md">
                  <Icon className="h-6 w-6" />
                </div>

                <div className="relative z-10 mt-auto space-y-2.5 pt-24">
                  <h3 className="font-heading text-2xl font-bold text-white sm:text-[26px]">
                    {t(stage.title)}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F2B705] group-hover:underline">
                    {t(stage.cta)}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Popular Products (Full-Width, Compact & Professional) */}
      <section className="w-full px-4 py-12 sm:px-8 sm:py-14 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-4 border-b border-[#DCE7D5] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-bold text-[#14532D] sm:text-4xl">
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
                <div className="px-5 pt-4 pb-2">
                  <span className="inline-block rounded-full bg-[#EEF5EA] px-3 py-1 text-[11px] font-semibold text-[#14532D]">
                    {product.category} • {product.packSize}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#14532D]">
                    {product.name}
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

      {/* 6. Clean Full-Width Harvest Planning CTA (No Badges, No Clutter) */}
      <section className="w-full px-4 py-12 pb-20 sm:px-8 sm:py-14 md:pb-16 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-6 rounded-[14px] border border-[#DCE7D5] bg-[#EEF5EA] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-2xl font-bold leading-snug text-[#14532D] sm:text-3xl">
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

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/soil-lab"
              className="tap-target inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F2B705] px-7 py-3.5 text-sm font-bold text-[#14532D] transition hover:bg-[#e0a800] sm:flex-initial"
            >
              {t({ en: "Book Soil Test", hi: "मृदा जांच बुक करें" })}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="tap-target inline-flex flex-1 items-center justify-center rounded-full border border-[#14532D] bg-white px-7 py-3.5 text-sm font-semibold text-[#14532D] transition hover:bg-[#14532D] hover:text-white sm:flex-initial"
            >
              {t({ en: "Contact Us", hi: "संपर्क करें" })}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { PRODUCTS, ProductCategory } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES: ProductCategory[] = [
  "All",
  "PGR Solution",
  "Bio-Stimulant",
  "Soil Enhancer",
  "Micronutrients",
  "Foliar Nutrition",
];

export default function CropNutritionPage() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ProductCategory>("All");

  const filtered =
    selected === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7A43]">
          {t({ en: "Test • Match • Nourish", hi: "जांच • मिलान • पोषण" })}
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Crop Nutrition & PGRs", hi: "फसल पोषण एवं PGR उत्पाद" })}
        </h1>
        <p className="mt-3 text-base text-[#4b5e51]">
          {t({
            en: "Bio-stimulants, specialty PGRs for flowering, fruit setting & sizing, chelated micronutrients, and 100% organic vermicompost.",
            hi: "बायो-स्टिमुलेंट्स, फल सेट व आकार के लिए विशेष PGR, चेलेटेड सूक्ष्म पोषक तत्व और 100% जैविक वर्मीकम्पोस्ट।",
          })}
        </p>
      </div>

      {/* Quick Product Cards Overview */}
      <section className="mt-8">
        <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
          {t({ en: "Precision Crop Nutrition & PGRs", hi: "सटीक फसल पोषण एवं PGR उत्पाद" })}
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                <a
                  href={`#${product.id}`}
                  className="tap-target flex w-full items-center justify-center gap-1.5 rounded-full bg-[#EEF5EA] px-4 py-2.5 text-sm font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
                >
                  {t({ en: "Composition & Dose", hi: "संरचना और मात्रा देखें" })}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter Chips */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition ${
              selected === cat
                ? "bg-[#14532D] text-white"
                : "border border-[#DCE7D5] bg-white text-[#14532D] hover:bg-[#EEF5EA]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className="mt-8 space-y-8">
        {filtered.map((product) => (
          <article
            key={product.id}
            id={product.id}
            className="nf-card grid gap-6 overflow-hidden p-5 sm:p-6 lg:grid-cols-12"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#EEF5EA] lg:col-span-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-4 lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#EEF5EA] px-3 py-1 text-xs font-bold text-[#14532D]">
                    {product.category}
                  </span>
                  <span className="rounded-full bg-[#F2B705]/20 px-3 py-1 text-xs font-bold text-[#14532D]">
                    {product.packSize}
                  </span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#14532D] sm:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#1E7A43]">{t(product.subtitle)}</p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-[#FBFCF8] p-4 border border-[#DCE7D5]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                      {t({ en: "Key Benefits", hi: "मुख्य लाभ" })}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#132217]">
                      {product.benefits.map((b) => (
                        <li key={b.en} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E7A43]" />
                          <span>{t(b)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#FBFCF8] p-4 border border-[#DCE7D5]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                      {t({ en: "Composition & Dosage", hi: "संरचना और मात्रा" })}
                    </h3>
                    <p className="mt-2 text-xs font-semibold text-[#1E7A43]">{t(product.dosage)}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#4b5e51]">
                      {product.composition.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="font-semibold text-[#14532D]">
                    {t({ en: "Crops:", hi: "फसलें:" })}
                  </span>
                  {product.crops.map((crop) => (
                    <span key={crop} className="rounded-full bg-[#EEF5EA] px-2.5 py-0.5 text-[#14532D]">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7D5] pt-4">
                <p className="flex items-center gap-1.5 text-xs text-[#4b5e51]">
                  <Info className="h-4 w-4 text-[#C9922E]" />
                  {t(product.precautions[0])}
                </p>
                <div className="flex gap-2.5">
                  <Link
                    href="/contact"
                    className="tap-target inline-flex items-center rounded-full bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#14532D]"
                  >
                    {t({ en: "Enquire / Order", hi: "पूछताछ / ऑर्डर करें" })}
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

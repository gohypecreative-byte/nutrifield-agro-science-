"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight, Info } from "lucide-react";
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollProducts = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.8, 280);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const filtered =
    selected === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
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
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
            {t({ en: "Precision Crop Nutrition & PGRs", hi: "सटीक फसल पोषण एवं PGR उत्पाद" })}
          </h2>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollProducts("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll products left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7D5] bg-white text-[#14532D] shadow-sm transition hover:bg-[#EEF5EA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollProducts("right")}
              disabled={!canScrollRight}
              aria-label="Scroll products right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7D5] bg-white text-[#14532D] shadow-sm transition hover:bg-[#EEF5EA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="mt-6 flex gap-6 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:#DCE7D5_transparent]"
        >
          {PRODUCTS.map((product) => (
            <a
              key={product.id}
              href={`#${product.id}`}
              className="nf-card group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-lg sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FAF5]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-4 py-4 xl:px-5">
                <h3 className="text-base font-bold text-[#14532D] sm:truncate sm:text-[14px] xl:text-base">
                  {product.name}{" "}
                  <span className="text-xs font-semibold text-[#4b5e51] xl:text-sm">
                    ({product.packSize})
                  </span>
                </h3>
              </div>
            </a>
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

                <div className="mt-4 rounded-xl border border-[#DCE7D5] bg-[#FBFCF8] p-4">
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

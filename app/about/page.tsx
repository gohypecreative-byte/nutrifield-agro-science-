"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, Globe2, Sprout } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <span className="inline-block rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7A43]">
            {t({ en: "About Us", hi: "हमारे बारे में" })}
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
            {COMPANY.name}
          </h1>
          <p className="text-base leading-relaxed text-[#4b5e51] sm:text-lg">
            {t({
              en: "Built to bridge the gap between soil science and everyday Indian farming, Nutrifield combines Lab-to-Soil diagnostics, precision specialty nutrition, and certified virus-free HDP planting material.",
              hi: "मृदा विज्ञान और भारतीय खेती के बीच की दूरी को कम करने के लिए निर्मित, न्यूट्रीफील्ड लैब-टू-सॉइल जांच, सटीक फसल पोषण और प्रमाणित वायरस-मुक्त HDP पौधों को एक साथ लाता है।",
            })}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="nf-card p-4">
              <p className="text-xs font-bold uppercase text-[#1E7A43]">
                {t({ en: "Our Mission", hi: "हमारा मिशन" })}
              </p>
              <p className="mt-1 text-sm text-[#132217]">
                {t({
                  en: "Deliver lab-verified, residue-conscious nutrition and true-to-type HDP saplings that protect soil carbon and farmer income.",
                  hi: "लैब-परीक्षित पोषण और प्रमाणित HDP पौधे उपलब्ध कराना जो मिट्टी के कार्बन और किसान की आय की रक्षा करें।",
                })}
              </p>
            </div>
            <div className="nf-card p-4">
              <p className="text-xs font-bold uppercase text-[#1E7A43]">
                {t({ en: "Our Vision", hi: "हमारा विज़न" })}
              </p>
              <p className="mt-1 text-sm text-[#132217]">
                {t({
                  en: "A transparent, science-led agricultural ecosystem serving orchardists and farmers across India and globally.",
                  hi: "भारत और विश्व स्तर पर बागवानों व किसानों के लिए एक पारदर्शी, विज्ञान-आधारित कृषि मंच।",
                })}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="nf-card overflow-hidden p-3 shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
              <Image
                src="/images/brand/nutrifield-card.jpg"
                alt="Nutrifield Agro Science Private Limited Official Card"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 space-y-1 px-2 pb-1 text-xs text-[#4b5e51]">
              <p className="font-semibold text-[#14532D]">CIN: {COMPANY.cin} • GSTIN: {COMPANY.gstin}</p>
              <p>{t(COMPANY.registeredOffice)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pillars & Collaborations */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Award,
            title: { en: "Quality & Compliance", hi: "गुणवत्ता एवं अनुपालन" },
            desc: {
              en: "Batch-level quality checks, clear composition labels, and DPDP Act 2023 aligned farmer data privacy.",
              hi: "प्रत्येक बैच की गुणवत्ता जांच, स्पष्ट लेबल और किसान डेटा गोपनीयता।",
            },
          },
          {
            icon: Globe2,
            title: { en: "Technical Collaborations", hi: "तकनीकी साझेदारी" },
            desc: {
              en: "Working alongside horticulture specialists, clonal rootstock nurseries, and soil testing labs across Himachal Pradesh & Haryana.",
              hi: "हिमाचल प्रदेश और हरियाणा में बागवानी विशेषज्ञों, नर्सरी और मृदा प्रयोगशालाओं के साथ सहयोग।",
            },
          },
          {
            icon: Building2,
            title: { en: "Leadership & Agronomy", hi: "नेतृत्व एवं कृषि विज्ञान" },
            desc: {
              en: "Guided by field agronomists, plant nutrition formulators, and orchard management advisors.",
              hi: "अनुभवी कृषि वैज्ञानिकों, पोषण विशेषज्ञों और बागवानी सलाहकारों द्वारा निर्देशित।",
            },
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title.en} className="nf-card p-6">
              <Icon className="h-7 w-7 text-[#1E7A43]" />
              <h2 className="mt-3 font-heading text-xl font-bold text-[#14532D]">{t(item.title)}</h2>
              <p className="mt-2 text-sm text-[#4b5e51]">{t(item.desc)}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 nf-card flex flex-wrap items-center justify-between gap-4 bg-[#EEF5EA] p-6">
        <div className="flex items-center gap-3">
          <Sprout className="h-8 w-8 text-[#14532D]" />
          <div>
            <p className="font-heading text-lg font-bold text-[#14532D]">
              {t({ en: "Want to partner or visit our team?", hi: "साझेदारी करना चाहते हैं या मिलना चाहते हैं?" })}
            </p>
            <p className="text-xs text-[#4b5e51]">{t(COMPANY.regionalHub)}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/careers" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#14532D] border border-[#DCE7D5]">
            {t({ en: "Careers & Partnerships", hi: "करियर एवं साझेदारी" })}
          </Link>
          <Link href="/contact" className="rounded-full bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#14532D]">
            {t({ en: "Contact Us", hi: "संपर्क करें" })}
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Sprout } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ROOTSTOCKS = [
  { crop: "Apple (HDP)", rootstock: "M9 / M9-T337", spacing: "1.0m × 3.0m", fruiting: "Year 2–3" },
  { crop: "Apple (Semi-Dwarf)", rootstock: "MM106 / MM111", spacing: "2.5m × 4.0m", fruiting: "Year 3–4" },
  { crop: "Pear", rootstock: "Quince C / OHxF", spacing: "1.5m × 3.5m", fruiting: "Year 2–3" },
  { crop: "Stone Fruits (Peach/Plum)", rootstock: "GF-677 / Krymsk", spacing: "2.0m × 4.0m", fruiting: "Year 2–3" },
];

export default function HdpNurseryPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold text-[#1E7A43]">
            <Sprout className="h-4 w-4" />
            {t({ en: "HDP Nursery", hi: "HDP नर्सरी" })}
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
            {t({
              en: "Certified, Virus-Free HDP Planting Material",
              hi: "प्रमाणित, वायरस-मुक्त HDP पौधे एवं रूटस्टॉक",
            })}
          </h1>
          <p className="text-base leading-relaxed text-[#4b5e51]">
            {t({
              en: "Propagated from genuine, traceable mother trees inside bio-secure polyhouses with ELISA/PCR pathogen screening, precision grafting, and phased outdoor hardening.",
              hi: "जैव-सुरक्षित पॉलीहाउस में एलीट मदर प्लांट्स से तैयार, ELISA/PCR वायरस जांच, सटीक ग्राफ्टिंग और हार्डनिंग के साथ।",
            })}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="tap-target inline-flex items-center rounded-full bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#14532D]"
            >
              {t({ en: "Request Sapling Availability", hi: "पौधों की उपलब्धता पूछें" })}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
            <Image
              src="/images/orchard/apples-dark-leaf.jpg"
              alt="High Density Apple Orchard Harvest"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Four Nursery Pillars */}
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: { en: "Elite Mother Trees", hi: "एलीट मदर प्लांट्स" }, desc: { en: "100% varietal purity and authentic scion genetics.", hi: "100% शुद्ध किस्म और प्रमाणित जेनेटिक्स।" } },
          { title: { en: "ELISA / PCR Indexing", hi: "ELISA / PCR जांच" }, desc: { en: "Periodic virus & pathogen screening for zero replanting loss.", hi: "वायरस और रोग-मुक्त पौधों की लैब जांच।" } },
          { title: { en: "Bio-Secure Polyhouses", hi: "जैव-सुरक्षित पॉलीहाउस" }, desc: { en: "Sterile growing media, micro-irrigation, and fibrous roots.", hi: "रोगाणु-रहित मीडिया और मजबूत सफेद जड़ें।" } },
          { title: { en: "Phased Hardening", hi: "चरणबद्ध हार्डनिंग" }, desc: { en: "Acclimatized for real hill & northern plains weather.", hi: "मैदानी और पहाड़ी मौसम के लिए तैयार पौधे।" } },
        ].map((p) => (
          <div key={p.title.en} className="nf-card p-5">
            <ShieldCheck className="h-6 w-6 text-[#1E7A43]" />
            <h2 className="mt-3 font-heading text-lg font-bold text-[#14532D]">{t(p.title)}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4b5e51]">{t(p.desc)}</p>
          </div>
        ))}
      </div>

      {/* Rootstock Table */}
      <div className="mt-12 nf-card overflow-hidden p-6">
        <h2 className="font-heading text-2xl font-bold text-[#14532D]">
          {t({ en: "Rootstock & Orchard Spacing Guide", hi: "रूटस्टॉक एवं बगीचा दूरी गाइड" })}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#DCE7D5] bg-[#EEF5EA] text-[#14532D]">
              <tr>
                <th className="px-4 py-3 font-bold">{t({ en: "Crop", hi: "फसल" })}</th>
                <th className="px-4 py-3 font-bold">{t({ en: "Rootstock", hi: "रूटस्टॉक" })}</th>
                <th className="px-4 py-3 font-bold">{t({ en: "Typical Spacing", hi: "दूरी" })}</th>
                <th className="px-4 py-3 font-bold">{t({ en: "Commercial Harvest", hi: "प्रारंभिक फलन" })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE7D5]">
              {ROOTSTOCKS.map((r) => (
                <tr key={r.crop}>
                  <td className="px-4 py-3 font-semibold text-[#14532D]">{r.crop}</td>
                  <td className="px-4 py-3">{r.rootstock}</td>
                  <td className="px-4 py-3">{r.spacing}</td>
                  <td className="px-4 py-3 inline-flex items-center gap-1.5 text-[#1E7A43] font-medium">
                    <CheckCircle2 className="h-4 w-4" /> {r.fruiting}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

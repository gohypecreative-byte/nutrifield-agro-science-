"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const TOOLS = [
  {
    image: "/images/machinery/airblast-drone-sprayer.jpg",
    name: { en: "Orchard Air-Blast & Drone Sprayers", hi: "बगीचा एयर-ब्लास्ट एवं ड्रोन स्प्रेयर" },
    desc: {
      en: "Uniform canopy coverage for high-density orchards with reduced water & drift loss.",
      hi: "कम पानी में हाई-डेंसिटी बगीचों के लिए एकसमान और सटीक छिड़काव।",
    },
  },
  {
    image: "/images/machinery/drip-venturi-fertigation.jpg",
    name: { en: "Drip & Venturi Fertigation Units", hi: "ड्रिप एवं वेंचुरी फर्टिगेशन इकाई" },
    desc: {
      en: "Precision root-zone nutrient delivery matched to orchard block stages.",
      hi: "जड़ क्षेत्र में सीधे और सटीक पोषक तत्व पहुंचाने की प्रणाली।",
    },
  },
  {
    image: "/images/machinery/pruning-grafting-augers.jpg",
    name: { en: "Pruning Shears, Grafting & Soil Augers", hi: "प्रूनिंग कैंची, ग्राफ्टिंग एवं मृदा औजार" },
    desc: {
      en: "Ergonomic orchard hand tools, sapling augers, and clean grafting knives.",
      hi: "बगीचे की छंटाई, ग्राफ्टिंग और मिट्टी नमूना लेने के आधुनिक उपकरण।",
    },
  },
];

export default function MachineryPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
            {t({ en: "Precision Equipment for Modern Orchards & Farms", hi: "आधुनिक बगीचों और खेतों के लिए सटीक उपकरण" })}
          </h1>
          <p className="text-base text-[#4b5e51]">
            {t({
              en: "Save labour, improve spray uniformity, and handle orchard operations on schedule.",
              hi: "श्रम बचाएं, छिड़काव की गुणवत्ता सुधारें और समय पर बगीचे के काम पूरे करें।",
            })}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg">
            <Image
              src="/images/orchard/smart-orchard-drone-iot.jpg"
              alt="Precision Orchard Drone and Machinery"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TOOLS.map((tool) => (
          <div
            key={tool.name.en}
            className="nf-card group flex flex-col justify-between overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
          >
            <div>
              <div className="relative aspect-video w-full overflow-hidden bg-[#EEF5EA]">
                <Image
                  src={tool.image}
                  alt={t(tool.name)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 pb-0">
                <h2 className="font-heading text-xl font-bold text-[#14532D]">{t(tool.name)}</h2>
                <p className="mt-2 text-sm text-[#4b5e51]">{t(tool.desc)}</p>
              </div>
            </div>
            <div className="p-6 pt-5">
              <Link
                href="/contact"
                className="inline-flex w-fit rounded-full bg-[#EEF5EA] px-4 py-2 text-xs font-semibold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
              >
                {t({ en: "Request Demo / Quote", hi: "डेमो / कोटेशन मांगें" })}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

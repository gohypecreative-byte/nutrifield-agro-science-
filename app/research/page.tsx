"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const TRIALS = [
  {
    crop: "Apple (Jubbal Belt)",
    practice: { en: "Pink Bud + Full Bloom BloomBoost Pro + Soil SOC Match", hi: "पिंक बड + फुल ब्लूम पोषण + मिट्टी कार्बन मिलान" },
    outcome: { en: "Improved fruit set consistency and reduced early flower drop", hi: "बेहतर फल सेट और फूल झड़ने में कमी" },
  },
  {
    crop: "High-Density Orchard (M9)",
    practice: { en: "FruitMax Gold at Pea & Marble Stage + Drip Fertigation", hi: "पी एवं मार्बल अवस्था में फ्रूटमैक्स गोल्ड + ड्रिप फर्टिगेशन" },
    outcome: { en: "Uniform fruit sizing, stronger colour finish, and market grade", hi: "एकसमान फल आकार, चमकदार रंग और बेहतर मंडी ग्रेड" },
  },
  {
    crop: "Orchard Soil Recovery",
    practice: { en: "Nutrifield Premium Vermicompost + Bio-Stimulants", hi: "न्यूट्रीफील्ड प्रीमियम वर्मीकम्पोस्ट + बायो-स्टिमुलेंट्स" },
    outcome: { en: "Active white root mass and higher topsoil moisture retention", hi: "सक्रिय सफेद जड़ें और मिट्टी की नमी में सुधार" },
  },
];

export default function ResearchPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
            {t({ en: "Batch Quality Testing & Field Trial Validation", hi: "बैच गुणवत्ता जांच एवं फील्ड ट्रायल परिणाम" })}
          </h1>
          <p className="text-base text-[#4b5e51]">
            {t({
              en: "Every formulation and HDP sapling batch undergoes laboratory screening, biometric checks, and multi-season orchard observation.",
              hi: "प्रत्येक उत्पाद और HDP पौधा बैच प्रयोगशाला जांच और बगीचा परीक्षण से गुजरता है।",
            })}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-lg">
            <Image
              src="/images/orchard/red-apples-cluster.jpg"
              alt="Field Trial Apple Cluster"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            image: "/images/research/batch-purity-ph.jpg",
            title: { en: "Batch Purity & pH Checks", hi: "बैच शुद्धता और pH जांच" },
            desc: { en: "Every liquid and granular lot is checked for solubility and nutrient stability.", hi: "हर बैच की घुलनशीलता और स्थिरता की जांच।" },
          },
          {
            image: "/images/research/elisa-pcr-indexing.jpg",
            title: { en: "ELISA / PCR Virus Indexing", hi: "ELISA / PCR वायरस जांच" },
            desc: { en: "Mother blocks and clonal rootstocks screened for latent pathogens.", hi: "मदर प्लांट्स और रूटस्टॉक की रोग-मुक्त जांच।" },
          },
          {
            image: "/images/research/soil-carbon-rd.jpg",
            title: { en: "Soil Carbon & Microbial R&D", hi: "मृदा कार्बन एवं सूक्ष्मजीव शोध" },
            desc: { en: "Measuring how organic-first blends rebuild living topsoil.", hi: "जैविक मिश्रण से मिट्टी की उर्वरता सुधार का अध्ययन।" },
          },
        ].map((item) => (
          <div
            key={item.title.en}
            className="nf-card group flex flex-col overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#EEF5EA]">
              <Image
                src={item.image}
                alt={t(item.title)}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-heading text-xl font-bold text-[#14532D]">{t(item.title)}</h2>
              <p className="mt-2 text-sm text-[#4b5e51]">{t(item.desc)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 nf-card overflow-hidden p-6">
        <h2 className="font-heading text-2xl font-bold text-[#14532D]">
          {t({ en: "Field Trial Observations", hi: "फील्ड ट्रायल अवलोकन" })}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#DCE7D5] bg-[#EEF5EA] text-[#14532D]">
              <tr>
                <th className="px-4 py-3 font-bold">{t({ en: "Focus Area", hi: "फसल / क्षेत्र" })}</th>
                <th className="px-4 py-3 font-bold">{t({ en: "Protocol", hi: "प्रक्रिया" })}</th>
                <th className="px-4 py-3 font-bold">{t({ en: "Observed Outcome", hi: "परिणाम" })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE7D5]">
              {TRIALS.map((tr) => (
                <tr key={tr.crop}>
                  <td className="px-4 py-3 font-semibold text-[#14532D]">{tr.crop}</td>
                  <td className="px-4 py-3">{t(tr.practice)}</td>
                  <td className="px-4 py-3 text-[#1E7A43] font-medium">{t(tr.outcome)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export default function AgronomyAdvisoryPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Expert Consultation & Orchard Management", hi: "विशेषज्ञ परामर्श एवं बगीचा प्रबंधन" })}
        </h1>
        <p className="mt-3 text-base text-[#4b5e51]">
          {t({
            en: "From dormant pruning and Pink Bud nutrition to post-harvest soil recovery, our agronomists guide every stage.",
            hi: "डोरमैंट प्रूनिंग और पिंक बड पोषण से लेकर कटाई के बाद मिट्टी सुधार तक हर चरण में विशेषज्ञ मार्गदर्शन।",
          })}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            image: "/images/advisory/orchard-canopy-pruning.jpg",
            title: { en: "Orchard Canopy & Pruning", hi: "बगीचा छंटाई एवं प्रशिक्षण" },
            desc: { en: "HDP central-leader training, spur balance, and pollination planning.", hi: "HDP सेंट्रल लीडर प्रशिक्षण और परागण योजना।" },
          },
          {
            image: "/images/advisory/stage-wise-nutrition.jpg",
            title: { en: "Stage-Wise Nutrition", hi: "अवस्था-आधारित पोषण" },
            desc: { en: "Custom nutrition calendars matched to your Lab-to-Soil report.", hi: "मिट्टी जांच रिपोर्ट के अनुसार सटीक पोषण कैलेंडर।" },
          },
          {
            image: "/images/advisory/farmer-field-training.jpg",
            title: { en: "Farmer Field Training", hi: "किसान प्रशिक्षण शिविर" },
            desc: { en: "On-orchard demonstrations across Himachal & Haryana belts.", hi: "हिमाचल और हरियाणा में प्रत्यक्ष बगीचा प्रशिक्षण।" },
          },
        ].map((card) => (
          <div
            key={card.title.en}
            className="nf-card group flex flex-col overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#EEF5EA]">
              <Image
                src={card.image}
                alt={t(card.title)}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-heading text-xl font-bold text-[#14532D]">{t(card.title)}</h2>
              <p className="mt-2 text-sm text-[#4b5e51]">{t(card.desc)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 nf-card flex flex-wrap items-center justify-between gap-4 bg-[#EEF5EA] p-6">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#14532D]">
            {t({ en: "Speak with our Agronomy Desk", hi: "हमारे कृषि विशेषज्ञों से बात करें" })}
          </h2>
          <p className="mt-1 text-sm text-[#4b5e51]">{t(COMPANY.hours)}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${COMPANY.phonePrimary.replace(/\s+/g, "")}`}
            className="tap-target inline-flex items-center gap-2 rounded-full bg-[#14532D] px-6 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phonePrimary}
          </a>
          <a
            href={`https://wa.me/${COMPANY.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target inline-flex items-center gap-2 rounded-full bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#14532D]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Advisory
          </a>
          <Link
            href="/contact"
            className="tap-target inline-flex items-center rounded-full border border-[#14532D] bg-white px-6 py-3 text-sm font-semibold text-[#14532D]"
          >
            {t({ en: "Send Enquiry", hi: "पूछताछ भेजें" })}
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Handshake, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const OPENINGS = [
  {
    role: { en: "Field Agronomist (Orchard & HDP)", hi: "फील्ड कृषि विशेषज्ञ (बगीचा एवं HDP)" },
    location: "Shimla / Kinnaur, HP",
    type: "Full-time",
    image: "/images/careers/field-agronomist.jpg",
  },
  {
    role: { en: "Soil & Leaf Lab Technician", hi: "मृदा एवं पत्ती लैब तकनीशियन" },
    location: "Jubbal / Shimla, HP",
    type: "Full-time",
    image: "/images/careers/soil-leaf-lab-technician.jpg",
  },
  {
    role: { en: "Regional Territory & Dealer Lead", hi: "क्षेत्रीय डीलर एवं वितरण प्रमुख" },
    location: "Himachal Pradesh",
    type: "Full-time",
    image: "/images/careers/regional-territory-lead.jpg",
  },
];

export default function CareersPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Grow With Nutrifield Agro Science", hi: "न्यूट्रीफील्ड एग्रो साइंस के साथ जुड़ें" })}
        </h1>
        <p className="mt-3 text-base text-[#4b5e51]">
          {t({
            en: "We welcome passionate agronomists, lab specialists, and trusted regional agri-dealers across India.",
            hi: "हम पूरे भारत में कृषि विशेषज्ञों, लैब तकनीशियनों और विश्वसनीय डीलरों का स्वागत करते हैं।",
          })}
        </p>
      </div>

      <h2 className="mt-10 font-heading text-2xl font-bold text-[#14532D]">
        {t({ en: "Current Openings", hi: "वर्तमान रिक्तियां" })}
      </h2>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {OPENINGS.map((job) => (
          <div
            key={job.role.en}
            className="nf-card group flex flex-col justify-between overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
          >
            <div>
              <div className="relative aspect-video w-full overflow-hidden bg-[#EEF5EA]">
                <Image
                  src={job.image}
                  alt={t(job.role)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 pb-0">
                <span className="rounded-full bg-[#EEF5EA] px-3 py-1 text-xs font-semibold text-[#14532D]">
                  {job.type}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#14532D]">{t(job.role)}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#4b5e51]">
                  <MapPin className="h-3.5 w-3.5 text-[#1E7A43]" />
                  {job.location}
                </p>
              </div>
            </div>
            <div className="p-6 pt-5">
              <Link
                href="/contact"
                className="inline-flex w-fit rounded-full bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-white"
              >
                {t({ en: "Apply via Contact Form", hi: "आवेदन करें" })}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 nf-card flex flex-wrap items-center justify-between gap-4 bg-[#EEF5EA] p-6">
        <div className="flex items-start gap-3 max-w-2xl">
          <Handshake className="mt-1 h-7 w-7 shrink-0 text-[#1E7A43]" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#14532D]">
              {t({ en: "Become an Authorized Nutrifield Dealer", hi: "अधिकृत न्यूट्रीफील्ड डीलर बनें" })}
            </h2>
            <p className="mt-1 text-sm text-[#4b5e51]">
              {t({
                en: "Partner with us to bring lab-tested PGRs, vermicompost, and certified HDP saplings to your district.",
                hi: "अपने जिले में लैब-परीक्षित PGR, वर्मीकम्पोस्ट और प्रमाणित HDP पौधे लाने के लिए साझेदारी करें।",
              })}
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="tap-target inline-flex items-center rounded-full bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#14532D]"
        >
          {t({ en: "Partner Enquiry", hi: "डीलर पूछताछ" })}
        </Link>
      </div>
    </div>
  );
}

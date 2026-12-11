"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ROOTSTOCKS = [
  { crop: "Apple (HDP)", rootstock: "M9 / M9-T337", spacing: "1.0m × 3.0m", fruiting: "Year 2–3" },
  { crop: "Apple (Semi-Dwarf)", rootstock: "MM106 / MM111", spacing: "2.5m × 4.0m", fruiting: "Year 3–4" },
  { crop: "Pear", rootstock: "Quince C / OHxF", spacing: "1.5m × 3.5m", fruiting: "Year 2–3" },
  { crop: "Stone Fruits (Peach/Plum)", rootstock: "GF-677 / Krymsk", spacing: "2.0m × 4.0m", fruiting: "Year 2–3" },
];

const NURSERY_PILLARS = [
  {
    image: "/images/nursery/pillar-mother-trees.jpg",
    title: { en: "Elite Mother Trees", hi: "एलीट मदर प्लांट्स" },
    desc: {
      en: "100% varietal purity and authentic scion genetics sourced from verified mother blocks.",
      hi: "100% शुद्ध किस्म और प्रमाणित मदर ब्लॉक से प्राप्त जेनेटिक्स।",
    },
  },
  {
    image: "/images/nursery/pillar-elisa-pcr.jpg",
    title: { en: "ELISA / PCR Indexing", hi: "ELISA / PCR जांच" },
    desc: {
      en: "Periodic virus & pathogen screening for zero replanting loss and healthy establishment.",
      hi: "वायरस और रोग-मुक्त पौधों की लैब जांच ताकि दोबारा लगाने का नुकसान न हो।",
    },
  },
  {
    image: "/images/nursery/pillar-polyhouse.jpg",
    title: { en: "Bio-Secure Polyhouses", hi: "जैव-सुरक्षित पॉलीहाउस" },
    desc: {
      en: "Sterile growing media, micro-irrigation, and dense fibrous white root development.",
      hi: "रोगाणु-रहित मीडिया, सूक्ष्म सिंचाई और मजबूत रेशेदार जड़ विकास।",
    },
  },
  {
    image: "/images/nursery/pillar-hardening.jpg",
    title: { en: "Phased Hardening", hi: "चरणबद्ध हार्डनिंग" },
    desc: {
      en: "Acclimatized outdoors for real Himalayan hill & northern plains weather conditions.",
      hi: "मैदानी और पहाड़ी मौसम के लिए प्राकृतिक रूप से तैयार पौधे।",
    },
  },
];

function NurseryVideoCard({
  src,
  poster,
  title,
  desc,
}: {
  src: string;
  poster: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white shadow-sm">
      <video
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="aspect-video w-full bg-[#0E2A1D] object-cover"
      />
      <div className="p-4">
        <h3 className="font-['Poppins'] text-base font-bold text-[#0F4D22]">{title}</h3>
        <p className="mt-1 text-xs text-[#4b5e51]">{desc}</p>
      </div>
    </div>
  );
}

export default function HdpNurseryPage() {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-[#FBFCF8]">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-[#F4F8F4] via-white to-[#EAF4E6] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <h1 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({
                en: "Certified, Virus-Free HDP Planting Material",
                hi: "प्रमाणित, वायरस-मुक्त HDP पौधे एवं रूटस्टॉक",
              })}
            </h1>
            <p className="text-base leading-relaxed text-[#3D4F42] sm:text-lg">
              {t({
                en: "We provide certified, virus-free planting material for high-density planting (HDP). Healthy, uniform plants establish quickly, grow evenly and give higher yields from every acre — lowering the risk of disease spreading through your field.",
                hi: "हम हाई-डेंसिटी प्लांटिंग (HDP) के लिए प्रमाणित, वायरस-मुक्त पौधे उपलब्ध कराते हैं। स्वस्थ और एकसमान पौधे जल्दी जड़ पकड़ते हैं और प्रति एकड़ अधिक उपज देते हैं।",
              })}
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                { en: "100% Varietal Purity", hi: "100% शुद्ध किस्म" },
                { en: "Dense Fibrous Roots", hi: "मजबूत रेशेदार जड़ें" },
                { en: "Shimla Hills Acclimatized", hi: "पहाड़ी मौसम अनुकूलित" },
              ].map((badge) => (
                <span
                  key={badge.en}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7D5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F4D22] shadow-2xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1E7B34]" />
                  {t(badge)}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="group tap-target inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#FAD02C] to-[#F2B705] px-7 py-3.5 text-sm font-bold text-[#0F4D22] shadow-[0_8px_20px_-6px_rgba(244,180,0,0.55)] transition hover:-translate-y-0.5"
              >
                {t({ en: "Request Sapling Availability", hi: "पौधों की उपलब्धता पूछें" })}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#rootstocks"
                className="tap-target inline-flex items-center rounded-full border border-[#1E7B34]/35 bg-white px-6 py-3.5 text-sm font-bold text-[#0F4D22] transition hover:bg-[#E8F4EA]"
              >
                {t({ en: "Rootstock Spacing Guide", hi: "रूटस्टॉक दूरी गाइड" })}
              </a>
            </div>
          </div>

          {/* Right Real Nursery Photo Showcase */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_20px_50px_-14px_rgba(15,77,34,0.28)]">
              <Image
                src="/images/nursery/nursery-2.jpg"
                alt="Nutrifield High-Density Apple Nursery in Shimla Hills"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Real Nursery Field Gallery & Videos */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
        <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
          {t({
            en: "Inside Our Himachal HDP Nursery",
            hi: "हमारी हिमाचल HDP नर्सरी की झलक",
          })}
        </h2>

        {/* 2x2 Media Grid: 1st Video, 2nd Photo, 3rd Photo, 4th Video */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* 1st: Video 1 */}
          <NurseryVideoCard
            src="/videos/nursery/nursery-1.mp4"
            poster="/images/nursery/nursery-2.jpg"
            title={t({
              en: "High-Density Nursery Blocks & Sapling Growth",
              hi: "हाई-डेंसिटी नर्सरी ब्लॉक और पौधों की वृद्धि",
            })}
            desc={t({
              en: "Uniform grafted apple plants grown under monitored nutrition and irrigation.",
              hi: "नियंत्रित पोषण और सिंचाई में तैयार एकसमान ग्राफ्टेड सेब के पौधे।",
            })}
          />

          {/* 2nd: Photo 2 (moved from 4th) */}
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white shadow-sm">
            <div className="relative aspect-video w-full overflow-hidden bg-[#E8F4EA]">
              <Image
                src="/images/nursery/nursery-2.jpg"
                alt="Polybag grafted apple saplings in Himachal hills"
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="font-['Poppins'] text-base font-bold text-[#0F4D22]">
                {t({
                  en: "Outdoor Hardened Polybag Sapling Rows",
                  hi: "बाहरी मौसम के लिए तैयार पॉलीबैग पौधे",
                })}
              </h3>
              <p className="mt-1 text-xs text-[#4b5e51]">
                {t({
                  en: "Acclimatized in open Shimla mountain air for strong field survival.",
                  hi: "शिमला के खुले पहाड़ी मौसम में तैयार मजबूत और स्वस्थ पौधे।",
                })}
              </p>
            </div>
          </div>

          {/* 3rd: Photo 1 */}
          <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white shadow-sm">
            <div className="relative aspect-video w-full overflow-hidden bg-[#E8F4EA]">
              <Image
                src="/images/nursery/nursery-1.jpg"
                alt="Tagged Nutrifield rootstock bundles showing dense root system"
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="font-['Poppins'] text-base font-bold text-[#0F4D22]">
                {t({
                  en: "Batch-Tagged Fibrous Clonal Rootstocks",
                  hi: "बैच-टैग्ड रेशेदार क्लोनल रूटस्टॉक",
                })}
              </h3>
              <p className="mt-1 text-xs text-[#4b5e51]">
                {t({
                  en: "Verified root mass and Nutrifield batch tags for full orchard traceability.",
                  hi: "पूर्ण ट्रेसबिलिटी के लिए मजबूत जड़ प्रणाली और न्यूट्रीफील्ड बैच टैग।",
                })}
              </p>
            </div>
          </div>

          {/* 4th: Video 2 (moved from 2nd) */}
          <NurseryVideoCard
            src="/videos/nursery/nursery-2.mp4"
            poster="/images/nursery/nursery-1.jpg"
            title={t({
              en: "Rootstock Grading, Tagging & Dispatch Prep",
              hi: "रूटस्टॉक ग्रेडिंग, टैगिंग और डिस्पैच तैयारी",
            })}
            desc={t({
              en: "Every bundle is inspected for strong fibrous root mass and tagged for traceability.",
              hi: "हर बंडल की मजबूत जड़ों के लिए जांच कर Nutrifield टैग लगाया जाता है।",
            })}
          />
        </div>
      </section>

      {/* Four Nursery Pillars */}
      <section className="bg-[#F4F8F4] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
            {t({
              en: "Why Growers Trust Nutrifield Saplings",
              hi: "बागवान न्यूट्रीफील्ड के पौधों पर भरोसा क्यों करते हैं",
            })}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {NURSERY_PILLARS.map((p) => (
              <div
                key={p.title.en}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F4EA]">
                  <Image
                    src={p.image}
                    alt={p.title.en}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 48vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 p-5">
                  <h3 className="font-['Poppins'] text-lg font-bold text-[#0F4D22]">
                    {t(p.title)}
                  </h3>
                  <div
                    className="mt-1.5 h-0.5 w-10 rounded-full bg-[#6BBF3B]"
                    aria-hidden="true"
                  />
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e51]">
                    {t(p.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rootstock Table */}
      <section
        id="rootstocks"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-8 sm:py-16 lg:px-12 xl:px-14"
      >
        <div className="nf-card overflow-hidden border border-[#DCE7D5] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
            {t({
              en: "Rootstock & Orchard Spacing Guide",
              hi: "रूटस्टॉक एवं बगीचा दूरी गाइड",
            })}
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCE7D5] bg-[#EEF5EA] text-[#14532D]">
                <tr>
                  <th className="px-4 py-3.5 font-bold">{t({ en: "Crop", hi: "फसल" })}</th>
                  <th className="px-4 py-3.5 font-bold">{t({ en: "Rootstock", hi: "रूटस्टॉक" })}</th>
                  <th className="px-4 py-3.5 font-bold">{t({ en: "Typical Spacing", hi: "दूरी" })}</th>
                  <th className="px-4 py-3.5 font-bold">{t({ en: "Commercial Harvest", hi: "प्रारंभिक फलन" })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE7D5]">
                {ROOTSTOCKS.map((r) => (
                  <tr key={r.crop} className="transition-colors hover:bg-[#F7FBF5]">
                    <td className="px-4 py-3.5 font-semibold text-[#14532D]">{r.crop}</td>
                    <td className="px-4 py-3.5 text-[#3D4F42]">{r.rootstock}</td>
                    <td className="px-4 py-3.5 text-[#3D4F42]">{r.spacing}</td>
                    <td className="inline-flex items-center gap-1.5 px-4 py-3.5 font-medium text-[#1E7A43]">
                      <CheckCircle2 className="h-4 w-4" /> {r.fruiting}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

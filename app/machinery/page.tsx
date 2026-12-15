"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const CLIENT_EQUIPMENT = [
  {
    image: "/images/machinery/catalog/image_01.webp",
    name: { en: "High Power Grass Cutters", hi: "हाई पावर ग्रास कटर" },
    desc: {
      en: "Heavy-duty GX52 backpack cutter for orchard grass and undergrowth clearing.",
      hi: "बगीचों की घास और झाड़ियां साफ करने के लिए दमदार बैकपैक कटर।",
    },
  },
  {
    image: "/images/machinery/catalog/image_03.webp",
    name: { en: "Smart Power Sprayers", hi: "स्मार्ट पावर स्प्रेयर" },
    desc: {
      en: "Sturdy steel-frame high-pressure pump unit with smart controller for hillside orchards.",
      hi: "पहाड़ी बगीचों के लिए मजबूत फ्रेम और स्मार्ट कंट्रोलर वाला पावर स्प्रेयर।",
    },
  },
  {
    image: "/images/machinery/catalog/image_02.webp",
    name: { en: "High Power & Lightweight Power Tillers", hi: "हाई पावर एवं हल्के पावर टिलर" },
    desc: {
      en: "Compact mountain-orchard tiller for inter-row weeding and soil aeration.",
      hi: "पहाड़ी बगीचों की जुताई और निराई-गुड़ाई के लिए कॉम्पैक्ट पावर टिलर।",
    },
  },
  {
    image: "/images/machinery/catalog/image_05.webp",
    name: { en: "Pumps", hi: "पंप यूनिट्स" },
    desc: {
      en: "Brass-head HTP pump engineered for continuous orchard spraying.",
      hi: "लगातार छिड़काव के लिए टिकाऊ ब्रास-हेड HTP पंप यूनिट।",
    },
  },
  {
    image: "/images/machinery/catalog/image_06.webp",
    name: { en: "High Pressure Spray Hose Pipes", hi: "हाई प्रेशर स्प्रे होज़ पाइप" },
    desc: {
      en: "High-pressure braided spray pipes for deep orchard block reach.",
      hi: "दूर तक छिड़काव के लिए मजबूत हाई-प्रेशर स्प्रे पाइप रील।",
    },
  },
  {
    image: "/images/machinery/catalog/image_11.webp",
    name: { en: "Cutting Tools and Spray Guns", hi: "कटिंग टूल्स एवं स्प्रे गन" },
    desc: {
      en: "Carbide brush-cutter blades, loppers, pruning saws, and orchard spray guns.",
      hi: "कार्बाइड ब्रश-कटर ब्लेड, लॉपर, प्रूनिंग आरी और बगीचा स्प्रे गन रेंज।",
    },
  },
  {
    image: "/images/machinery/catalog/image_09.webp",
    name: { en: "Best International Quality Pumps", hi: "इंटरनेशनल क्वालिटी पंप" },
    desc: {
      en: "Heavy-duty piston pump units built for high-head mountain orchard spraying.",
      hi: "ऊंचाई वाले पहाड़ी बगीचों के लिए दमदार पिस्टन पंप यूनिट्स।",
    },
  },
  {
    image: "/images/machinery/catalog/image_07.webp",
    name: { en: "Power Tiller and Tools", hi: "पावर टिलर एवं टूल्स" },
    desc: {
      en: "Multi-blade rotary tiller & inter-cultivation attachments for orchard soil prep.",
      hi: "बगीचे की मिट्टी तैयारी के लिए मल्टी-ब्लेड रोटरी टिलर एवं अटैचमेंट्स।",
    },
  },
  {
    image: "/images/machinery/catalog/image_04.webp",
    name: { en: "Small Power Sprayers", hi: "स्मॉल पावर स्प्रेयर" },
    desc: {
      en: "Wheeled sprayer trolley with built-in tank and long-reach hose reel.",
      hi: "इन-बिल्ट टैंक और लंबी होज़ रील के साथ आसान ट्रॉली स्प्रेयर।",
    },
  },
  {
    image: "/images/machinery/catalog/image_10.webp",
    name: { en: "Compact Cage 4-Stroke Power Sprayer", hi: "कॉम्पैक्ट केज 4-स्ट्रोक पावर स्प्रेयर" },
    desc: {
      en: "Protective roll-cage 4-stroke engine sprayer for rugged field transport.",
      hi: "खेतों में सुरक्षित परिवहन के लिए रोल-केज 4-स्ट्रोक पावर स्प्रेयर।",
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
          <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl border-4 border-white shadow-lg">
            <Image
              src="/images/machinery/catalog/image_02.webp"
              alt="Orchard Machinery in Field Action"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Client Machinery & Equipment Gallery */}
      <section className="mt-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CLIENT_EQUIPMENT.map((item) => (
            <div
              key={item.image}
              className="nf-card group flex flex-col justify-between overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
            >
              <div>
                <div className="relative aspect-square w-full overflow-hidden bg-[#F7FAF5]">
                  <Image
                    src={item.image}
                    alt={t(item.name)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 pb-0">
                  <h3 className="font-heading text-lg font-bold text-[#14532D]">{t(item.name)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4b5e51]">{t(item.desc)}</p>
                </div>
              </div>
              <div className="p-5 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex w-fit rounded-full bg-[#EEF5EA] px-4 py-2 text-xs font-semibold text-[#14532D] transition hover:bg-[#14532D] hover:text-white"
                >
                  {t({ en: "Enquire / Get Quote", hi: "जानकारी / कोटेशन लें" })}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

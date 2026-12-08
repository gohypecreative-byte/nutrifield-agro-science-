"use client";

import React from "react";
import Image from "next/image";
import { Cpu, Crosshair, FlaskConical, Radio, Satellite } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_CARDS = [
  { id: "01", label: "Satellite GIS Mapping", l: 2.85, t: 22.8, w: 18.05, h: 33.4 },
  { id: "02", label: "IoT Field Sensors", l: 21.95, t: 22.8, w: 17.95, h: 33.4 },
  { id: "03", label: "Artificial Intelligence", l: 41.0, t: 22.8, w: 17.95, h: 33.4 },
  { id: "04", label: "Nutrition & PGRs", l: 60.05, t: 22.8, w: 17.95, h: 33.4 },
  { id: "05", label: "Robotics and Drones", l: 79.15, t: 22.8, w: 18.05, h: 33.4 },
  { id: "06", label: "Certified Planting Material", l: 2.85, t: 60.8, w: 46.25, h: 28.6 },
  { id: "07", label: "Controlled Environments", l: 50.8, t: 60.8, w: 46.4, h: 28.6 },
];

const MOBILE_PILLARS = [
  {
    num: "01",
    icon: Satellite,
    title: { en: "Satellite GIS Mapping", hi: "सैटेलाइट GIS मैपिंग" },
    desc: {
      en: "Multispectral NDVI maps and management zones help you know crop health, variable rate prescriptions, and field risks.",
      hi: "मल्टीस्पेक्ट्रल NDVI मैप और मैनेजमेंट ज़ोन फसल स्वास्थ्य, वेरिएबल रेट निर्देश और खेत के जोखिम दिखाते हैं।",
    },
  },
  {
    num: "02",
    icon: Radio,
    title: { en: "IoT Field Sensors", hi: "IoT फील्ड सेंसर" },
    desc: {
      en: "Tracks moisture, nutrients, pH, and key environmental conditions in real time, with alerts and greater resource efficiency.",
      hi: "नमी, पोषक तत्व, pH और मौसम की वास्तविक समय में निगरानी करता है।",
    },
  },
  {
    num: "03",
    icon: Cpu,
    title: { en: "Artificial Intelligence", hi: "आर्टिफिशियल इंटेलिजेंस" },
    desc: {
      en: "Yield forecasts, early pest and disease warning, and decision support to optimize inputs and operations.",
      hi: "उपज अनुमान, कीट-रोग की शुरुआती चेतावनी और सही निर्णय सहायता।",
    },
  },
  {
    num: "04",
    icon: FlaskConical,
    title: { en: "Nutrition & PGRs", hi: "पोषण एवं PGRs" },
    desc: {
      en: "Science-led, crop-stage based crop protection, nutrition, and plant growth regulators for healthier, more productive crops.",
      hi: "स्वस्थ और अधिक उपज वाली फसलों के लिए विज्ञान-आधारित पोषण और PGR समाधान।",
    },
  },
  {
    num: "05",
    icon: Crosshair,
    title: { en: "Robotics and Drones", hi: "रोबोटिक्स और ड्रोन" },
    desc: {
      en: "Spray, monitor, and capture field data faster and more accurately, improving coverage, safety, and operational efficiency at scale.",
      hi: "तेज और सटीक छिड़काव, निगरानी और खेत डेटा संग्रह।",
    },
  },
];

const MOBILE_FEATURED = [
  {
    image: "/images/blueprint/hdp-green-apples.png",
    tag: { en: "Featured Material", hi: "विशेष सामग्री" },
    title: { en: "Certified Planting Material", hi: "प्रमाणित रोपण सामग्री" },
    desc: {
      en: "High-genetic, certified, tissue-culture-based plant material for true-to-type planting, higher productivity, uniform plant establishment, and a reduced risk of disease.",
      hi: "उच्च गुणवत्ता वाली प्रमाणित, वायरस-मुक्त रोपण सामग्री जो एकसमान विकास और अधिक उपज देती है।",
    },
  },
  {
    image: "/images/blueprint/aerial-orchard-grids.png",
    tag: { en: "Monitored Farming", hi: "निगरानी खेती" },
    title: { en: "Controlled Environments", hi: "नियंत्रित वातावरण" },
    desc: {
      en: "AI-managed, climate-controlled systems to optimize crop growth, ensure higher quality, and reduce the risks from weather.",
      hi: "AI-संचालित जलवायु-नियंत्रित प्रणालियां जो बेहतर गुणवत्ता और मौसम सुरक्षा देती हैं।",
    },
  },
];

export function TechnologiesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="tech"
      aria-label="Five pillars of connected farming"
      className="w-full scroll-mt-20 bg-[#F4F8F4]"
    >
      {/* Desktop: Exact Banner with Interactive Card Height-Increase Hover */}
      <div className="relative hidden w-full overflow-hidden lg:block">
        <Image
          src="/images/blueprint/five-pillars-banner.png"
          alt="Five pillars of connected farming — Satellite GIS Mapping, IoT Field Sensors, Artificial Intelligence, Nutrition & PGRs, Robotics and Drones, Certified Planting Material, and Controlled Environments"
          width={2039}
          height={771}
          sizes="100vw"
          className="block h-auto w-full object-cover"
        />

        {PILLAR_CARDS.map((card) => (
          <React.Fragment key={card.id}>
            <div
              aria-hidden="true"
              style={{
                left: `${card.l}%`,
                top: `${card.t}%`,
                width: `${card.w}%`,
                height: `${card.h}%`,
              }}
              className="pointer-events-none absolute z-[5] rounded-2xl bg-[#EDF5EE]"
            />

            <div
              role="region"
              aria-label={card.label}
              style={{
                left: `${card.l}%`,
                top: `${card.t}%`,
                width: `${card.w}%`,
                height: `${card.h}%`,
              }}
              className="absolute z-10 origin-center cursor-pointer overflow-hidden rounded-2xl transition-all duration-300 ease-out hover:z-20 hover:-translate-y-1.5 hover:scale-x-[1.025] hover:scale-y-[1.07] hover:shadow-[0_20px_40px_-12px_rgba(15,77,34,0.32)] hover:ring-1 hover:ring-[#1E7B34]/40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/blueprint/five-pillars-banner.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute max-w-none select-none"
                style={{
                  width: `${(100 / card.w) * 100}%`,
                  height: `${(100 / card.h) * 100}%`,
                  left: `${-(card.l / card.w) * 100}%`,
                  top: `${-(card.t / card.h) * 100}%`,
                }}
              />
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Mobile & Tablet: Crisp Responsive Cards Matching the Exact Banner Style */}
      <div className="px-4 py-10 sm:px-8 sm:py-12 lg:hidden">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-8 w-1.5 shrink-0 rounded-full bg-[#F4B400]" aria-hidden="true" />
          <div>
            <h2 className="font-sans text-2xl font-extrabold leading-tight text-[#0F4D22] sm:text-3xl">
              {t({
                en: "Five pillars of connected farming",
                hi: "कनेक्टेड खेती के पांच स्तंभ",
              })}
            </h2>
            <p className="mt-1.5 text-sm text-[#4b5e51]">
              {t({
                en: "Each layer stands on its own. Together they form a closed loop that keeps improving.",
                hi: "हर स्तर अपने आप में सक्षम है। साथ मिलकर वे एक बेहतर होता सिस्टम बनाते हैं।",
              })}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {MOBILE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="relative overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="absolute right-0 top-0 rounded-bl-2xl bg-gradient-to-br from-[#2B8A3E] to-[#14532D] px-3 py-1.5 text-xs font-bold text-white">
                  {pillar.num}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4EA] text-[#1E7B34]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 font-sans text-lg font-bold text-[#0F4D22]">
                  {t(pillar.title)}
                </h3>
                <div className="mt-1.5 h-0.5 w-10 rounded-full bg-[#F4B400]" aria-hidden="true" />
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e51]">
                  {t(pillar.desc)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {MOBILE_FEATURED.map((item) => (
            <div
              key={item.title.en}
              className="overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8F4EA]">
                <Image
                  src={item.image}
                  alt={item.title.en}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="p-5">
                <span className="inline-block rounded-full bg-[#E8F4EA] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1E7B34]">
                  {t(item.tag)}
                </span>
                <h3 className="mt-2.5 font-sans text-lg font-bold text-[#0F4D22]">
                  {t(item.title)}
                </h3>
                <div className="mt-1.5 h-0.5 w-10 rounded-full bg-[#F4B400]" aria-hidden="true" />
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b5e51]">
                  {t(item.desc)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

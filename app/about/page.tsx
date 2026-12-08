"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Globe2,
  Map,
  MapPin,
  Smartphone,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

const WHY_CHOOSE_US = [
  {
    icon: Cpu,
    en: "Satellite, sensor, AI and nano-input expertise under one roof",
    hi: "सैटेलाइट, सेंसर, AI और नैनो-इनपुट विशेषज्ञता एक ही छत के नीचे",
  },
  {
    icon: Map,
    en: "Prescription maps that machines and drones can use directly",
    hi: "प्रिस्क्रिप्शन मैप जिन्हें मशीनें और ड्रोन सीधे उपयोग कर सकते हैं",
  },
  {
    icon: Users,
    en: "Shared models such as drone-as-a-service for FPOs",
    hi: "FPOs के लिए ड्रोन-एज़-ए-सर्विस जैसे साझा और किफायती मॉडल",
  },
  {
    icon: Smartphone,
    en: "Advisories delivered on mobile in regional languages",
    hi: "क्षेत्रीय भाषाओं में सीधे मोबाइल पर कृषि सलाह",
  },
];

const PURPOSE_CARDS = [
  {
    icon: Target,
    image: "/images/orchard/soil-sprout.jpg",
    title: { en: "Mission", hi: "मिशन" },
    desc: {
      en: "Make precision and nanoscale tools practical for farms of every size, from large estates to smallholders.",
      hi: "बड़े बागानों से लेकर छोटे किसानों तक, हर आकार के खेत के लिए सटीक और नैनो-स्केल तकनीक को व्यावहारिक बनाना।",
    },
  },
  {
    icon: Eye,
    image: "/images/orchard/red-apples-orchard.jpg",
    title: { en: "Vision", hi: "विज़न" },
    desc: {
      en: "A farming system that produces abundant food while protecting water, soil and ecosystems.",
      hi: "एक ऐसी कृषि प्रणाली जो पानी, मिट्टी और पारिस्थितिकी तंत्र की रक्षा करते हुए भरपूर उत्पादन दे।",
    },
  },
  {
    icon: Compass,
    image: "/images/orchard/indian-farmer-orchard.jpg",
    title: { en: "Values", hi: "मूल्य" },
    desc: {
      en: "Precision over volume, evidence from the field, and access for every farm.",
      hi: "मात्रा से अधिक सटीकता, खेत से प्राप्त प्रमाण, और हर किसान तक पहुंच।",
    },
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-[#FBFCF8]">
      {/* Desktop Hero Banner */}
      <section className="relative hidden w-full overflow-hidden bg-[#0F4D22] lg:block">
        <Image
          src="/images/blueprint/about-hero-banner.png"
          alt="About Nutrifield Agro Science — An agri-science company bringing satellite, sensor, AI and nanoscale technology to everyday farming."
          width={1671}
          height={941}
          priority
          sizes="100vw"
          className="block h-auto w-full object-cover"
        />
      </section>

      {/* Mobile & Tablet Responsive Hero Banner */}
      <section className="relative overflow-hidden bg-[#0F4D22] px-4 pt-24 pb-14 text-white sm:px-8 sm:pt-28 sm:pb-18 lg:hidden">
        <Image
          src="/images/orchard/smart-orchard-drone-iot.jpg"
          alt="Smart orchard precision agriculture"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B3B19]/95 via-[#0F4D22]/85 to-[#1E7B34]/70"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#EAF5CC] backdrop-blur-sm">
            {t({ en: "About Us", hi: "हमारे बारे में" })}
          </span>
          <p className="mt-5 max-w-3xl font-['Poppins'] text-2xl font-bold leading-[1.3] tracking-tight text-white sm:text-4xl">
            {t({
              en: "An agri-science company bringing satellite, sensor, AI and nanoscale technology to everyday farming.",
              hi: "एक एग्री-साइंस कंपनी जो सैटेलाइट, सेंसर, AI और नैनो-स्केल तकनीक को रोज़मर्रा की खेती तक लाती है।",
            })}
          </p>

          <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { val: "700 km", label: { en: "Satellite GIS", hi: "सैटेलाइट GIS" } },
              { val: "24/7", label: { en: "IoT Soil Probes", hi: "IoT सेंसर" } },
              { val: "AI", label: { en: "Crop Analytics", hi: "फसल विश्लेषण" } },
              { val: "1–100 nm", label: { en: "Nano-Inputs", hi: "नैनो-इनपुट" } },
            ].map((stat) => (
              <div
                key={stat.val}
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md"
              >
                <p className="text-lg font-extrabold text-[#F4B400] sm:text-xl">
                  {stat.val}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#E8F4EA]">
                  {t(stat.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.1 Who We Are + Rich Visual Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-[#E8F4EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7B34]">
              {t({ en: "Who We Are", hi: "हम कौन हैं" })}
            </span>
            <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({
                en: "Science-led farming for a more efficient future",
                hi: "अधिक कुशल भविष्य के लिए विज्ञान-आधारित खेती",
              })}
            </h2>
            <p className="text-base leading-relaxed text-[#3D4F42] sm:text-lg">
              {t({
                en: "Nutrifield Agro Science Private Limited works to move agriculture away from uniform, high-input practice toward care that matches each part of a field. We connect orbital data, ground sensors, predictive AI and nanoscale crop science into one practical system.",
                hi: "न्यूट्रीफील्ड एग्रो साइंस प्राइवेट लिमिटेड खेती को एकसमान और अधिक लागत वाले तरीकों से हटाकर खेत के हर हिस्से की ज़रूरत के अनुसार देखभाल की दिशा में काम कर रही है। हम ऑर्बिटल डेटा, ग्राउंड सेंसर, प्रेडिक्टिव AI और नैनो-स्केल फसल विज्ञान को एक व्यावहारिक प्रणाली में जोड़ते हैं।",
              })}
            </p>
            <p className="text-base leading-relaxed text-[#3D4F42] sm:text-lg">
              {t({
                en: "Our aim is simple: grow more food with lower water, chemical and environmental footprints, while restoring soil health.",
                hi: "हमारा उद्देश्य सरल है: मिट्टी के स्वास्थ्य को बहाल करते हुए कम पानी, कम रसायनों और कम पर्यावरणीय प्रभाव के साथ अधिक उपज प्राप्त करना।",
              })}
            </p>

            {/* Registration & Location Strip */}
            <div className="rounded-2xl border border-[#DCE7D5] bg-[#F4F8F4] p-4 text-xs text-[#3D4F42]">
              <p className="font-bold text-[#0F4D22]">
                CIN: {COMPANY.cin} • GSTIN: {COMPANY.gstin}
              </p>
              <p className="mt-1.5 flex items-start gap-1.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E7B34]" />
                <span>{t(COMPANY.registeredOffice)}</span>
              </p>
            </div>
          </div>

          {/* Right: Layered Orchard Photo + Official Card */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE7D5] shadow-xl">
              <Image
                src="/images/orchard/stage-grow-orchard.jpg"
                alt="High-density precision apple orchard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F4D22]/45 via-transparent to-transparent" />
            </div>

            {/* Floating Official Card Preview */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#DCE7D5] bg-white p-2.5 shadow-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-72">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/brand/nutrifield-card.jpg"
                  alt="Nutrifield Agro Science Private Limited Official Card"
                  fill
                  sizes="288px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.2 Mission, Vision and Values with Visual Photography */}
      <section className="bg-[#F4F8F4] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#E8F4EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7B34]">
              {t({ en: "Purpose & Direction", hi: "उद्देश्य और दिशा" })}
            </span>
            <h2 className="section-heading mt-3 font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({
                en: "Mission, Vision and Values",
                hi: "मिशन, विज़न और मूल्य",
              })}
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PURPOSE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title.en}
                  className="group overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F4EA]">
                    <Image
                      src={card.image}
                      alt={card.title.en}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4EA] text-[#1E7B34]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-bold text-[#0F4D22]">
                      {t(card.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4F42]">
                      {t(card.desc)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.3 Why Choose Us (Visual Split Layout) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid items-center gap-10 rounded-3xl border border-[#DCE7D5] bg-gradient-to-br from-[#F4F8F4] via-white to-[#E8F4EA]/70 p-6 sm:p-10 lg:grid-cols-12">
          {/* Left Photo Stack */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE7D5] shadow-md">
              <Image
                src="/images/orchard/ai-drone-weather.jpg"
                alt="Precision drone spraying and weather telemetry"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE7D5] shadow-md">
              <Image
                src="/images/orchard/stage-test-lab.jpg"
                alt="Soil and leaf testing laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Reasons */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#E8F4EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7B34]">
              {t({ en: "Why Choose Us", hi: "हमें क्यों चुनें" })}
            </span>
            <h2 className="section-heading mt-3 font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({
                en: "Built for practical impact on the ground",
                hi: "ज़मीनी स्तर पर व्यावहारिक प्रभाव के लिए निर्मित",
              })}
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.en}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#DCE7D5] bg-white p-4 shadow-2xs transition hover:border-[#1E7B34]/40 hover:shadow-sm"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4EA] text-[#1E7B34]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-start gap-2 pt-0.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E7B34]" />
                      <p className="text-sm font-semibold leading-snug text-[#0F4D22]">
                        {t(item)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pillars & Collaborations */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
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
              <div
                key={item.title.en}
                className="nf-card border border-[#DCE7D5] bg-white p-6 shadow-2xs"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4EA] text-[#1E7B34]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-[#0F4D22]">
                  {t(item.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5e51]">
                  {t(item.desc)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA with Orchard Backdrop */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#DCE7D5] bg-[#0F4D22] p-6 text-white shadow-lg sm:p-8">
          <Image
            src="/images/orchard/apples-sunlit.jpg"
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="object-cover opacity-25"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-[#F4B400] backdrop-blur-sm">
                <Sprout className="h-7 w-7" />
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-white">
                  {t({
                    en: "Want to partner or visit our team?",
                    hi: "साझेदारी करना चाहते हैं या मिलना चाहते हैं?",
                  })}
                </p>
                <p className="mt-0.5 text-xs text-[#E8F4EA]/90">
                  {t(COMPANY.regionalHub)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/careers"
                className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {t({ en: "Careers & Partnerships", hi: "करियर एवं साझेदारी" })}
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-[#F4B400] px-5 py-2.5 text-sm font-bold text-[#0F4D22] transition hover:bg-[#e5a800]"
              >
                {t({ en: "Contact Us", hi: "संपर्क करें" })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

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
  Radio,
  Satellite,
  Smartphone,
  Sparkles,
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
    <div className="flex w-full flex-col gap-8 bg-[#FBFCF8] pb-12 sm:gap-10 sm:pb-14 lg:gap-20 lg:pb-20">
      {/* Desktop & Laptop/Tablet Hero Banner */}
      <section className="relative hidden w-full overflow-hidden bg-[#0F4D22] md:block">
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

      {/* Mobile Responsive Hero Banner */}
      <section className="relative overflow-hidden bg-[#0F4D22] px-4 pt-24 pb-14 text-white sm:px-8 sm:pt-28 sm:pb-16 md:hidden">
        <Image
          src="/images/blueprint/about-hero-mobile-art.png"
          alt="About Nutrifield Agro Science precision farming"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3B19]/92 via-[#0F4D22]/75 to-[#0B3B19]/92"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#EAF5CC] backdrop-blur-sm">
            {t({ en: "About Us", hi: "हमारे बारे में" })}
            <Sprout className="h-3.5 w-3.5 text-[#B6F03B]" />
          </span>
          <p className="mt-5 max-w-3xl font-['Poppins'] text-2xl font-bold leading-[1.28] tracking-tight text-white sm:text-4xl">
            {t({
              en: "An agri-science company bringing satellite, sensor, AI and nanoscale technology to ",
              hi: "एक एग्री-साइंस कंपनी जो सैटेलाइट, सेंसर, AI और नैनो-स्केल तकनीक को ",
            })}
            <span className="italic text-[#B6F03B]">
              {t({ en: "everyday farming.", hi: "रोज़मर्रा की खेती तक लाती है।" })}
            </span>
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 12"
            className="mt-1.5 h-2.5 w-48 overflow-visible"
          >
            <path
              d="M2,7 Q110,2 216,6"
              fill="none"
              stroke="#B6F03B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-7 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Satellite, val: "700 km", label: { en: "Satellite GIS", hi: "सैटेलाइट GIS" } },
              { icon: Radio, val: "24/7", label: { en: "IoT Soil Probes", hi: "IoT सेंसर" } },
              { icon: Cpu, val: "AI", label: { en: "Crop Analytics", hi: "फसल विश्लेषण" } },
              { icon: Sparkles, val: "1–100 nm", label: { en: "Nano-Inputs", hi: "नैनो-इनपुट" } },
            ].map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.val}
                  className="flex items-center gap-2.5 rounded-2xl border border-[#B6F03B]/30 bg-[#0B3B19]/70 px-3.5 py-3 backdrop-blur-md"
                >
                  <StatIcon className="h-5 w-5 shrink-0 text-[#B6F03B]" />
                  <div className="min-w-0">
                    <p className="text-base font-extrabold leading-tight text-[#F4B400] sm:text-lg">
                      {stat.val}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-[#E8F4EA]">
                      {t(stat.label)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.1 Who We Are — Full-Width End-to-End Botanical Showcase */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F7FBF5] via-[#FFFFFF] to-[#ECF6E8] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-14">
        {/* Bottom Rolling Green Wave Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-12 w-full sm:h-16"
        >
          <path
            d="M0,55 C320,18 680,82 1080,38 C1260,18 1370,48 1440,34 L1440,90 L0,90 Z"
            className="fill-[#7CC242]/30"
          />
          <path
            d="M0,70 C360,42 720,88 1120,52 C1280,36 1380,60 1440,50 L1440,90 L0,90 Z"
            className="fill-[#3E9B2D]/40"
          />
        </svg>

        <div className="relative z-10 grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({ en: "Who We Are", hi: "हम कौन हैं" })}
            </h2>
            <div>
              <h3 className="font-['Poppins'] text-xl font-bold leading-snug text-[#1E7B34] sm:text-2xl lg:text-[26px]">
                {t({
                  en: "Science-led farming for a more efficient future",
                  hi: "अधिक कुशल भविष्य के लिए विज्ञान-आधारित खेती",
                })}
              </h3>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                className="mt-1.5 h-3.5 w-44 overflow-visible sm:w-52"
              >
                <path
                  d="M4,12 Q115,16 202,6"
                  fill="none"
                  stroke="#49A832"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M198,7 C205,1 214,0 218,5 C212,10 204,11 198,7 Z"
                  fill="#5BBF3A"
                />
              </svg>
            </div>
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

      {/* 3.2 Mission, Vision and Values — Full-Width End-to-End Real Cards */}
      <section className="relative w-full overflow-x-clip bg-gradient-to-b from-[#F5FAF3] via-[#F8FCF6] to-[#E9F4E5] px-4 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20 xl:px-14">
        {/* Top-Left Animated Botanical Leaves Branch */}
        <Image
          src="/images/blueprint/animated-apple-leaf-branch-grid.gif"
          alt=""
          width={420}
          height={300}
          unoptimized
          aria-hidden="true"
          className="pointer-events-none absolute left-0 -top-6 z-20 h-24 w-auto object-contain opacity-95 drop-shadow-[0_10px_18px_rgba(15,77,34,0.18)] sm:-top-8 sm:h-32 lg:-top-10 lg:h-36"
        />

        {/* Bottom Rolling Green Farmland Hills */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 w-full sm:h-24"
        >
          <path
            d="M0,70 C280,18 620,104 980,52 C1180,22 1330,68 1440,48 L1440,120 L0,120 Z"
            className="fill-[#7CC242]/35"
          />
          <path
            d="M0,88 C340,48 700,112 1080,68 C1260,46 1360,82 1440,68 L1440,120 L0,120 Z"
            className="fill-[#3E9B2D]/45"
          />
        </svg>

        <div className="relative z-10 w-full">
          {/* Centered Heading + Green Leaf Swoosh */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-['Poppins'] text-[28px] font-bold leading-[1.2] tracking-[-0.5px] text-[#0F4D22] md:text-[36px] lg:text-[48px]">
              {t({
                en: "Mission, Vision and Values",
                hi: "मिशन, विज़न और मूल्य",
              })}
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 260 22"
              className="mt-1.5 h-4 w-52 overflow-visible sm:w-64"
            >
              <path
                d="M12,14 Q140,18 242,8"
                fill="none"
                stroke="#49A832"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M236,9 C244,2 254,1 258,7 C251,12 243,13 236,9 Z"
                fill="#5BBF3A"
              />
            </svg>
          </div>

          {/* 3 Cards with Organic Green Wave Divider */}
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {PURPOSE_CARDS.map((card) => (
              <div
                key={card.title.en}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEAD5] bg-white shadow-[0_14px_34px_-14px_rgba(15,77,34,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-14px_rgba(15,77,34,0.24)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F4EA]">
                  <Image
                    src={card.image}
                    alt={card.title.en}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Organic Soft-Green Wave Divider into Card Body */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 44"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 -bottom-px h-7 w-full"
                  >
                    <path
                      d="M0,18 C110,42 250,-4 400,20 L400,44 L0,44 Z"
                      fill="#DDF2CC"
                    />
                    <path
                      d="M0,26 C115,46 255,4 400,26 L400,44 L0,44 Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </div>

                <div className="flex-1 bg-white px-6 pb-7 pt-2">
                  <h3 className="font-['Poppins'] text-2xl font-bold text-[#0F4D22]">
                    {t(card.title)}
                  </h3>
                  <div
                    className="mt-2 h-1 w-10 rounded-full bg-[#6BBF3B]"
                    aria-hidden="true"
                  />
                  <p className="mt-3.5 text-sm leading-relaxed text-[#3D4F42] sm:text-[15px]">
                    {t(card.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.3 Why Choose Us — Full-Width End-to-End Visual Split */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F7FBF5] via-white to-[#EAF4E6] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Photo Stack with Caption Pills */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#DCE7D5] shadow-[0_14px_34px_-12px_rgba(15,77,34,0.2)]">
              <Image
                src="/images/orchard/ai-drone-weather.jpg"
                alt="Precision drone spraying and weather telemetry"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#DCE7D5] shadow-[0_14px_34px_-12px_rgba(15,77,34,0.2)]">
              <Image
                src="/images/orchard/stage-test-lab.jpg"
                alt="Soil and leaf testing laboratory"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Reasons */}
          <div className="lg:col-span-7">
            <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({ en: "Why Choose Us", hi: "हमें क्यों चुनें" })}
            </h2>
            <div className="mt-2">
              <h3 className="font-['Poppins'] text-xl font-bold leading-snug text-[#1E7B34] sm:text-2xl lg:text-[26px]">
                {t({
                  en: "Built for practical impact on the ground",
                  hi: "ज़मीनी स्तर पर व्यावहारिक प्रभाव के लिए निर्मित",
                })}
              </h3>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                className="mt-1.5 h-3.5 w-44 overflow-visible sm:w-52"
              >
                <path
                  d="M4,12 Q115,16 202,6"
                  fill="none"
                  stroke="#49A832"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M198,7 C205,1 214,0 218,5 C212,10 204,11 198,7 Z"
                  fill="#5BBF3A"
                />
              </svg>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.en}
                    className="group flex items-start gap-4 rounded-2xl border border-[#DCE7D5] bg-white p-5 shadow-[0_8px_22px_-10px_rgba(15,77,34,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1E7B34]/40 hover:shadow-[0_16px_30px_-10px_rgba(15,77,34,0.2)]"
                  >
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F4EA] text-[#1E7B34] transition-colors group-hover:bg-[#1E7B34] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="pt-0.5">
                      <p className="text-sm font-bold leading-snug text-[#0F4D22] sm:text-[15px]">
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
              <div
                key={item.title.en}
                className="group relative overflow-hidden rounded-3xl border border-[#DCE7D5] bg-white p-7 shadow-[0_12px_30px_-12px_rgba(15,77,34,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E7B34]/40 hover:shadow-[0_20px_40px_-12px_rgba(15,77,34,0.22)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1E7B34] via-[#6BBF3B] to-[#F4B400]"
                />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F4EA] text-[#1E7B34] transition-colors group-hover:bg-[#1E7B34] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-['Poppins'] text-xl font-bold text-[#0F4D22]">
                  {t(item.title)}
                </h3>
                <div
                  className="mt-2 h-0.5 w-10 rounded-full bg-[#F4B400]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm leading-relaxed text-[#3D4F42]">
                  {t(item.desc)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA with Orchard Backdrop (No Left Icon) */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#1E7B34]/30 bg-[#0F4D22] p-7 text-white shadow-[0_20px_44px_-14px_rgba(15,77,34,0.4)] sm:p-10">
          <Image
            src="/images/orchard/apples-sunlit.jpg"
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B3B19]/95 via-[#0F4D22]/80 to-[#1E7B34]/65"
          />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-['Poppins'] text-2xl font-bold leading-snug text-white sm:text-3xl">
                {t({
                  en: "Want to partner or visit our team?",
                  hi: "साझेदारी करना चाहते हैं या मिलना चाहते हैं?",
                })}
              </p>
              <p className="mt-1.5 text-sm text-[#E8F4EA]/90">
                {t(COMPANY.regionalHub)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                href="/careers"
                className="tap-target inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {t({ en: "Careers & Partnerships", hi: "करियर एवं साझेदारी" })}
              </Link>
              <Link
                href="/contact"
                className="tap-target inline-flex items-center justify-center rounded-full bg-[#F4B400] px-7 py-3 text-sm font-bold text-[#0F4D22] shadow-[0_8px_20px_-6px_rgba(244,180,0,0.55)] transition hover:-translate-y-0.5 hover:bg-[#e5a800]"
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

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, Cpu, Layers, Radio, RefreshCw, Sprout } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SmartFarmingPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold text-[#1E7A43]">
            <Cpu className="h-4 w-4" />
            {t({ en: "Smart Farming & IoT", hi: "स्मार्ट फार्मिंग एवं IoT" })}
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
            {t({
              en: "Plot-by-Plot Visibility from Soil to Harvest",
              hi: "मिट्टी से फसल तक हर प्लॉट की सटीक निगरानी",
            })}
          </h1>
          <p className="text-base leading-relaxed text-[#4b5e51]">
            {t({
              en: "Combine solar-powered orchard sensors, drip fertigation tracking, crop rotation history, and carbon intelligence to protect long-term topsoil health.",
              hi: "सोलर सेंसर, ड्रिप फर्टिगेशन, फसल चक्र इतिहास और कार्बन इंटेलिजेंस के साथ अपनी मिट्टी और बगीचे को टिकाऊ बनाएं।",
            })}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/digital-platform"
              className="tap-target inline-flex items-center rounded-full bg-[#F2B705] px-6 py-3 text-sm font-bold text-[#14532D]"
            >
              {t({ en: "View Digital Platform", hi: "डिजिटल प्लेटफॉर्म देखें" })}
            </Link>
            <Link
              href="/weather"
              className="tap-target inline-flex items-center rounded-full border border-[#14532D] px-6 py-3 text-sm font-semibold text-[#14532D]"
            >
              {t({ en: "Weather Telemetry", hi: "मौसम जानकारी" })}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
            <Image
              src="/images/orchard/smart-orchard-drone-iot.jpg"
              alt="Smart Orchard Drone and Solar IoT Sensor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core IoT & Regenerative Capabilities */}
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Radio,
            title: { en: "Solar Field Sensors", hi: "सोलर फील्ड सेंसर" },
            desc: {
              en: "Track root-zone moisture, EC, soil temperature, and orchard micro-climate.",
              hi: "जड़ क्षेत्र की नमी, EC, तापमान और बगीचे के सूक्ष्म-मौसम की निगरानी।",
            },
          },
          {
            icon: RefreshCw,
            title: { en: "Crop History & Rotation", hi: "फसल इतिहास और चक्र" },
            desc: {
              en: "Multi-season plot records help break pest cycles naturally and optimize nutrition.",
              hi: "पिछले मौसमों के रिकॉर्ड से कीट चक्र तोड़ने और पोषण सुधारने में मदद।",
            },
          },
          {
            icon: Sprout,
            title: { en: "Carbon Intelligence", hi: "कार्बन इंटेलिजेंस" },
            desc: {
              en: "Verify biomass growth and soil organic carbon recovery over regenerative seasons.",
              hi: "बायोमास वृद्धि और मिट्टी के जैविक कार्बन सुधार की ट्रैकिंग।",
            },
          },
          {
            icon: Layers,
            title: { en: "Renovation & Replanting", hi: "नवीनीकरण एवं पुनः रोपण" },
            desc: {
              en: "Dated records of perennial block replanting for HDP orchard planning.",
              hi: "HDP बगीचे के नवीनीकरण और पुनः रोपण का व्यवस्थित रिकॉर्ड।",
            },
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title.en} className="nf-card p-6">
              <Icon className="h-7 w-7 text-[#1E7A43]" />
              <h2 className="mt-3 font-heading text-xl font-bold text-[#14532D]">{t(item.title)}</h2>
              <p className="mt-2 text-sm text-[#4b5e51]">{t(item.desc)}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 nf-card flex items-center gap-3 bg-[#EEF5EA] p-5 text-sm text-[#14532D]">
        <Activity className="h-5 w-5 shrink-0 text-[#1E7A43]" />
        <p>
          {t({
            en: "Pilot IoT kits and orchard sensor integrations are deployed in partnership with Nutrifield agronomy teams.",
            hi: "पायलट IoT किट और बगीचा सेंसर न्यूट्रीफील्ड कृषि टीम के सहयोग से लगाए जाते हैं।",
          })}
        </p>
      </div>
    </div>
  );
}

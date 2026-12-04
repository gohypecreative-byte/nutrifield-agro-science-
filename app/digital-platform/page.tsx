"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Smartphone, Sprout, UserCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DigitalPlatformPage() {
  const { t } = useLanguage();
  const [consents, setConsents] = useState({
    location: false,
    camera: false,
    whatsapp: false,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold text-[#1E7A43]">
          <Smartphone className="h-4 w-4" />
          {t({ en: "Digital Agriculture Platform", hi: "डिजिटल कृषि प्लेटफॉर्म" })}
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({
            en: "Farmer Services, Crop Records & Privacy-First Controls",
            hi: "किसान सेवाएं, फसल रिकॉर्ड और गोपनीयता नियंत्रण",
          })}
        </h1>
      </div>

      {/* Farmer Dashboard Preview */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="nf-card p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#DCE7D5] pb-4">
            <div>
              <p className="text-xs font-semibold text-[#1E7A43]">
                {t({ en: "Farmer Workspace Preview", hi: "किसान डैशबोर्ड झलक" })}
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#14532D]">
                {t({ en: "Orchard & Soil Record Summary", hi: "बगीचा और मिट्टी रिकॉर्ड सारांश" })}
              </h2>
            </div>
            <span className="rounded-full bg-[#EEF5EA] px-3 py-1 text-xs font-semibold text-[#14532D]">
              +91 98XXXXXX12
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#EEF5EA] p-4">
              <p className="text-xs text-[#4b5e51]">{t({ en: "Soil Organic Carbon", hi: "जैविक कार्बन" })}</p>
              <p className="mt-1 font-heading text-2xl font-bold text-[#14532D]">0.68%</p>
            </div>
            <div className="rounded-xl bg-[#EEF5EA] p-4">
              <p className="text-xs text-[#4b5e51]">{t({ en: "Crop Stage", hi: "फसल अवस्था" })}</p>
              <p className="mt-1 font-heading text-2xl font-bold text-[#14532D]">Fruit Set</p>
            </div>
            <div className="rounded-xl bg-[#EEF5EA] p-4">
              <p className="text-xs text-[#4b5e51]">{t({ en: "Next Soil Check", hi: "अगली मिट्टी जांच" })}</p>
              <p className="mt-1 font-heading text-2xl font-bold text-[#14532D]">Nov 2026</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/soil-lab" className="rounded-full bg-[#F2B705] px-5 py-2.5 text-xs font-bold text-[#14532D]">
              {t({ en: "Book Lab Test", hi: "लैब जांच बुक करें" })}
            </Link>
            <Link href="/weather" className="rounded-full border border-[#14532D] px-5 py-2.5 text-xs font-semibold text-[#14532D]">
              {t({ en: "Open Farm Weather", hi: "खेत मौसम खोलें" })}
            </Link>
          </div>
        </div>

        {/* Granular DPDP Consent Center */}
        <div className="nf-card p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-[#14532D]">
            <Lock className="h-5 w-5 text-[#1E7A43]" />
            <h2 className="font-heading text-xl font-bold">
              {t({ en: "You Control Your Data (DPDP)", hi: "आपका डेटा, आपका नियंत्रण" })}
            </h2>
          </div>
          <p className="mt-2 text-xs text-[#4b5e51]">
            {t({
              en: "Nothing is pre-ticked. Enable only what you want and withdraw anytime.",
              hi: "कोई भी विकल्प पहले से चुना नहीं है। केवल वही चालू करें जो आप चाहते हैं।",
            })}
          </p>

          <div className="mt-4 space-y-3">
            {[
              { key: "location" as const, label: { en: "Village-level weather location", hi: "गांव स्तर मौसम स्थान" } },
              { key: "camera" as const, label: { en: "Crop photo check (EXIF GPS stripped)", hi: "फसल फोटो जांच (GPS हटाकर)" } },
              { key: "whatsapp" as const, label: { en: "Soil report reminders on WhatsApp", hi: "व्हाट्सएप पर जांच रिमाइंडर" } },
            ].map((item) => (
              <label
                key={item.key}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-[#DCE7D5] p-3 text-sm"
              >
                <span>{t(item.label)}</span>
                <input
                  type="checkbox"
                  checked={consents[item.key]}
                  onChange={(e) =>
                    setConsents((prev) => ({ ...prev, [item.key]: e.target.checked }))
                  }
                  className="h-5 w-5 accent-[#14532D]"
                />
              </label>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-[#1E7A43]">
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {t({
                en: "Mobile app integration & farmer login rolling out in Phase 2.",
                hi: "मोबाइल ऐप और किसान लॉगिन अगले चरण में उपलब्ध होगा।",
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="nf-card flex items-center gap-3 p-5">
          <Sprout className="h-6 w-6 text-[#1E7A43]" />
          <p className="text-sm text-[#14532D]">
            {t({ en: "Track crop history, HDP nursery batches, and soil carbon trends.", hi: "फसल इतिहास, नर्सरी बैच और मिट्टी कार्बन ट्रेंड ट्रैक करें।" })}
          </p>
        </div>
        <div className="nf-card flex items-center gap-3 p-5">
          <UserCheck className="h-6 w-6 text-[#1E7A43]" />
          <p className="text-sm text-[#14532D]">
            {t({ en: "Direct escalation from digital alerts to Nutrifield agronomists.", hi: "डिजिटल अलर्ट से सीधे न्यूट्रीफील्ड कृषि विशेषज्ञों से जुड़ें।" })}
          </p>
        </div>
      </div>
    </div>
  );
}

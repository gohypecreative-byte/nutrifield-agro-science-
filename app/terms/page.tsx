"use client";

import React from "react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-bold text-[#14532D]">
        {t({ en: "Terms of Use", hi: "उपयोग की शर्तें" })}
      </h1>
      <div className="mt-6 space-y-4 nf-card p-6 text-sm leading-relaxed text-[#132217]">
        <p>
          {t({
            en: `This website is operated by ${COMPANY.name} (${COMPANY.domain}). All crop nutrition schedules, AI responses, and weather insights are indicative only and do not guarantee specific crop yields.`,
            hi: `यह वेबसाइट ${COMPANY.name} द्वारा संचालित है। सभी फसल पोषण, AI सुझाव और मौसम जानकारी केवल संकेतात्मक हैं।`,
          })}
        </p>
        <p>
          {t({
            en: "Always follow printed product label instructions and consult a qualified agronomist for site-specific orchard decisions.",
            hi: "हमेशा उत्पाद लेबल पर दिए निर्देशों का पालन करें और स्थानीय परिस्थिति के लिए कृषि विशेषज्ञ से परामर्श लें।",
          })}
        </p>
      </div>
    </div>
  );
}

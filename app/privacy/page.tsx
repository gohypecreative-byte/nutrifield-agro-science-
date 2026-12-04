"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5EA] px-3.5 py-1 text-xs font-bold text-[#1E7A43]">
        <ShieldCheck className="h-4 w-4" />
        DPDP Act 2023 Aligned
      </span>
      <h1 className="mt-3 font-heading text-4xl font-bold text-[#14532D]">
        {t({ en: "Privacy Policy", hi: "गोपनीयता नीति" })}
      </h1>

      <div className="mt-6 space-y-5 nf-card p-6 text-sm leading-relaxed text-[#132217]">
        <p>
          {t({
            en: `${COMPANY.name} respects farmers' personal data. We collect only the minimum details (such as your name, mobile number, and village/crop choice) needed to respond to your soil test or product enquiry.`,
            hi: `${COMPANY.name} किसानों के व्यक्तिगत डेटा का सम्मान करता है। हम केवल वही न्यूनतम जानकारी लेते हैं जो आपकी मृदा जांच या उत्पाद पूछताछ का उत्तर देने के लिए आवश्यक है।`,
          })}
        </p>
        <p>
          {t({
            en: "We never ask for Aadhaar, bank account, or card numbers on this website. Optional cookies and notifications are never pre-ticked and can be withdrawn anytime.",
            hi: "हम इस वेबसाइट पर कभी भी आधार, बैंक खाता या कार्ड विवरण नहीं मांगते। कोई भी वैकल्पिक सहमति पहले से चुनी नहीं होती।",
          })}
        </p>
        <div className="rounded-xl bg-[#EEF5EA] p-4">
          <h2 className="font-heading text-lg font-bold text-[#14532D]">
            {t({ en: "Grievance Officer", hi: "शिकायत अधिकारी" })}
          </h2>
          <p className="mt-1 text-xs text-[#4b5e51]">
            {COMPANY.grievanceOfficer.name} • {COMPANY.grievanceOfficer.email} •{" "}
            {COMPANY.grievanceOfficer.phone}
          </p>
        </div>
      </div>
    </div>
  );
}

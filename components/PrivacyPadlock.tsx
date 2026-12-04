"use client";

import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function PrivacyPadlock() {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-2 rounded-xl bg-[#EEF5EA] px-3.5 py-2.5 text-xs text-[#14532D]">
      <Lock className="h-4 w-4 shrink-0 text-[#1E7A43]" />
      <span>
        {t({
          en: "Your details are private. ",
          hi: "आपकी जानकारी गोपनीय रखी जाती है। ",
        })}
        <Link href="/privacy" className="font-semibold underline hover:text-[#1E7A43]">
          {t({ en: "Privacy Policy", hi: "गोपनीयता नीति" })}
        </Link>
      </span>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ScanSearch, FlaskConical, Sprout, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ITEMS = [
  { href: "/", icon: Home, label: { en: "Home", hi: "होम" } },
  { href: "/ai-agriculture", icon: ScanSearch, label: { en: "Ask AI", hi: "AI" } },
  { href: "/soil-lab", icon: FlaskConical, label: { en: "Soil Lab", hi: "जांच" } },
  { href: "/hdp-nursery", icon: Sprout, label: { en: "Nursery", hi: "नर्सरी" } },
  { href: "/contact", icon: Phone, label: { en: "Contact", hi: "संपर्क" } },
];

export function MobileBottomBar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE7D5] bg-[#FBFCF8]/95 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                active ? "text-[#14532D] font-bold bg-[#EEF5EA]/70" : "text-[#4b5e51]"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-[#1E7A43]" : ""}`} />
              <span className="truncate">{t(item.label)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

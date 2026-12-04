"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { NutrifieldLogo } from "./NutrifieldLogo";
import { COMPANY, NAV_ALL_PAGES } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0E2A1D] pb-20 text-[#EEF5EA] md:pb-10">
      <div className="w-full px-5 py-12 sm:px-10 lg:px-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Registered Details */}
          <div className="space-y-4">
            <NutrifieldLogo light />
            <p className="text-sm leading-relaxed text-[#dce7d5]/85">
              {t({
                en: "Science-backed crop nutrition, periodic Lab-to-Soil testing, certified virus-free HDP saplings, and digital farm advisory.",
                hi: "वैज्ञानिक फसल पोषण, नियमित मृदा जांच, वायरस-मुक्त HDP पौधे और डिजिटल कृषि सलाह।",
              })}
            </p>
            <div className="space-y-1 text-xs text-[#A3D65C]/90">
              <p>CIN: {COMPANY.cin}</p>
              <p>GSTIN: {COMPANY.gstin}</p>
            </div>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A3D65C]">
              {t({ en: "Solutions & Lab", hi: "समाधान एवं लैब" })}
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ALL_PAGES.filter((p) => p.group === "solutions").map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="hover:text-[#F2B705] transition-colors">
                    {t(p.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital & Company Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#A3D65C]">
              {t({ en: "Platform & Company", hi: "प्लेटफॉर्म एवं कंपनी" })}
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_ALL_PAGES.filter((p) => p.group !== "solutions").slice(0, 8).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="hover:text-[#F2B705] transition-colors">
                    {t(p.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#A3D65C]">
              {t({ en: "Contact & Office", hi: "संपर्क एवं कार्यालय" })}
            </h3>
            <p className="flex items-start gap-2 text-[#dce7d5]/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3D65C]" />
              <span>{t(COMPANY.registeredOffice)}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#A3D65C]" />
              <a href="tel:+917274000202" className="hover:text-[#F2B705]">
                {COMPANY.phonePrimary}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#A3D65C]" />
              <a href={`mailto:${COMPANY.emailPrimary}`} className="hover:text-[#F2B705]">
                {COMPANY.emailPrimary}
              </a>
            </p>
            <p className="text-xs text-[#dce7d5]/75">{t(COMPANY.hours)}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-[#dce7d5]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {COMPANY.name}.{" "}
            {t({ en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" })}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="inline-flex items-center gap-1 hover:text-[#F2B705]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A3D65C]" />
              {t({ en: "Privacy & DPDP Policy", hi: "गोपनीयता नीति" })}
            </Link>
            <Link href="/terms" className="hover:text-[#F2B705]">
              {t({ en: "Terms of Use", hi: "नियम एवं शर्तें" })}
            </Link>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F2B705]"
            >
              Weather data by Open-Meteo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

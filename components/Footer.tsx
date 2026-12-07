"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  FlaskConical,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, NAV_ALL_PAGES } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#0B2616] pb-20 text-[#EEF5EA] md:pb-8">
      {/* Background Sunlit Sprout & Field Image */}
      <Image
        src="/images/orchard/soil-sprout.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-bottom opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A2515] via-[#0D2E1A]/88 to-[#081D11]/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A2515]/80 via-[#0C2B18]/45 to-transparent"
      />

      {/* Top-Left Subtle Botanical Leaves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 110"
        className="pointer-events-none absolute left-0 top-0 z-0 h-20 w-24 opacity-85 sm:h-24 sm:w-28"
      >
        <defs>
          <linearGradient id="nfFooterLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8CC63E" />
            <stop offset="100%" stopColor="#3B7A1E" />
          </linearGradient>
        </defs>
        <path d="M0,0 C28,6 52,24 56,56 C28,54 8,32 0,0 Z" fill="url(#nfFooterLeaf)" />
        <path d="M24,0 C58,-2 88,10 104,34 C72,38 42,24 24,0 Z" fill="url(#nfFooterLeaf)" opacity="0.85" />
      </svg>

      {/* Subtle Bottom Green Wave Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-14 z-0 h-12 w-full opacity-70 sm:bottom-12 sm:h-16"
      >
        <path
          d="M0,55 C260,18 520,72 860,42 C1120,20 1300,52 1440,36 L1440,90 L0,90 Z"
          className="fill-[#5DA826]/30"
        />
      </svg>

      <div className="relative z-10 w-full px-5 pt-12 pb-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Registered Details */}
          <div className="space-y-4 lg:col-span-3">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/blueprint/smart-farmers-badge.png"
                alt="Nutrifield Smart Farmers"
                width={84}
                height={84}
                className="h-20 w-20 shrink-0 rounded-full object-cover shadow-md ring-2 ring-[#A3D65C]/40"
              />
              <div>
                <p className="font-heading text-lg font-bold text-white">Nutrifield</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A3D65C]">
                  Agro Science
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#dce7d5]/85">
              {t({
                en: "Science-backed crop nutrition, periodic Lab-to-Soil testing, certified virus-free HDP saplings, and digital farm advisory.",
                hi: "वैज्ञानिक फसल पोषण, नियमित मृदा जांच, वायरस-मुक्त HDP पौधे और डिजिटल कृषि सलाह।",
              })}
            </p>
            <div className="space-y-1 pt-1 text-xs font-medium text-[#A3D65C]">
              <p>CIN: {COMPANY.cin}</p>
              <p>GSTIN: {COMPANY.gstin}</p>
            </div>
          </div>

          {/* Column 2: Solutions & Lab */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A3D65C]">
              <FlaskConical className="h-4 w-4 shrink-0" />
              {t({ en: "Solutions & Lab", hi: "समाधान एवं लैब" })}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EEF5EA]/90">
              {NAV_ALL_PAGES.filter((p) => p.group === "solutions").map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="transition-colors hover:text-[#F2B705]">
                    {t(p.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Platform & Company */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A3D65C]">
              <Layers className="h-4 w-4 shrink-0" />
              {t({ en: "Platform & Company", hi: "प्लेटफॉर्म एवं कंपनी" })}
            </h3>
            <ul className="space-y-2 text-sm text-[#EEF5EA]/90">
              {NAV_ALL_PAGES.filter((p) => p.group !== "solutions")
                .slice(0, 8)
                .map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="transition-colors hover:text-[#F2B705]">
                      {t(p.label)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office + Stay Updated */}
          <div className="space-y-3.5 text-sm lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-6">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A3D65C]">
              <MapPin className="h-4 w-4 shrink-0" />
              {t({ en: "Contact & Office", hi: "संपर्क एवं कार्यालय" })}
            </h3>
            <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#dce7d5]/90 sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3D65C]" />
              <span>{t(COMPANY.registeredOffice)}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#A3D65C]" />
              <a href="tel:+917274000202" className="transition-colors hover:text-[#F2B705]">
                {COMPANY.phonePrimary}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#A3D65C]" />
              <a
                href={`mailto:${COMPANY.emailPrimary}`}
                className="transition-colors hover:text-[#F2B705]"
              >
                {COMPANY.emailPrimary}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-xs text-[#dce7d5]/85">
              <Clock className="h-4 w-4 shrink-0 text-[#A3D65C]" />
              <span>{t(COMPANY.hours)}</span>
            </p>

            {/* Stay Updated Box */}
            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/20 bg-[#123820]/70 p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Leaf className="h-3.5 w-3.5 text-[#A3D65C]" />
                  {t({ en: "Stay Updated", hi: "अपडेट रहें" })}
                </div>
                <p className="mt-0.5 text-[11px] text-[#dce7d5]/80">
                  {subscribed
                    ? t({ en: "Thanks for subscribing!", hi: "सदस्यता के लिए धन्यवाद!" })
                    : t({
                        en: "Get the latest crop insights and updates.",
                        hi: "नवीनतम फसल सलाह और अपडेट पाएं।",
                      })}
                </p>
              </div>

              <div className="flex shrink-0 items-center rounded-full bg-white p-1 pl-3 shadow-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={t({ en: "Enter your email", hi: "ईमेल दर्ज करें" })}
                  aria-label="Email address for updates"
                  className="w-32 bg-transparent text-xs text-[#132217] placeholder:text-[#6b7b6e] focus:outline-none sm:w-36"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#8CD134] to-[#569A1A] text-white shadow-xs transition hover:brightness-110"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Policy Bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-5 text-xs text-[#dce7d5]/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {COMPANY.name}.{" "}
            {t({ en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" })}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F2B705]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A3D65C]" />
              {t({ en: "Privacy & DPDP Policy", hi: "गोपनीयता नीति" })}
            </Link>
            <span className="text-white/25" aria-hidden="true">|</span>
            <Link href="/terms" className="transition-colors hover:text-[#F2B705]">
              {t({ en: "Terms of Use", hi: "नियम एवं शर्तें" })}
            </Link>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F2B705]"
            >
              Weather data by Open-Meteo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, User } from "lucide-react";
import { NutrifieldLogo } from "./NutrifieldLogo";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ALL_PAGES, NAV_PRIMARY } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasHeroOverlay = pathname === "/" || pathname === "/about";
  const transparent = hasHeroOverlay && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  const morePages = NAV_ALL_PAGES.filter(
    (item) => item.href !== "/weather" && !NAV_PRIMARY.some((p) => p.href === item.href)
  );

  const mobilePages = NAV_ALL_PAGES.filter((item) => item.href !== "/weather");

  return (
    <header
      className={`${
        hasHeroOverlay ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 px-2.5 pt-2.5 sm:px-4 lg:px-5`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1680px] items-center justify-between gap-1.5 rounded-full px-3 py-2 transition-all duration-300 sm:gap-2 sm:px-4 lg:px-3.5 xl:px-5 2xl:px-7 ${
          transparent
            ? "border border-transparent bg-transparent shadow-none"
            : "border border-transparent bg-transparent shadow-none lg:border-[#DCE7D5] lg:bg-[#FBFCF8]/95 lg:shadow-md lg:backdrop-blur-md"
        }`}
      >
        <Link
          href="/"
          className="shrink-0 origin-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] lg:scale-90 xl:scale-100"
          aria-label="Nutrifield Agro Science Home"
        >
          <NutrifieldLogo light={transparent} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0 lg:flex xl:gap-0.5 2xl:gap-2" aria-label="Main Navigation">
          {NAV_PRIMARY.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/smart-farming" && pathname === "/weather");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-1.5 py-1.5 text-[11.5px] font-medium transition-colors xl:px-2.5 xl:py-1.5 xl:text-[13px] 2xl:px-3.5 2xl:py-2 2xl:text-[15px] ${
                  transparent
                    ? active
                      ? "bg-white/20 text-white font-semibold"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                    : active
                      ? "bg-[#EEF5EA] text-[#14532D] font-semibold"
                      : "text-[#132217] hover:bg-[#EEF5EA]/70 hover:text-[#14532D]"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 180)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-0.5 whitespace-nowrap rounded-full px-1.5 py-1.5 text-[11.5px] font-medium transition-colors xl:gap-1 xl:px-2.5 xl:py-1.5 xl:text-[13px] 2xl:px-3.5 2xl:py-2 2xl:text-[15px] ${
                transparent
                  ? "text-white/90 hover:bg-white/15 hover:text-white"
                  : "text-[#132217] hover:bg-[#EEF5EA]/70 hover:text-[#14532D]"
              }`}
            >
              {t({ en: "Explore", hi: "अधिक सेवाएं" })}
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full w-72 pt-2">
                <div className="rounded-2xl border border-[#DCE7D5] bg-white p-2 shadow-xl">
                  {morePages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={() => setMoreOpen(false)}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                        pathname === page.href
                          ? "bg-[#EEF5EA] font-semibold text-[#14532D]"
                          : "text-[#132217] hover:bg-[#EEF5EA]/60"
                      }`}
                    >
                      {t(page.label)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language between English and Hindi"
            className={`inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full border px-2 py-1 text-[11px] font-semibold transition xl:min-h-[38px] xl:gap-1.5 xl:px-3 xl:py-1.5 xl:text-xs 2xl:min-h-[40px] 2xl:px-3.5 2xl:text-sm ${
              transparent
                ? "border-white/35 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
                : "border-[#DCE7D5] bg-[#EEF5EA] text-[#14532D] hover:bg-[#dcebd3]"
            }`}
          >
            <span className={lang === "en" ? "underline decoration-2 underline-offset-4" : "opacity-75"}>
              EN
            </span>
            <span className="opacity-40">|</span>
            <span className={lang === "hi" ? "underline decoration-2 underline-offset-4" : "opacity-75"}>
              हिं
            </span>
          </button>

          <Link
            href="/digital-platform"
            title={t({ en: "Platform", hi: "प्लेटफॉर्म" })}
            aria-label={t({ en: "Platform", hi: "प्लेटफॉर्म" })}
            className={`hidden min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold transition sm:inline-flex xl:min-h-[38px] xl:px-3 xl:py-1.5 xl:text-xs 2xl:min-h-[40px] 2xl:px-4 2xl:text-sm ${
              transparent
                ? "border-white/40 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
                : "border-[#14532D]/25 bg-white text-[#14532D] hover:bg-[#EEF5EA]"
            }`}
          >
            <User className="h-4 w-4" />
            <span className="lg:hidden xl:inline">{t({ en: "Platform", hi: "प्लेटफॉर्म" })}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className={`inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border p-2 lg:hidden ${
              transparent
                ? "border-white/40 bg-white/15 text-white"
                : "border-[#DCE7D5] bg-white text-[#14532D]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#DCE7D5] bg-[#FBFCF8] px-4 py-4 shadow-xl lg:hidden">
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {mobilePages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[48px] items-center rounded-xl px-4 py-2.5 text-sm font-medium ${
                  pathname === page.href
                    ? "bg-[#14532D] text-white"
                    : "border border-[#DCE7D5] bg-white text-[#132217]"
                }`}
              >
                {t(page.label)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, WifiOff, Shield, X } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingWidgets() {
  const { t } = useLanguage();
  const [isOffline, setIsOffline] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    try {
      const saved = window.localStorage.getItem("nf-consent-v1");
      if (!saved) {
        setShowConsent(true);
      }
    } catch {
      // Ignore
    }

    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  const saveConsent = (a: boolean, m: boolean) => {
    try {
      window.localStorage.setItem(
        "nf-consent-v1",
        JSON.stringify({ essential: true, analytics: a, marketing: m, savedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore
    }
    setShowConsent(false);
  };

  return (
    <>
      {/* Offline Banner */}
      {isOffline && (
        <div
          role="status"
          className="sticky top-[65px] z-30 flex items-center justify-center gap-2 bg-[#C9922E] px-4 py-2 text-xs font-semibold text-white sm:text-sm"
        >
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>
            {t({
              en: "You are offline. Saved pages stay visible; forms will need network to submit.",
              hi: "आप ऑफ़लाइन हैं। फॉर्म भेजने के लिए कृपया इंटरनेट से जुड़ें।",
            })}
          </span>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
          "Namaste Nutrifield team, I would like crop / product guidance."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nutrifield on WhatsApp"
        className="fixed bottom-20 right-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#1E7A43] px-4 text-sm font-semibold text-white shadow-lg ring-2 ring-white transition hover:bg-[#14532D] md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* First-Visit Cookie & Consent Banner */}
      {showConsent && (
        <div
          role="dialog"
          aria-label="Privacy and cookie preferences"
          className="fixed bottom-16 left-3 right-3 z-50 mx-auto max-w-2xl rounded-2xl border border-[#DCE7D5] bg-white p-4 shadow-2xl sm:p-5 md:bottom-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#1E7A43]" />
              <div>
                <h2 className="text-sm font-bold text-[#14532D] font-heading">
                  {t({ en: "Your privacy & data choices", hi: "आपकी गोपनीयता और डेटा विकल्प" })}
                </h2>
                <p className="mt-1 text-xs text-[#4b5e51]">
                  {t({
                    en: "We only use essential storage for language & site safety. Optional analytics help us improve.",
                    hi: "हम केवल भाषा और सुरक्षा के लिए आवश्यक स्टोरेज उपयोग करते हैं। वैकल्पिक विकल्प आपकी सहमति से हैं।",
                  })}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => saveConsent(false, false)}
              aria-label="Close consent banner"
              className="rounded-lg p-1 text-[#4b5e51] hover:bg-[#EEF5EA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {showCustomize && (
            <div className="mt-3 space-y-2 rounded-xl bg-[#EEF5EA]/70 p-3 text-xs">
              <label className="flex items-center justify-between">
                <span className="font-semibold text-[#14532D]">
                  {t({ en: "Essential (Always active)", hi: "आवश्यक (हमेशा सक्रिय)" })}
                </span>
                <input type="checkbox" checked disabled className="h-4 w-4 accent-[#14532D]" />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t({ en: "Analytics (Improve site speed)", hi: "एनालिटिक्स (साइट सुधार)" })}</span>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="h-4 w-4 accent-[#14532D]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t({ en: "Marketing updates", hi: "अपडेट एवं संदेश" })}</span>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="h-4 w-4 accent-[#14532D]"
                />
              </label>
            </div>
          )}

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => saveConsent(false, false)}
              className="min-h-[44px] rounded-full border border-[#14532D] bg-white px-4 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#EEF5EA]"
            >
              {t({ en: "Reject optional", hi: "केवल आवश्यक" })}
            </button>
            <button
              type="button"
              onClick={() =>
                showCustomize ? saveConsent(analytics, marketing) : setShowCustomize(true)
              }
              className="min-h-[44px] rounded-full border border-[#14532D] bg-[#EEF5EA] px-4 py-2 text-xs font-semibold text-[#14532D] hover:bg-[#dcebd3]"
            >
              {showCustomize
                ? t({ en: "Save choices", hi: "विकल्प सहेजें" })
                : t({ en: "Choose", hi: "चुनें" })}
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true, true)}
              className="min-h-[44px] rounded-full bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E7A43]"
            >
              {t({ en: "Accept all", hi: "सभी स्वीकार करें" })}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

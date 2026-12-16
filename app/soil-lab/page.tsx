"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { PrivacyPadlock } from "@/components/PrivacyPadlock";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

function classifyLevel(val: number, lowMax: number, highMin: number) {
  if (val < lowMax) return { label: "Low", color: "bg-[#C0453A]/15 text-[#C0453A]" };
  if (val >= highMin) return { label: "High", color: "bg-[#1E7A43]/15 text-[#14532D]" };
  return { label: "Medium", color: "bg-[#C9922E]/20 text-[#916518]" };
}

export default function SoilLabPage() {
  const { t } = useLanguage();

  // Interactive soil report interpreter
  const [ph, setPh] = useState(6.4);
  const [soc, setSoc] = useState(0.62);
  const [nitrogen, setNitrogen] = useState(260);

  // Booking form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [crop, setCrop] = useState("Apple Orchard");
  const [submitting, setSubmitting] = useState(false);
  const [refNumber, setRefNumber] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const socBadge = classifyLevel(soc, 0.5, 0.75);
  const nBadge = classifyLevel(nitrogen, 280, 560);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setErrorMsg(
        t({
          en: "Please enter your name and a valid 10-digit Indian mobile number.",
          hi: "कृपया अपना नाम और सही 10-अंकीय मोबाइल नंबर दर्ज करें।",
        })
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/soil-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, village, crop }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit booking. Please try again.");
      } else {
        setRefNumber(data.referenceNumber);
      }
    } catch {
      setErrorMsg(t({ en: "Network error. Please retry.", hi: "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।" }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Stop Guessing. Measure Your Soil’s True Health.", hi: "अंदाज़ा छोड़ें। अपनी मिट्टी की असली सेहत जांचें।" })}
        </h1>
      </div>

      {/* Lab Process */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: { en: "Book Test", hi: "जांच बुक करें" } },
          { title: { en: "Collect Sample", hi: "नमूना लें" } },
          { title: { en: "We Test It", hi: "लैब जांच" } },
          { title: { en: "Get Report & Reminders", hi: "रिपोर्ट एवं सलाह" } },
        ].map((step) => (
          <div key={step.title.en} className="nf-card p-5">
            <h2 className="font-heading text-xl font-bold text-[#14532D]">{t(step.title)}</h2>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Interactive Report Calculator */}
        <div className="nf-card p-6 lg:col-span-6">
          <h2 className="font-heading text-2xl font-bold text-[#14532D]">
            {t({ en: "Understand Your Soil Report", hi: "अपनी मिट्टी रिपोर्ट समझें" })}
          </h2>
          <p className="mt-1 text-xs text-[#4b5e51]">
            {t({ en: "Adjust values to see Low / Medium / High status.", hi: "कम / मध्यम / उच्च स्थिति देखने के लिए मान बदलें।" })}
          </p>

          <div className="mt-5 space-y-5">
            <div>
              <div className="flex justify-between text-sm font-semibold">
                <span>Soil pH: {ph.toFixed(1)}</span>
                <span className="text-[#1E7A43]">
                  {ph < 5.8 ? "Acidic" : ph > 7.5 ? "Alkaline" : "Balanced"}
                </span>
              </div>
              <input
                type="range"
                min="4.5"
                max="8.5"
                step="0.1"
                value={ph}
                onChange={(e) => setPh(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#14532D]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Soil Organic Carbon (SOC): {soc.toFixed(2)}%</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${socBadge.color}`}>
                  {socBadge.label}
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.2"
                step="0.02"
                value={soc}
                onChange={(e) => setSoc(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#14532D]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Available Nitrogen (N): {nitrogen} kg/ha</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${nBadge.color}`}>
                  {nBadge.label}
                </span>
              </div>
              <input
                type="range"
                min="120"
                max="650"
                step="10"
                value={nitrogen}
                onChange={(e) => setNitrogen(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#14532D]"
              />
            </div>
          </div>
        </div>

        {/* Soil Test Booking Form */}
        <div className="nf-card p-6 lg:col-span-6">
          <h2 className="font-heading text-2xl font-bold text-[#14532D]">
            {t({ en: "Book a Soil & Leaf Test", hi: "मृदा और पत्ती जांच बुक करें" })}
          </h2>

          {refNumber ? (
            <div className="mt-6 rounded-2xl bg-[#EEF5EA] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#1E7A43]" />
              <h3 className="mt-3 font-heading text-xl font-bold text-[#14532D]">
                {t({ en: "Booking Received", hi: "बुकिंग प्राप्त हुई" })}
              </h3>
              <p className="mt-1 text-sm text-[#4b5e51]">
                {t({ en: "Reference Number:", hi: "संदर्भ संख्या:" })}{" "}
                <strong className="text-[#14532D]">{refNumber}</strong>
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Nutrifield Soil Lab,\nBooking Ref: ${refNumber}\nName: ${name}\nPhone: +91 ${phone}\nVillage/Block: ${village || "N/A"}\nCrop: ${crop}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E7A43] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#14532D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t({ en: "Send on WhatsApp", hi: "व्हाट्सएप पर भी भेजें" })}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setRefNumber(null);
                    setName("");
                    setPhone("");
                  }}
                  className="rounded-full border border-[#14532D] bg-white px-5 py-2 text-xs font-semibold text-[#14532D] transition hover:bg-[#EEF5EA]"
                >
                  {t({ en: "Book Another Sample", hi: "एक और जांच बुक करें" })}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-4 space-y-4">
              <PrivacyPadlock />
              {errorMsg && (
                <p role="alert" className="rounded-xl bg-[#C0453A]/10 p-3 text-xs font-semibold text-[#C0453A]">
                  {errorMsg}
                </p>
              )}
              <div>
                <label className="block text-xs font-bold text-[#14532D]">
                  {t({ en: "Farmer Name *", hi: "किसान का नाम *" })}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#14532D]">
                  {t({ en: "Mobile Number (10 digits) *", hi: "मोबाइल नंबर (10 अंक) *" })}
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] px-3.5 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#14532D]">
                    {t({ en: "Village / Tehsil (Optional)", hi: "गांव / तहसील (वैकल्पिक)" })}
                  </label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#14532D]">
                    {t({ en: "Primary Crop", hi: "मुख्य फसल" })}
                  </label>
                  <select
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] bg-white px-3 text-sm"
                  >
                    <option>Apple Orchard</option>
                    <option>Stone Fruits / Pear</option>
                    <option>Vegetables</option>
                    <option>Wheat / Paddy</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="tap-target flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B705] px-6 py-3.5 text-sm font-bold text-[#14532D] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {t({ en: "Book Soil Test", hi: "मृदा जांच बुक करें" })}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

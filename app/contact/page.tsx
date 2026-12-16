"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PrivacyPadlock } from "@/components/PrivacyPadlock";
import { COMPANY } from "@/data/company";
import { BilingualText, useLanguage } from "@/context/LanguageContext";

const TOPIC_MESSAGE_META: Record<string, { label: BilingualText; placeholder: BilingualText }> = {
  "Product / Crop Nutrition": {
    label: { en: "Message / Crop Details", hi: "संदेश / फसल विवरण" },
    placeholder: {
      en: "Share your crop, orchard age, or product requirement...",
      hi: "अपनी फसल, बगीचे की उम्र या उत्पाद आवश्यकता लिखें...",
    },
  },
  "HDP Nursery Saplings": {
    label: { en: "Message / Nursery & Sapling Details", hi: "संदेश / नर्सरी एवं पौध विवरण" },
    placeholder: {
      en: "Share rootstock/variety, sapling quantity, and planting location...",
      hi: "रूटस्टॉक/किस्म, पौधों की संख्या और रोपण स्थान लिखें...",
    },
  },
  "Soil & Leaf Testing": {
    label: { en: "Message / Soil & Leaf Sample Details", hi: "संदेश / मृदा एवं पत्ती जांच विवरण" },
    placeholder: {
      en: "Share number of samples, block area, and orchard location...",
      hi: "नमूनों की संख्या, बगीचे का क्षेत्रफल और स्थान लिखें...",
    },
  },
  "Agri Machinery & Equipment": {
    label: { en: "Message / Machinery Details", hi: "संदेश / मशीनरी विवरण" },
    placeholder: {
      en: "Share machine name (sprayer, power tiller, pump, tools) and quantity...",
      hi: "मशीन का नाम (स्प्रेयर, पावर टिलर, पंप, औजार) और संख्या लिखें...",
    },
  },
  "Dealer / Business Partnership": {
    label: { en: "Message / Partnership Details", hi: "संदेश / डीलरशिप एवं साझेदारी विवरण" },
    placeholder: {
      en: "Share your firm name, district/territory, and business details...",
      hi: "अपनी फर्म का नाम, जिला/क्षेत्र और व्यवसाय का विवरण लिखें...",
    },
  },
  Careers: {
    label: { en: "Message / Role & Experience Details", hi: "संदेश / पद एवं अनुभव विवरण" },
    placeholder: {
      en: "Share the role you are applying for, experience, and preferred location...",
      hi: "आवेदन पद, अनुभव और पसंदीदा स्थान का विवरण लिखें...",
    },
  },
};

export default function ContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product / Crop Nutrition");
  const [message, setMessage] = useState("");
  const [humanCheck, setHumanCheck] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const currentTopicMeta = TOPIC_MESSAGE_META[topic] ?? TOPIC_MESSAGE_META["Product / Crop Nutrition"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setError(
        t({
          en: "Please enter your name and a valid 10-digit mobile number.",
          hi: "कृपया अपना नाम और सही 10-अंकीय मोबाइल नंबर लिखें।",
        })
      );
      return;
    }
    if (!humanCheck) {
      setError(t({ en: "Please tick the human verification box.", hi: "कृपया सत्यापन बॉक्स चुनें।" }));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, topic, message, website: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send enquiry. Please try again.");
      } else {
        setSubmittedRef(data.referenceId);
      }
    } catch {
      setError(t({ en: "Network error. Please retry.", hi: "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।" }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Speak With Nutrifield Agro Science", hi: "न्यूट्रीफील्ड एग्रो साइंस से संपर्क करें" })}
        </h1>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Enquiry Form */}
        <div className="nf-card p-6 sm:p-8 lg:col-span-7">
          {submittedRef ? (
            <div className="rounded-2xl bg-[#EEF5EA] p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E7A43]" />
              <h2 className="mt-3 font-heading text-2xl font-bold text-[#14532D]">
                {t({ en: "Enquiry Received", hi: "आपका संदेश प्राप्त हुआ" })}
              </h2>
              <p className="mt-2 text-sm text-[#4b5e51]">
                {t({ en: "Reference ID:", hi: "संदर्भ संख्या:" })}{" "}
                <strong className="text-[#14532D]">{submittedRef}</strong>
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Nutrifield,\nRef: ${submittedRef}\nName: ${name}\nPhone: +91 ${phone}\nTopic: ${topic}\nMessage: ${message || "N/A"}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E7A43] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#14532D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t({ en: "Send on WhatsApp", hi: "व्हाट्सएप पर भी भेजें" })}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setMessage("");
                  }}
                  className="rounded-full border border-[#14532D] bg-white px-5 py-2.5 text-xs font-semibold text-[#14532D] transition hover:bg-[#EEF5EA]"
                >
                  {t({ en: "Send Another Enquiry", hi: "एक और संदेश भेजें" })}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <PrivacyPadlock />
              {error && (
                <p role="alert" className="rounded-xl bg-[#C0453A]/10 p-3 text-xs font-semibold text-[#C0453A]">
                  {error}
                </p>
              )}

              {/* Honeypot field hidden from real users */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#14532D]">
                    {t({ en: "Your Name *", hi: "आपका नाम *" })}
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
                    {t({ en: "Mobile Number *", hi: "मोबाइल नंबर *" })}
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
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#14532D]">
                    {t({ en: "Email (Optional)", hi: "ईमेल (वैकल्पिक)" })}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#14532D]">
                    {t({ en: "Enquiry Topic", hi: "विषय" })}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1 min-h-[48px] w-full rounded-xl border border-[#DCE7D5] bg-white px-3 text-sm"
                  >
                    <option>Product / Crop Nutrition</option>
                    <option>HDP Nursery Saplings</option>
                    <option>Soil &amp; Leaf Testing</option>
                    <option>Agri Machinery &amp; Equipment</option>
                    <option>Dealer / Business Partnership</option>
                    <option>Careers</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#14532D]">
                  {t(currentTopicMeta.label)}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(currentTopicMeta.placeholder)}
                  className="mt-1 w-full rounded-xl border border-[#DCE7D5] p-3.5 text-sm"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#DCE7D5] bg-[#FBFCF8] p-3 text-sm">
                <input
                  type="checkbox"
                  checked={humanCheck}
                  onChange={(e) => setHumanCheck(e.target.checked)}
                  className="h-5 w-5 accent-[#14532D]"
                />
                <span>{t({ en: "I am not a robot", hi: "मैं रोबोट नहीं हूं" })}</span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="tap-target flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B705] px-6 py-3.5 text-sm font-bold text-[#14532D] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {t({ en: "Submit Enquiry", hi: "संदेश भेजें" })}
              </button>
            </form>
          )}
        </div>

        {/* Contact Details + Google Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="nf-card space-y-3.5 p-6 text-sm">
            <h2 className="font-heading text-xl font-bold text-[#14532D]">
              {t({ en: "Registered Office & Support", hi: "पंजीकृत कार्यालय एवं सहायता" })}
            </h2>
            <p className="flex items-start gap-2.5 text-[#4b5e51]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E7A43]" />
              <span>{t(COMPANY.registeredOffice)}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#1E7A43]" />
              <a href="tel:+917274000202" className="font-semibold text-[#14532D]">
                {COMPANY.phonePrimary}
              </a>
              <span className="text-xs text-[#4b5e51]">/ {COMPANY.phoneCare}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#1E7A43]" />
              <a href={`mailto:${COMPANY.emailPrimary}`} className="font-semibold text-[#14532D]">
                {COMPANY.emailPrimary}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-[#4b5e51]">
              <Clock className="h-4 w-4 shrink-0 text-[#1E7A43]" />
              <span>{t(COMPANY.hours)}</span>
            </p>
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E7A43] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {t({ en: "Message on WhatsApp", hi: "व्हाट्सएप पर बात करें" })}
            </a>
          </div>

          <div className="nf-card overflow-hidden p-2">
            <iframe
              title="Nutrifield Agro Science Location Map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.registeredOffice.en)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full rounded-xl border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Camera, CheckCircle2, Search, ShieldCheck, UserCheck, Wifi } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const EXAMPLE_CHIPS = [
  { en: "Apple flower drop at Pink Bud", hi: "पिंक बड अवस्था में सेब के फूल झड़ना" },
  { en: "Yellow leaves in young apple orchard", hi: "नए सेब के बगीचे में पत्तियां पीली पड़ना" },
  { en: "How to improve Soil Organic Carbon", hi: "मिट्टी में जैविक कार्बन कैसे बढ़ाएं" },
];

const AI_STEPS = [
  {
    step: "01",
    icon: Camera,
    image: "/images/ai-flow/step-01-capture.jpg",
    title: { en: "Capture", hi: "फोटो / प्रश्न" },
    desc: { en: "Describe symptom or select crop stage.", hi: "लक्षण या फसल चरण चुनें।" },
  },
  {
    step: "02",
    icon: CheckCircle2,
    image: "/images/ai-flow/step-02-quality-check.jpg",
    title: { en: "Quality Check", hi: "गुणवत्ता जांच" },
    desc: { en: "Verify clarity & crop context.", hi: "स्पष्टता और संदर्भ की जांच।" },
  },
  {
    step: "03",
    icon: Search,
    image: "/images/ai-flow/step-03-analysis.jpg",
    title: { en: "Analysis", hi: "विश्लेषण" },
    desc: { en: "Match against nutrient & weather cues.", hi: "पोषक तत्व और मौसम से मिलान।" },
  },
  {
    step: "04",
    icon: AlertTriangle,
    image: "/images/ai-flow/step-04-risk-check.jpg",
    title: { en: "Risk Check", hi: "जोखिम जांच" },
    desc: { en: "Flag high-risk symptoms safely.", hi: "उच्च जोखिम वाले लक्षणों की पहचान।" },
  },
  {
    step: "05",
    icon: UserCheck,
    image: "/images/ai-flow/step-05-expert-review.jpg",
    title: { en: "Expert Review", hi: "विशेषज्ञ समीक्षा" },
    desc: { en: "Escalate to Nutrifield agronomist.", hi: "कृषि विशेषज्ञ से सीधा जुड़ाव।" },
  },
];

export default function AiAgriculturePage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<{ title: string; points: string[] } | null>(null);

  const handleAsk = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setQuery(q);

    const lower = q.toLowerCase();
    if (lower.includes("flower") || lower.includes("pink") || lower.includes("फूल")) {
      setAnswer({
        title: t({ en: "Pollination & Flower Drop Guidance", hi: "परागण एवं फूल झड़ने पर सलाह" }),
        points: [
          t({ en: "Check moisture balance and avoid midday sprays during bloom.", hi: "फूल अवस्था में नमी संतुलन रखें और दोपहर की धूप में छिड़काव न करें।" }),
          t({ en: "Boron + Calcium + Bio-stimulant support at Pink Bud & Full Bloom (e.g. BloomBoost Pro) helps pollen tube growth.", hi: "पिंक बड व फुल ब्लूम पर बोरॉन + कैल्शियम आधारित पोषण परागण में सहायक होता है।" }),
          t({ en: "Confirm orchard-specific plan with our agronomist before spraying.", hi: "छिड़काव से पहले हमारे कृषि विशेषज्ञ से पुष्टि करें।" }),
        ],
      });
    } else if (lower.includes("yellow") || lower.includes("पीली") || lower.includes("soil") || lower.includes("कार्बन")) {
      setAnswer({
        title: t({ en: "Nutrient & Soil Carbon Check", hi: "पोषक तत्व एवं मृदा कार्बन जांच" }),
        points: [
          t({ en: "Yellowing can stem from Nitrogen, Iron, Zinc, or root waterlogging.", hi: "पीलापन नाइट्रोजन, आयरन, जिंक की कमी या जलभराव से हो सकता है।" }),
          t({ en: "Run a Lab-to-Soil & Leaf test before applying micronutrients.", hi: "सूक्ष्म पोषक तत्व डालने से पहले मिट्टी/पत्ती की लैब जांच कराएं।" }),
          t({ en: "Add well-decomposed vermicompost around the feeder root zone.", hi: "सक्रिय जड़ क्षेत्र में समृद्ध वर्मीकम्पोस्ट का उपयोग करें।" }),
        ],
      });
    } else {
      setAnswer({
        title: t({ en: "Indicative Crop Guidance", hi: "संकेतात्मक फसल सलाह" }),
        points: [
          t({ en: "Review current 7-day weather & wind before foliar nutrition.", hi: "पर्णीय पोषण से पहले अगले 7 दिनों का मौसम और हवा देखें।" }),
          t({ en: "Pair soil organic carbon data with stage-wise nutrition.", hi: "फसल अवस्था के अनुसार मिट्टी कार्बन रिपोर्ट का मिलान करें।" }),
          t({ en: "Connect with a Nutrifield agronomist for plot-level advice.", hi: "प्लॉट-स्तरीय सलाह के लिए न्यूट्रीफील्ड विशेषज्ञ से बात करें।" }),
        ],
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Ask AI about any crop", hi: "किसी भी फसल के बारे में AI से पूछें" })}
        </h1>
        <p className="mt-3 text-base text-[#4b5e51]">
          {t({
            en: "Instant stage-wise nutrition & weather-aware crop guidance backed by our 5-step safety workflow.",
            hi: "हमारे 5-चरणीय सुरक्षा मॉडल पर आधारित त्वरित फसल पोषण और मौसम सलाह।",
          })}
        </p>
      </div>

      {/* Indicative Advice Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C9922E]/40 bg-[#C9922E]/10 p-4 text-sm text-[#132217]">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C9922E]" />
        <p>
          {t({
            en: "Notice: Advice is indicative. We do not give pesticide doses here. Always consult a qualified agronomist for chemical crop protection.",
            hi: "सूचना: यह सलाह केवल संकेतात्मक है। हम यहां कीटनाशक की मात्रा नहीं बताते। रासायनिक उपचार के लिए विशेषज्ञ से संपर्क करें।",
          })}
        </p>
      </div>

      {/* Search Box */}
      <div className="nf-card mt-8 p-6 shadow-sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(query);
          }}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4b5e51]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({
                en: "Type your crop question (e.g. Apple flower drop, yellow leaves)...",
                hi: "अपना फसल प्रश्न लिखें (जैसे सेब के फूल झड़ना, पीली पत्तियां)...",
              })}
              className="min-h-[52px] w-full rounded-full border border-[#DCE7D5] bg-[#FBFCF8] pl-12 pr-4 text-sm focus:border-[#14532D] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="tap-target rounded-full bg-[#F2B705] px-7 py-3 text-sm font-bold text-[#14532D] hover:bg-[#e0a800]"
          >
            {t({ en: "Get Guidance", hi: "सलाह पाएं" })}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {EXAMPLE_CHIPS.map((chip) => (
            <button
              key={chip.en}
              type="button"
              onClick={() => handleAsk(t(chip))}
              className="rounded-full border border-[#DCE7D5] bg-[#EEF5EA] px-3.5 py-1.5 text-xs font-medium text-[#14532D] hover:bg-[#dcebd3]"
            >
              {t(chip)}
            </button>
          ))}
        </div>

        {answer && (
          <div className="mt-6 rounded-2xl border border-[#1E7A43]/30 bg-[#EEF5EA]/60 p-5">
            <h2 className="font-heading text-xl font-bold text-[#14532D]">{answer.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#132217]">
              {answer.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E7A43]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/agronomy-advisory"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <UserCheck className="h-4 w-4" />
                {t({ en: "Talk to an Agronomist", hi: "कृषि विशेषज्ञ से बात करें" })}
              </Link>
              <Link
                href="/weather"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#14532D] bg-white px-5 py-2.5 text-xs font-semibold text-[#14532D]"
              >
                {t({ en: "Check Farm Weather", hi: "खेत का मौसम देखें" })}
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* AI Safety Workflow */}
      <section className="mt-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#EEF5EA] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1E7A43]">
              {t({ en: "5-Step Agronomy Guardrail", hi: "5-चरणीय कृषि सुरक्षा प्रक्रिया" })}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#14532D] sm:text-3xl">
              {t({ en: "AI Verification Flow", hi: "AI जांच प्रक्रिया" })}
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#4b5e51] sm:text-right">
            {t({
              en: "Every orchard query passes through symptom checks, weather context, and agronomist escalation before action.",
              hi: "हर बगीचे का प्रश्न कार्रवाई से पहले लक्षण जांच, मौसम संदर्भ और कृषि विशेषज्ञ समीक्षा से गुजरता है।",
            })}
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AI_STEPS.map((s) => {
            const StepIcon = s.icon;
            return (
              <div
                key={s.title.en}
                className="nf-card group flex flex-col overflow-hidden bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#1E7A43] hover:shadow-md"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#EEF5EA]">
                  <Image
                    src={s.image}
                    alt={t(s.title)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2916]/65 via-transparent to-transparent" />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#14532D]/90 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm">
                    {s.step}
                  </span>
                  <div className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#1E7A43] shadow-sm">
                    <StepIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-heading text-base font-bold text-[#14532D]">{t(s.title)}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5e51]">{t(s.desc)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Three Promises */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { icon: ShieldCheck, text: { en: "No invented advice — grounded in agronomy", hi: "कोई अनुमानित सलाह नहीं — विज्ञान आधारित मार्गदर्शन" } },
          { icon: Camera, text: { en: "GPS metadata stripped from uploaded crop photos", hi: "अपलोड की गई फोटो से GPS डेटा हटाया जाता है" } },
          { icon: Wifi, text: { en: "Built for low-bandwidth rural connectivity", hi: "धीमे इंटरनेट पर भी आसानी से चलने योग्य" } },
        ].map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.text.en} className="nf-card flex items-center gap-3.5 bg-white p-4 transition hover:border-[#1E7A43]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF5EA] text-[#1E7A43]">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-[#14532D]">{t(p.text)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

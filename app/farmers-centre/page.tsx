"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Calendar, ExternalLink, Landmark, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const CALENDAR = [
  { stage: { en: "Jan – Feb (Dormant)", hi: "जनवरी – फरवरी (सुप्तावस्था)" }, task: { en: "Pruning, basin cleaning, soil & SOC sampling", hi: "छंटाई, थाला सफाई, मिट्टी जांच" } },
  { stage: { en: "Mar – Apr (Pink Bud / Bloom)", hi: "मार्च – अप्रैल (पिंक बड / फूल)" }, task: { en: "BloomBoost Pro pollination support & frost watch", hi: "ब्लूमबूस्ट प्रो परागण सहायता एवं पाला निगरानी" } },
  { stage: { en: "May – Jun (Fruit Set & Sizing)", hi: "मई – जून (फल सेट एवं आकार)" }, task: { en: "FruitMax Gold / Pro foliar schedule & drip balance", hi: "फ्रूटमैक्स गोल्ड / प्रो छिड़काव और सिंचाई" } },
  { stage: { en: "Jul – Oct (Harvest & Recovery)", hi: "जुलाई – अक्टूबर (तुड़ाई एवं सुधार)" }, task: { en: "Harvest grading + post-harvest Vermicompost dressing", hi: "ग्रेडिंग और कटाई बाद वर्मीकम्पोस्ट" } },
];

const SCHEMES = [
  { name: "PM-KISAN Samman Nidhi", url: "https://pmkisan.gov.in/" },
  { name: "Soil Health Card Scheme", url: "https://soilhealth.dac.gov.in/" },
  { name: "Pradhan Mantri Fasal Bima Yojana", url: "https://pmfby.gov.in/" },
];

const VIDEO_GUIDES = [
  { src: "/videos/orchard-clip-2.mp4", title: { en: "High-Density Orchard Canopy", hi: "हाई-डेंसिटी बगीचा छत्र" } },
  { src: "/videos/orchard-clip-3.mp4", title: { en: "Field Nutrition & Fruit Quality", hi: "फसल पोषण और फल गुणवत्ता" } },
  { src: "/videos/orchard-clip-4.mp4", title: { en: "Orchard Management in Practice", hi: "व्यावहारिक बगीचा प्रबंधन" } },
];

function VideoGuideCard({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPlayback = () => {
    videoRef.current?.play().catch(() => {});
  };

  const pausePlayback = () => {
    videoRef.current?.pause();
  };

  return (
    <div
      className="nf-card overflow-hidden p-3"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") startPlayback();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") pausePlayback();
      }}
    >
      <div className="relative overflow-hidden rounded-xl bg-black">
        <video
          ref={videoRef}
          src={src}
          controls={isPlaying}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="aspect-video w-full object-cover"
        />
        {!isPlaying && (
          <button
            type="button"
            onClick={startPlayback}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#14532D] shadow-md transition hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-2.5 px-1 font-heading text-base font-bold text-[#14532D]">{title}</p>
    </div>
  );
}

export default function FarmersCentrePage() {
  const { t } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState("Apple");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-[#14532D] sm:text-5xl">
          {t({ en: "Crop Guides, Calendar & Farmer Videos", hi: "फसल गाइड, कैलेंडर एवं किसान वीडियो" })}
        </h1>
      </div>

      {/* Crop Calendar */}
      <div className="mt-10 nf-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#14532D]">
            <Calendar className="h-6 w-6 text-[#1E7A43]" />
            {t({ en: "Seasonal Crop Calendar", hi: "मौसमी फसल कैलेंडर" })}
          </h2>
          <div className="flex gap-2">
            {["Apple", "Pear / Stone Fruit", "Vegetables"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCrop(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                  selectedCrop === c ? "bg-[#14532D] text-white" : "bg-[#EEF5EA] text-[#14532D]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CALENDAR.map((item) => (
            <div key={item.stage.en} className="rounded-xl border border-[#DCE7D5] bg-[#FBFCF8] p-4">
              <p className="text-xs font-bold text-[#1E7A43]">{selectedCrop} • {t(item.stage)}</p>
              <p className="mt-2 text-sm text-[#132217]">{t(item.task)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Client Video Library */}
      <h2 className="mt-12 font-heading text-2xl font-bold text-[#14532D]">
        {t({ en: "Orchard & Field Video Guides", hi: "बगीचा और खेत वीडियो गाइड" })}
      </h2>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {VIDEO_GUIDES.map((v) => (
          <VideoGuideCard key={v.src} src={v.src} title={t(v.title)} />
        ))}
      </div>

      {/* Government Schemes */}
      <div className="mt-12 nf-card p-6">
        <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#14532D]">
          <Landmark className="h-6 w-6 text-[#1E7A43]" />
          {t({ en: "Helpful Government Schemes", hi: "प्रमुख सरकारी किसान योजनाएं" })}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {SCHEMES.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#DCE7D5] bg-[#FBFCF8] p-4 text-sm font-semibold text-[#14532D] hover:bg-[#EEF5EA]"
            >
              <span>{s.name}</span>
              <ExternalLink className="h-4 w-4 text-[#1E7A43]" />
            </a>
          ))}
        </div>
        <div className="mt-4 text-xs text-[#4b5e51]">
          <Link href="/ai-agriculture" className="font-semibold text-[#1E7A43] underline">
            {t({ en: "Have a specific crop question? Ask AI →", hi: "कोई खास प्रश्न है? AI से पूछें →" })}
          </Link>
        </div>
      </div>
    </div>
  );
}

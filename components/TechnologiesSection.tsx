"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_IMAGES = [
  {
    id: "01",
    src: "/images/blueprint/pillar-card-1.png",
    alt: "01 Satellite GIS Mapping",
    width: 376,
    height: 251,
  },
  {
    id: "02",
    src: "/images/blueprint/pillar-card-2.png",
    alt: "02 IoT Field Sensors",
    width: 357,
    height: 251,
  },
  {
    id: "03",
    src: "/images/blueprint/pillar-card-3.png",
    alt: "03 Artificial Intelligence",
    width: 359,
    height: 250,
  },
  {
    id: "04",
    src: "/images/blueprint/pillar-card-4.png",
    alt: "04 Nutrition & PGRs",
    width: 358,
    height: 254,
  },
  {
    id: "05",
    src: "/images/blueprint/pillar-card-5.png",
    alt: "05 Robotics and Drones",
    width: 381,
    height: 253,
  },
];

export function TechnologiesSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tech"
      aria-label="Five pillars of connected farming"
      className="w-full scroll-mt-20 overflow-hidden bg-[#F4F8F4]"
    >
      {/* Desktop: Banner Background with 5 Animated Pillar Cards (Left -> Right) */}
      <div className="relative hidden w-full overflow-hidden lg:block">
        <Image
          src="/images/blueprint/five-pillars-bg.png"
          alt="Five pillars of connected farming"
          width={2037}
          height={772}
          sizes="100vw"
          className="block h-auto w-full object-cover"
        />

        <div
          style={{ left: "2.8%", right: "2.8%", top: "28%", bottom: "16%" }}
          className="absolute z-10 grid grid-cols-5 items-center gap-[1.1vw]"
        >
          {PILLAR_IMAGES.map((card, idx) => (
            <div
              key={card.id}
              style={{
                transitionDelay: visible ? `${idx * 130}ms` : "0ms",
              }}
              className={`transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.03] ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-12 opacity-0"
              }`}
            >
              <div
                style={{ animationDelay: `${idx * 0.4}s` }}
                className="animate-nf-float overflow-hidden rounded-2xl shadow-[0_8px_24px_-8px_rgba(15,77,34,0.14)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-12px_rgba(15,77,34,0.3)]"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="19vw"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet: Responsive Cards with Left -> Right Animation */}
      <div className="px-4 py-10 sm:px-8 sm:py-12 lg:hidden">
        <div className="flex items-start gap-3">
          <span
            className="mt-1.5 h-8 w-1.5 shrink-0 rounded-full bg-[#F4B400]"
            aria-hidden="true"
          />
          <div>
            <h2 className="section-heading font-['Poppins'] text-[28px] md:text-[36px] lg:text-[48px] font-bold text-[#0F4D22] leading-[1.2] tracking-[-0.5px] text-left">
              {t({
                en: "Five pillars of connected farming",
                hi: "कनेक्टेड खेती के पांच स्तंभ",
              })}
            </h2>
            <p className="mt-1.5 text-sm text-[#4b5e51]">
              {t({
                en: "Each layer stands on its own. Together they form a closed loop that keeps improving.",
                hi: "हर स्तर अपने आप में सक्षम है। साथ मिलकर वे एक बेहतर होता सिस्टम बनाते हैं।",
              })}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PILLAR_IMAGES.map((card, idx) => (
            <div
              key={card.id}
              style={{
                transitionDelay: visible ? `${idx * 110}ms` : "0ms",
              }}
              className={`transition-all duration-700 ease-out hover:-translate-y-1.5 ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              <div
                style={{ animationDelay: `${idx * 0.4}s` }}
                className="animate-nf-float overflow-hidden rounded-2xl shadow-[0_8px_22px_-8px_rgba(15,77,34,0.14)] transition-shadow duration-300 hover:shadow-[0_18px_34px_-10px_rgba(15,77,34,0.26)]"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(max-width: 640px) 92vw, 45vw"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

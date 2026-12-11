"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const HOME_FAQS = [
  {
    q: {
      en: "Do I need large land to use these technologies?",
      hi: "क्या इन तकनीकों का उपयोग करने के लिए बड़ी जमीन होना ज़रूरी है?",
    },
    a: {
      en: "No. Shared models such as drone-as-a-service and FPO-based sensor networks make them affordable for small plots.",
      hi: "नहीं। ड्रोन-एज़-ए-सर्विस और FPO-आधारित सेंसर नेटवर्क जैसे साझा मॉडल छोटे खेतों के लिए भी इन्हें किफायती बनाते हैं।",
    },
  },
  {
    q: {
      en: "How do nano-fertilizers reduce runoff?",
      hi: "नैनो-फर्टिलाइज़र पोषक तत्वों के बहाव (runoff) को कैसे कम करते हैं?",
    },
    a: {
      en: "Nanoparticle carriers release nutrients slowly and are taken up more efficiently by roots and leaves, so less is lost to soil and water.",
      hi: "नैनोपार्टिकल कैरियर पोषक तत्वों को धीरे-धीरे छोड़ते हैं और जड़ों व पत्तियों द्वारा अधिक कुशलता से अवशोषित होते हैं, जिससे मिट्टी और पानी में नुकसान कम होता है।",
    },
  },
  {
    q: {
      en: "Will advisories be available in my language?",
      hi: "क्या कृषि सलाह मेरी अपनी भाषा में उपलब्ध होगी?",
    },
    a: {
      en: "Yes. Alerts and weather warnings are designed to reach farmers on smartphones in regional languages.",
      hi: "हाँ। अलर्ट और मौसम की चेतावनियाँ किसानों के स्मार्टफोन पर क्षेत्रीय भाषाओं में भेजने के लिए तैयार की गई हैं।",
    },
  },
];

export function HomeFaqSection() {
  const { t } = useLanguage();

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="w-full overflow-x-clip bg-[#FBFCF8] px-4 py-12 pb-16 text-[#132217] sm:px-8 sm:py-14 sm:pb-20 lg:px-12 lg:py-16 lg:pb-24"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="home-faq-heading"
          className="mb-7 text-center font-['Poppins'] text-[28px] font-bold leading-[1.2] tracking-[-0.5px] text-[#0F4D22] sm:mb-10 md:text-[36px] lg:mb-12 lg:text-[48px]"
        >
          {t({
            en: "Frequently Asked Questions",
            hi: "अक्सर पूछे जाने वाले प्रश्न",
          })}
        </h2>

        <div className="mx-auto grid max-w-[680px] gap-3.5">
          {HOME_FAQS.map((item) => (
            <details
              key={item.q.en}
              className="group rounded-xl border border-[#DCE7D5] bg-white shadow-xs transition-all open:border-[#1E7B34]/45 open:bg-[#F7FBF5] open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0F4D22] sm:px-7 sm:py-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{t(item.q)}</span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 -translate-y-0.5 rotate-45 border-b-2 border-r-2 border-[#1E7B34] transition-transform duration-200 group-open:translate-y-0.5 group-open:rotate-[225deg]"
                />
              </summary>
              <div className="px-5 pb-5 text-sm leading-relaxed text-[#3D4F42] sm:px-7 sm:text-base">
                <p>{t(item.a)}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

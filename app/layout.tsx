import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { FloatingWidgets } from "@/components/FloatingWidgets";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nutrifield.co"),
  title: {
    default: "Nutrifield Agro Science | Better Crops, Backed by Science",
    template: "%s | Nutrifield Agro Science",
  },
  description:
    "Nutrifield Agro Science Private Limited — Lab-to-Soil testing, specialty crop nutrition & PGRs, certified virus-free HDP orchard saplings, AI advisory, and live farm weather.",
  keywords: [
    "Nutrifield Agro Science",
    "Apple PGR India",
    "FruitMax Gold",
    "BloomBoost Pro",
    "HDP Apple Nursery",
    "Soil Testing Laboratory",
    "Precision Crop Nutrition",
    "Vermicompost",
  ],
  openGraph: {
    title: "Nutrifield Agro Science Private Limited",
    description:
      "Better crops, backed by science. Soil testing, specialty crop nutrition, HDP nursery, and digital farm advisory.",
    url: "https://www.nutrifield.co",
    siteName: "Nutrifield Agro Science",
    type: "website",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@600;700&family=Noto+Sans+Devanagari:wght@400;500;700&family=Poppins:wght@600;700&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#FBFCF8] text-[#132217]"
      >
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomBar />
          <FloatingWidgets />
        </LanguageProvider>
      </body>
    </html>
  );
}

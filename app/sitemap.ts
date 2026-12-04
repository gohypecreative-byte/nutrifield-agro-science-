import type { MetadataRoute } from "next";

const ROUTES = [
  "",
  "/about",
  "/ai-agriculture",
  "/smart-farming",
  "/crop-nutrition",
  "/hdp-nursery",
  "/soil-lab",
  "/agronomy-advisory",
  "/machinery",
  "/farmers-centre",
  "/weather",
  "/digital-platform",
  "/research",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.nutrifield.co";
  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" || route === "/weather" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}

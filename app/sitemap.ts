import type { MetadataRoute } from "next";

const baseUrl = "https://banyantreeschool.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "/about", "/academics", "/admissions", "/facilities",
    "/campus-life", "/gallery", "/events", "/contact", "/careers",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}

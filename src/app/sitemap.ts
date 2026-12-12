import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://elan-beautyparlor.com",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://elan-beautyparlor.com/#rituals",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://elan-beautyparlor.com/#suites",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://elan-beautyparlor.com/#transformations",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://elan-beautyparlor.com/#bridal",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: "https://elan-beautyparlor.com/#apothecary",
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];
}


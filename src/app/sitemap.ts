import type { MetadataRoute } from "next";

const BASE_URL = "https://mahmoud.jp";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/projects/dtp-master`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/nihongo-kit/index.html`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/writing`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/uses`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...[
      "arabic-indesign-mistakes",
      "building-dtp-master",
      "japanese-arabic-translation-pitfalls",
    ].map((slug) => ({
      url: `${BASE_URL}/writing/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}

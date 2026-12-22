import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.usebiblo.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.usebiblo.com/privacidade",
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}

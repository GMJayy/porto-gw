import type { MetadataRoute } from "next";

/** Sitemap tunggal: situs ini satu halaman, semua section via anchor. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.jayy.my.id/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

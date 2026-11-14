import type { MetadataRoute } from "next";

/**
 * robots.txt dinamis: memuat directive Sitemap (pengganti
 * public/robots.txt statis yang tidak bisa menautkan sitemap).
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.jayy.my.id/sitemap.xml",
  };
}

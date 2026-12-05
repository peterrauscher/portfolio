import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

// Everything in the site is public. /_next/ is crawlable on purpose: Googlebot
// needs the JS/CSS to render pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${DATA.url}/sitemap.xml`,
  };
}

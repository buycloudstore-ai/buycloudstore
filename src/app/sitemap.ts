import type { MetadataRoute } from "next";
import { providers } from "@/lib/data/providers";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.buycloudstore.com";

const staticRoutes = ["", "/cloud-accounts", "/about", "/contact", "/faq", "/refund-policy", "/privacy-policy", "/terms-of-service"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const providerEntries: MetadataRoute.Sitemap = providers.map((p) => ({
    url: `${siteUrl}${p.route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticEntries, ...providerEntries];
}

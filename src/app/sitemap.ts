import type { MetadataRoute } from "next";
import { COMPANY, NAV_LINKS, PRODUCT_CATEGORIES } from "@/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...NAV_LINKS.map((l) => l.href),
    ...PRODUCT_CATEGORIES.map((c) => `/products/${c.slug}`),
  ];
  return pages.map((path) => ({
    url: new URL(path, COMPANY.siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}

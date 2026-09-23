import type { MetadataRoute } from "next";
import { COMPANY } from "@/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", COMPANY.siteUrl).toString(),
  };
}

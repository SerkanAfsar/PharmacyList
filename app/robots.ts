import { EnvValues } from "@/lib";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${EnvValues.SiteName}/sitemap.xml`,
  };
}

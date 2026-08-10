import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { isPreviewDeployment } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Sur une preview, tout est refusé : la balise noindex du layout ne suffit pas,
  // un robots.txt permissif laisserait les crawlers explorer l'URL de test.
  if (isPreviewDeployment) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}

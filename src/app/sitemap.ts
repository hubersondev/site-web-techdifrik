import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/a-propos", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/solutions", changeFrequency: "monthly", priority: 0.9 },
    { path: "/solutions/certiffne", changeFrequency: "monthly", priority: 0.9 },
    { path: "/solutions/logafrik", changeFrequency: "monthly", priority: 0.9 },
    { path: "/solutions/gestavi", changeFrequency: "monthly", priority: 0.9 },
    { path: "/actualites", changeFrequency: "weekly", priority: 0.7 },
    { path: "/temoignages", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
    { path: "/mentions-legales", changeFrequency: "yearly", priority: 0.2 },
    { path: "/politique-confidentialite", changeFrequency: "yearly", priority: 0.2 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteConfig.url}/actualites/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes.map(({ path, changeFrequency, priority }) => ({
      url: `${siteConfig.url}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })),
    ...articleRoutes,
  ];
}

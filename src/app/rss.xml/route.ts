import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/constants";
import { truncateForMeta } from "@/lib/seo";

/**
 * Flux RSS 2.0 des actualités.
 *
 * Rendu statiquement au build, comme le sitemap : les articles proviennent d'un
 * module et ne changent pas entre deux déploiements.
 */
export const dynamic = "force-static";

/** Échappe les cinq caractères réservés en XML. */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const sorted = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const items = sorted
    .map((article) => {
      const url = `${siteConfig.url}/actualites/${article.slug}`;
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(article.metaDescription ?? truncateForMeta(article.excerpt))}</description>
      <category>${escapeXml(article.category)}</category>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  // lastBuildDate reprend la date du dernier article plutôt que l'heure du build :
  // une date recalculée à chaque déploiement signalerait une mise à jour inexistante.
  const lastBuildDate = sorted[0]
    ? new Date(sorted[0].date).toUTCString()
    : new Date(0).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Actualités</title>
    <link>${siteConfig.url}/actualites</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>fr-ci</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

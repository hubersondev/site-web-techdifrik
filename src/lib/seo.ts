import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

/**
 * Image de partage par défaut, rendue par src/app/opengraph-image.tsx.
 *
 * Elle doit être déclarée explicitement ici : dès qu'une page redéfinit l'objet
 * `openGraph`, Next remplace intégralement celui du parent — y compris les images
 * issues du fichier `opengraph-image.tsx`, qui ne subsistaient que sur l'accueil.
 * L'URL est volontairement donnée sans le paramètre de hash : la route répond
 * aussi bien, et une URL stable évite d'invalider les caches des réseaux sociaux.
 */
const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — Transformation digitale en Côte d'Ivoire`,
};

/**
 * Raccourcit un texte destiné à une meta description : Google tronque l'affichage
 * au-delà d'environ 160 caractères. La coupe tombe sur une frontière de mot, et la
 * ponctuation résiduelle est retirée avant l'ellipse.
 *
 * Utile pour les contenus dont le texte source a une autre fonction — les
 * `excerpt` d'articles, par exemple, sont d'abord écrits pour l'affichage.
 */
export function truncateForMeta(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const body = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
  return `${body.replace(/[\s,;:.–—-]+$/, "")}…`;
}

type BuildMetadataInput = {
  /** Titre de la page, sans le suffixe de marque. */
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  /**
   * Ajoute « | TECHDIFRIK » au titre. À désactiver sur l'accueil, dont le titre
   * porte déjà la marque, sinon le rendu devient « TECHDIFRIK … | TECHDIFRIK ».
   */
  brandSuffix?: boolean;
  /** Visuel de partage spécifique (chemin absolu depuis la racine du site). */
  image?: { url: string; width?: number; height?: number; alt?: string };
  /**
   * Métadonnées d'article, reprises dans les balises `article:*`. Sans elles, un
   * `ogType: "article"` annonce un article sans jamais dire quand il a été publié.
   */
  article?: { publishedTime: string; modifiedTime?: string; section?: string };
};

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  brandSuffix = true,
  image,
  article,
}: BuildMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = brandSuffix ? `${title} | ${siteConfig.name}` : title;
  const ogImage = image ?? DEFAULT_OG_IMAGE;

  const openGraphCommon = {
    url,
    title: fullTitle,
    description,
    siteName: siteConfig.name,
    locale: "fr_CI",
    images: [ogImage],
  };

  const openGraph: Metadata["openGraph"] =
    ogType === "article"
      ? {
          ...openGraphCommon,
          type: "article",
          authors: [siteConfig.name],
          ...(article && {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime ?? article.publishedTime,
            section: article.section,
          }),
        }
      : { ...openGraphCommon, type: "website" };

  return {
    // `absolute` neutralise les templates des layouts parents. Sans lui, un
    // layout intermédiaire qui définit un `title` simple (ex. solutions/) annule
    // le template racine, et ses pages profondes perdent le suffixe de marque.
    title: { absolute: fullTitle },
    description,
    keywords,
    // `types` doit figurer ici et pas seulement dans le layout racine : toute page
    // qui redéclare `alternates` remplace l'objet du parent, et la déclaration du
    // flux disparaîtrait — même mécanisme que pour les images OpenGraph.
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": [{ url: "/rss.xml", title: `${siteConfig.name} — Actualités` }],
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

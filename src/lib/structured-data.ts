import { contactPhones, siteConfig, type Testimonial } from "@/lib/constants";
import type { Article } from "@/lib/articles";

/**
 * Constructeurs de données structurées schema.org.
 *
 * Regroupés ici pour que chaque page se contente de décrire son contenu, et pour
 * garder une seule définition de l'entreprise — dupliquée, elle finirait par
 * diverger d'un schéma à l'autre.
 */

const ORGANIZATION_ID = `${siteConfig.url}#organization`;

/** Transforme un chemin interne en URL absolue, seule forme acceptée en JSON-LD. */
const abs = (path: string) => `${siteConfig.url}${path}`;

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Cocody Riviera Palmeraie, Rue Ministre",
  addressLocality: "Abidjan",
  addressCountry: "CI",
} as const;

/** Éditeur cité par les articles et les produits. */
const PUBLISHER = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: {
    "@type": "ImageObject",
    url: abs("/images/logo_techdifrik.png"),
  },
} as const;

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: abs("/images/logo_techdifrik.png"),
  description: siteConfig.description,
  email: siteConfig.contact.email,
  // schema.org accepte plusieurs valeurs : les deux lignes sont déclarées.
  telephone: contactPhones,
  address: POSTAL_ADDRESS,
  sameAs: [siteConfig.social.linkedin, siteConfig.social.twitter, siteConfig.social.facebook],
};

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.url}#localbusiness`,
  name: siteConfig.name,
  image: abs("/images/logo_techdifrik.png"),
  url: siteConfig.url,
  // schema.org accepte plusieurs valeurs : les deux lignes sont déclarées.
  telephone: contactPhones,
  email: siteConfig.contact.email,
  priceRange: "$$",
  address: POSTAL_ADDRESS,
  areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
};

/**
 * Fil d'Ariane. Le premier élément doit être l'accueil ; le dernier, la page
 * courante. Google s'appuie sur cet ordre pour reconstituer la hiérarchie.
 */
export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/** Article de blog. `headline` est plafonné à 110 caractères, seuil au-delà duquel Google l'ignore. */
export function blogPostingLd(article: Article) {
  const url = abs(`/actualites/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: article.title.slice(0, 110),
    description: article.metaDescription ?? article.excerpt,
    articleSection: article.category,
    datePublished: article.date,
    // Aucune date de révision n'est suivie pour l'instant : reprendre la date de
    // publication vaut mieux qu'omettre le champ, que Google utilise au tri.
    dateModified: article.date,
    inLanguage: "fr-CI",
    isAccessibleForFree: true,
    ...(article.image ? { image: [abs(article.image)] } : {}),
    author: PUBLISHER,
    publisher: PUBLISHER,
  };
}

/** Foire aux questions. Éligible aux résultats enrichis si les réponses sont visibles sur la page. */
export function faqPageLd(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

type SoftwareApplicationInput = {
  name: string;
  description: string;
  path: string;
  /** Catégorie schema.org, par ex. « BusinessApplication » ou « FinanceApplication ». */
  applicationCategory?: string;
  /** Avis à joindre. À ne renseigner que si les témoignages sont visibles sur la page. */
  testimonials?: ReadonlyArray<Testimonial>;
};

/**
 * Logiciel édité par TECHDIFRIK.
 *
 * Aucun champ `offers` n'est produit : les tarifs ne sont pas publics, et inventer
 * un prix pour satisfaire le validateur créerait une donnée fausse. Google se
 * contente d'un avertissement non bloquant.
 */
export function softwareApplicationLd({
  name,
  description,
  path,
  applicationCategory = "BusinessApplication",
  testimonials,
}: SoftwareApplicationInput) {
  const url = abs(path);
  const hasReviews = testimonials && testimonials.length > 0;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name,
    description,
    url,
    applicationCategory,
    operatingSystem: "Web",
    inLanguage: "fr-CI",
    publisher: PUBLISHER,
    provider: PUBLISHER,
    ...(hasReviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: averageRating(testimonials),
            reviewCount: testimonials.length,
            bestRating: 5,
            worstRating: 1,
          },
          review: testimonials.map((testimonial) => ({
            "@type": "Review",
            author: { "@type": "Organization", name: testimonial.company },
            reviewRating: {
              "@type": "Rating",
              ratingValue: testimonial.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody: testimonial.content,
          })),
        }
      : {}),
  };
}

/** Moyenne des notes, arrondie au dixième. */
function averageRating(testimonials: ReadonlyArray<Testimonial>) {
  const total = testimonials.reduce((sum, testimonial) => sum + testimonial.rating, 0);
  return Math.round((total / testimonials.length) * 10) / 10;
}

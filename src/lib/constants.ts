import { siteUrl } from "@/lib/env"

export const siteConfig = {
  name: "TECHDIFRIK",
  description: "Solutions IT innovantes pour la transformation digitale de votre entreprise en Côte d'Ivoire. Développement logiciel, Cloud, Cybersécurité et Conseil.",
  // Surchargeable via NEXT_PUBLIC_SITE_URL — voir src/lib/env.ts pour le détail.
  url: siteUrl,
  contact: {
    email: "info@techdifrik.com",
    // `phone` est la ligne principale : c'est elle que visent les boutons d'appel,
    // où proposer deux numéros n'aurait pas de sens. Le second n'apparaît que là où
    // les coordonnées sont listées.
    phone: "+225 07 79 92 48 06",
    phoneSecondary: "+225 07 16 84 41 12",
    address: "Cocody Riviera Palmeraie, Rue Ministre, non loin de la Pharmacie Rue Ministre — Abidjan, Côte d'Ivoire"
  },
  social: {
    linkedin: "https://www.linkedin.com/company/techdifrik",
    twitter: "https://twitter.com/techdifrik",
    facebook: "https://www.facebook.com/techdifrik"
  }
}

/**
 * Construit un lien d'appel. Les espaces du numéro affiché doivent disparaître de
 * l'URL, faute de quoi certains navigateurs mobiles ne composent pas le numéro.
 */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`

/** Les deux lignes, dans l'ordre d'affichage. */
export const contactPhones = [siteConfig.contact.phone, siteConfig.contact.phoneSecondary]

export const navigation = [
  { name: "Accueil", href: "/" },
  { name: "A propos", href: "/a-propos" },
  { name: "Nos services", href: "/services" },
  { name: "Nos Solutions", href: "/solutions" },
  { name: "Actualités", href: "/actualites" },
  { name: "Contact", href: "/contact" },
]

export const footerNavigation = [
  ...navigation,
  { name: "Témoignages", href: "/temoignages" },
  { name: "Maintenance", href: "/services#maintenance" },
  { name: "Formation", href: "/services#formation" },
]

export const footerServices = [
  { name: "Développement logiciel", href: "/services" },
  { name: "Cloud & Hébergement", href: "/services" },
  { name: "Cybersécurité", href: "/services" },
  { name: "Conseil & Formation", href: "/services" },
  { name: "CertifFNE", href: "/solutions/certiffne" },
  { name: "LOGAFRIK", href: "/solutions/logafrik" },
  { name: "GESTAVI", href: "/solutions/gestavi" },
]

// Témoignages clients CertifFNE — retours d'expérience fournis par TECHDIFRIK.
// Structure miroir du futur schéma Supabase (testimonials) : la migration consistera à
// remplacer cet export par une requête côté serveur filtrant status='approved'.
export type Testimonial = {
  id: string
  company: string
  logo: string
  content: string
  rating: number
  isFeatured: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: "sococi",
    company: "SN SOCOCI",
    logo: "/images/clients/client-1.webp",
    content:
      "En plus de la certification FNE, nous utilisons CertifFNE comme solution complète de facturation. L'outil est simple, intuitif et parfaitement adapté aux exigences fiscales en Côte d'Ivoire. Nous la recommandons fortement aux entreprises souhaitant sécuriser leur processus de certification.",
    rating: 5,
    isFeatured: true,
  },
  {
    id: "fm-transit",
    company: "FM Transit",
    logo: "/images/clients/client-2.webp",
    content:
      "Grâce à CertifFNE, nous avons pu interfacer directement notre ERP avec la plateforme FNE sans modifier notre processus de facturation interne. La certification des factures se fait désormais automatiquement et en temps réel. Nous avons gagné un temps considérable.",
    rating: 5,
    isFeatured: true,
  },
  {
    id: "investiv",
    company: "INVESTIV",
    logo: "/images/clients/client-3.webp",
    content:
      "Nous rencontrions de nombreuses difficultés liées aux rejets et aux erreurs de certification. Depuis l'installation de CertifFNE, ces anomalies ont totalement disparu grâce aux contrôles automatiques intégrés. Nous sommes plus que satisfaits.",
    rating: 5,
    isFeatured: false,
  },
  {
    id: "matelas-dodo",
    company: "Matelas Mousse DODO",
    logo: "/images/clients/client-4.webp",
    content:
      "Nous ne disposions pas d'un ERP complexe. CertifFNE nous a permis de continuer à travailler avec Excel tout en respectant les obligations de la FNE. Une solution simple et efficace.",
    rating: 5,
    isFeatured: false,
  },
  {
    id: "alm-ao",
    company: "ALM Afrique de l'Ouest",
    logo: "/images/clients/client-5.webp",
    content:
      "Nous avions besoin d'une solution capable de gérer efficacement nos factures B2B et B2F en multi-devises, tout en garantissant une conformité totale avec les exigences de la DGI. Grâce à CertifFNE, l'ensemble du processus de certification est désormais automatisé, fiable et sécurisé. Le suivi des stickers, des statuts de certification et des historiques de factures nous offre une visibilité complète sur toutes nos opérations. Aujourd'hui, nos équipes comptables travaillent avec plus de sérénité, de rapidité et d'efficacité. CertifFNE est devenu un véritable outil stratégique pour notre activité.",
    rating: 5,
    isFeatured: false,
  },
  {
    id: "a2p",
    company: "Afrique Phyto Plus",
    logo: "/images/clients/client-6.webp",
    content:
      "Nous avions besoin d'une solution fiable capable de traiter un volume important de factures quotidiennement. CertifFNE répond parfaitement à nos attentes grâce à son excellente stabilité, sa rapidité de traitement et son très bon système de suivi. Depuis sa mise en place, nos opérations sont devenues plus fluides et sécurisées. Nous sommes pleinement satisfaits.",
    rating: 5,
    isFeatured: true,
  },
  {
    id: "acl",
    company: "African Construction Limited",
    logo: "/images/clients/client-7.webp",
    content:
      "Nous gérons plusieurs points de vente et établissements. CertifFNE nous a permis de centraliser la certification FNE tout en gardant une excellente traçabilité des opérations par agence.",
    rating: 5,
    isFeatured: false,
  },
  {
    id: "apc",
    company: "Afrique Protection Culture",
    logo: "/images/clients/client-8.webp",
    content:
      "L'intégration avec Sage 100 a été rapide et très stable. Avant CertifFNE, nos équipes faisaient plusieurs manipulations manuelles. Aujourd'hui, les factures sont certifiées automatiquement dès leur génération.",
    rating: 5,
    isFeatured: false,
  },
]

// Liste des entreprises qui font confiance à TECHDIFRIK (bandeau logos).
// Inclut les clients ayant fourni un témoignage + ceux qui n'en ont pas encore.
export type ClientLogo = {
  id: string
  name: string
  logo: string
}

export const clientLogos: ClientLogo[] = [
  { id: "sococi", name: "SN SOCOCI", logo: "/images/clients/client-1.webp" },
  { id: "fm-transit", name: "FM Transit", logo: "/images/clients/client-2.webp" },
  { id: "investiv", name: "INVESTIV", logo: "/images/clients/client-3.webp" },
  { id: "matelas-dodo", name: "Matelas Mousse DODO", logo: "/images/clients/client-4.webp" },
  { id: "alm-ao", name: "ALM Afrique de l'Ouest", logo: "/images/clients/client-5.webp" },
  { id: "a2p", name: "Afrique Phyto Plus", logo: "/images/clients/client-6.webp" },
  { id: "acl", name: "African Construction Limited", logo: "/images/clients/client-7.webp" },
  { id: "apc", name: "Afrique Protection Culture", logo: "/images/clients/client-8.webp" },
  { id: "mic", name: "MIC", logo: "/images/clients/client-9.webp" },
]

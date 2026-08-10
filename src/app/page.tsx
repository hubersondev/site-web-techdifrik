import type { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { VideoPresentation } from "@/components/sections/video-presentation"
import { ServicesOverview } from "@/components/sections/services-overview"
import { Engagements } from "@/components/sections/engagements"
import { CertifFNEHighlight } from "@/components/sections/certiffne-highlight"
import { ClientsBanner } from "@/components/sections/clients-banner"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "TECHDIFRIK — Transformation digitale en Côte d'Ivoire",
  description: "Solutions IT sur mesure : développement logiciel, cloud, cybersécurité et CertifFNE pour la conformité FNE. Basés à Abidjan, Côte d'Ivoire.",
  path: "/",
  keywords: ["transformation digitale", "IT Côte d'Ivoire", "CertifFNE", "cloud Abidjan", "cybersécurité"],
  // Le titre porte déjà la marque : le suffixe produirait « … | TECHDIFRIK » en double.
  brandSuffix: false,
})

export default function Home() {
  return (
    <>
      <Hero />
      <VideoPresentation />
      <ServicesOverview />
      <Engagements />
      <ClientsBanner />
      <Testimonials showCta ctaHref="/temoignages" />
      <CertifFNEHighlight />
      <CTA />
    </>
  )
}

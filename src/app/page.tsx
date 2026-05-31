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
  description: "Solutions IT pour entreprises : développement logiciel, cloud, cybersécurité, CertifFNE pour la conformité FNE. Basés à Abidjan, nous accompagnons votre transformation digitale.",
  path: "/",
  keywords: ["transformation digitale", "IT Côte d'Ivoire", "CertifFNE", "cloud Abidjan", "cybersécurité"],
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

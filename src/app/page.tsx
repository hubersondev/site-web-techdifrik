import { Hero } from "@/components/sections/hero"
import { VideoPresentation } from "@/components/sections/video-presentation"
import { ServicesOverview } from "@/components/sections/services-overview"
import { Stats } from "@/components/sections/stats"
import { CertifFNEHighlight } from "@/components/sections/certiffne-highlight"
import { CTA } from "@/components/sections/cta"

export default function Home() {
  return (
    <>
      <Hero />
      <VideoPresentation />
      <ServicesOverview />
      <Stats />
      <CertifFNEHighlight />
      <CTA />
    </>
  )
}

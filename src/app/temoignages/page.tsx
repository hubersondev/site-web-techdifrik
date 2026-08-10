import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Quote, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ClientsBanner } from "@/components/sections/clients-banner"
import { Testimonials } from "@/components/sections/testimonials"
import { GridBackground } from "@/components/ui/grid-background"
import { testimonials } from "@/lib/constants"
import { buildMetadata } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd, softwareApplicationLd } from "@/lib/structured-data"

export const metadata: Metadata = buildMetadata({
  title: "Témoignages clients",
  description: "Découvrez les retours d'expérience de nos clients qui utilisent CertifFNE et nos solutions IT pour digitaliser leur entreprise en Côte d'Ivoire.",
  path: "/temoignages",
})

export default function TemoignagesPage() {
  return (
    <div className="min-h-screen">
      {/* Les avis sont rattachés à CertifFNE — le produit dont ils parlent — et posés
          sur cette page parce que Google exige que les avis balisés y soient visibles.
          Un AggregateRating porté par l'organisation elle-même serait ignoré : Google
          écarte les avis qu'une entreprise publie sur sa propre entité. */}
      <JsonLd
        data={[
          softwareApplicationLd({
            name: "CertifFNE",
            description:
              "Solution de certification électronique des factures conforme aux exigences de la DGI de Côte d'Ivoire.",
            path: "/solutions/certiffne",
            applicationCategory: "FinanceApplication",
            testimonials,
          }),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Témoignages clients", path: "/temoignages" },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-28">
        <GridBackground />
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#155A36] rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#155A36]/20 border border-[#155A36]/50 rounded-full px-4 py-2 mb-2">
              <Sparkles className="h-4 w-4 text-[#FF6B00]" />
              <span className="text-[#FF6B00] text-sm font-medium">
                Témoignages clients
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
              Ils nous font{" "}
              <span style={{ color: "#FF6B00" }}>confiance</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 md:text-xl text-justify">
              Des entreprises de tous secteurs ont choisi TECHDIFRIK pour
              accompagner leur conformité fiscale et leur transformation
              digitale. Découvrez leurs retours d&apos;expérience sur notre
              solution CertifFNE.
            </p>
          </div>
        </div>
      </section>

      {/* Bandeau logos */}
      <ClientsBanner
        eyebrow="Nos références"
        title={
          <>
            Des entreprises de <span className="text-[#FF6B00]">tous secteurs</span>
          </>
        }
        subtitle="Industrie, transit, agriculture, BTP, distribution : nos clients couvrent l'ensemble du tissu économique ivoirien."
      />

      {/* Tous les témoignages */}
      <Testimonials
        items={testimonials}
        eyebrow="Retours d'expérience"
        title={
          <>
            Ce que disent nos <span className="text-[#FF6B00]">clients</span>
          </>
        }
        subtitle="Des retours d'expérience concrets sur notre solution de certification électronique des factures CertifFNE."
      />

      {/* Citation mise en avant */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto text-center">
            <Quote className="h-12 w-12 text-[#FF6B00] mx-auto mb-6" />
            <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-8 text-justify md:text-center">
              « CertifFNE est devenu un véritable outil stratégique pour notre
              activité. »
            </p>
            <p className="text-gray-400">
              — ALM Afrique de l&apos;Ouest, client CertifFNE
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-gradient-to-br from-[#155A36] to-[#0a1628] rounded-3xl px-8 py-16 text-center text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Rejoignez nos clients
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 text-justify md:text-center">
                Vous aussi, sécurisez votre conformité FNE et automatisez la
                certification de vos factures avec TECHDIFRIK.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[#FF6B00] hover:bg-[#FF6B00]/90"
                  asChild
                >
                  <Link href="/contact">
                    Demander une démo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/solutions/certiffne">
                    Découvrir CertifFNE
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

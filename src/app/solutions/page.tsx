"use client"

import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  FileCheck,
  ShoppingCart,
  Building2,
  Truck,
  Bird,
  GraduationCap,
  Stethoscope,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"
import { GridBackground } from "@/components/ui/grid-background"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"

const solutions = [
  {
    id: "certiffne",
    icon: FileCheck,
    title: "CertifFNE",
    description: "Solution de certification électronique des factures conforme aux exigences de la DGI",
    features: [
      "Certification automatique des factures",
      "Interface avec tous les logiciels de facturation",
      "Conformité 100% DGI",
      "Tableau de bord de suivi en temps réel"
    ],
    color: "bg-[#155A36]",
    href: "/solutions/certiffne",
    badge: "Populaire" as const
  },
  {
    id: "logafrik",
    icon: Truck,
    title: "LOGAFRIK",
    description: "Logiciel de gestion de transport et de fret conçu pour les opérateurs de camions et conteneurs",
    features: [
      "Suivi en temps réel des camions et conteneurs",
      "Gestion des chauffeurs, missions et tournées",
      "Bons de livraison et documents de transport numérisés",
      "Facturation et reporting de flotte"
    ],
    color: "bg-[#FF6B00]",
    href: "/solutions/logafrik",
    badge: "Produit TECHDIFRIK" as const
  },
  {
    id: "gestavi",
    icon: Bird,
    title: "GESTAVI",
    description: "Logiciel de gestion complet pour fermes avicoles : élevage, production et performance",
    features: [
      "Suivi des cycles d'élevage et lots de volailles",
      "Gestion de l'alimentation et du stock",
      "Suivi sanitaire et plan de vaccination",
      "Production, mortalité et reporting de rentabilité"
    ],
    color: "bg-amber-600",
    href: "/solutions/gestavi",
    badge: "Produit TECHDIFRIK" as const
  }
]

const sectors = [
  {
    icon: Building2,
    title: "Entreprises",
    description: "TPE, PME et grandes entreprises"
  },
  {
    icon: ShoppingCart,
    title: "Commerce",
    description: "Distribution et retail"
  },
  {
    icon: Truck,
    title: "Logistique",
    description: "Transport et supply chain"
  },
  {
    icon: GraduationCap,
    title: "Éducation",
    description: "Écoles et universités"
  },
  {
    icon: Stethoscope,
    title: "Santé",
    description: "Cliniques et pharmacies"
  }
]

export default function SolutionsPage() {
  return (
    <div className="min-h-screen">
      {/* Posé sur la page et non sur solutions/layout.tsx : le layout couvrirait aussi
          les pages produits, qui déclarent déjà leur propre fil d'Ariane. */}
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Nos solutions", path: "/solutions" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Nos <span style={{ color: '#FF6B00' }}>Solutions</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                Nos produits logiciels développés en interne pour répondre aux enjeux
                concrets des entreprises africaines. Pour des projets sur mesure,{" "}
                <Link href="/services" className="text-[#FF6B00] hover:underline">
                  découvrez nos services
                </Link>.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card id={solution.id} className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 overflow-hidden scroll-mt-24">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className={`h-14 w-14 rounded-xl ${solution.color} flex items-center justify-center mb-4 shrink-0`}>
                        <solution.icon className="h-7 w-7 text-white" />
                      </div>
                      {solution.badge && (
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                            solution.badge === "Populaire"
                              ? "bg-[#FF6B00] text-white"
                              : "bg-[#155A36]/10 text-[#155A36] border border-[#155A36]/20"
                          }`}
                        >
                          {solution.badge}
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-2xl">{solution.title}</CardTitle>
                    <CardDescription className="text-base">{solution.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {solution.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-muted-foreground">
                          <CheckCircle className="h-5 w-5 text-[#155A36] shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-[#155A36] hover:bg-[#155A36]/90" asChild>
                      <Link href={solution.href}>
                        En savoir plus
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Secteurs d&apos;activité
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nos solutions s&apos;adaptent à tous les secteurs d&apos;activité
            </p>
          </motion.div>

          <div className="grid gap-6 grid-cols-2 md:grid-cols-5">
            {sectors.map((sector, index) => (
              <motion.div
                key={sector.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="h-16 w-16 rounded-full bg-[#155A36]/10 flex items-center justify-center mx-auto mb-4">
                  <sector.icon className="h-8 w-8 text-[#155A36]" />
                </div>
                <h3 className="font-semibold">{sector.title}</h3>
                <p className="text-sm text-muted-foreground">{sector.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
              Vous avez un projet sur mesure ?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Au-delà de nos produits, nous concevons aussi des solutions logicielles
              personnalisées : ERP, e-commerce, applications mobiles et plus encore.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                <Link href="/services">
                  Découvrir nos services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-[#0a1628]" asChild>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  Parler à un expert
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

"use client"

import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  FileCheck,
  MonitorSmartphone,
  ShoppingCart,
  Building2,
  Truck,
  GraduationCap,
  Stethoscope,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"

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
    href: "/solutions/certiffne"
  },
  {
    id: "erp",
    icon: Building2,
    title: "ERP sur mesure",
    description: "Système de gestion intégré adapté aux besoins spécifiques de votre entreprise",
    features: [
      "Gestion commerciale complète",
      "Comptabilité intégrée",
      "Gestion des stocks",
      "Reporting avancé"
    ],
    color: "bg-[#FF6B00]",
    href: "/contact"
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Plateforme de vente en ligne performante et sécurisée",
    features: [
      "Boutique en ligne personnalisée",
      "Paiement mobile (Orange Money, MTN, Wave)",
      "Gestion des commandes",
      "Application mobile incluse"
    ],
    color: "bg-purple-600",
    href: "/contact"
  },
  {
    id: "mobile",
    icon: MonitorSmartphone,
    title: "Applications mobiles",
    description: "Développement d'applications iOS et Android sur mesure",
    features: [
      "Applications natives et hybrides",
      "Design UX/UI moderne",
      "Intégration API",
      "Maintenance et support"
    ],
    color: "bg-blue-600",
    href: "/contact"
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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#155A36 1px, transparent 1px), linear-gradient(90deg, #155A36 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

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
                Des solutions technologiques innovantes et adaptées aux besoins
                des entreprises africaines pour accélérer leur croissance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className={`h-14 w-14 rounded-xl ${solution.color} flex items-center justify-center mb-4`}>
                        <solution.icon className="h-7 w-7 text-white" />
                      </div>
                      {solution.id === "certiffne" && (
                        <span className="bg-[#FF6B00] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          Populaire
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
              Secteurs d'activité
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nos solutions s'adaptent à tous les secteurs d'activité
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
              Besoin d'une solution personnalisée ?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Notre équipe d'experts est à votre écoute pour concevoir
              la solution adaptée à vos besoins spécifiques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#0a1628]" asChild>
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

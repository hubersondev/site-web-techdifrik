"use client"

import Link from "next/link"
import {
  ArrowRight,
  MapPin,
  Truck,
  Users,
  FileText,
  BarChart3,
  Wrench,
  Building2,
  Package,
  Container,
  Play,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"
import { GridBackground } from "@/components/ui/grid-background"
import { RelatedSolutions } from "@/components/sections/related-solutions"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd, faqPageLd, softwareApplicationLd } from "@/lib/structured-data"

const features = [
  {
    icon: MapPin,
    title: "Suivi GPS temps réel",
    description: "Localisez vos camions et conteneurs à tout moment, anticipez les retards et rassurez vos clients"
  },
  {
    icon: Users,
    title: "Gestion des chauffeurs",
    description: "Planning, missions, licences, repos : pilotez vos équipes terrain depuis une seule interface"
  },
  {
    icon: FileText,
    title: "Bons de livraison numériques",
    description: "Lettre de voiture, BL, déclarations : signature électronique et archivage automatique"
  },
  {
    icon: BarChart3,
    title: "Tableau de bord flotte",
    description: "Kilométrage, consommation, ponctualité : pilotez la performance de votre flotte au quotidien"
  },
  {
    icon: Wrench,
    title: "Maintenance préventive",
    description: "Alertes automatiques sur les révisions, pneus, vidanges pour éviter les pannes coûteuses"
  },
  {
    icon: Container,
    title: "Suivi conteneurs",
    description: "Numéros, scellés, étapes douanières : visibilité complète sur chaque conteneur en transit"
  }
]

const steps = [
  {
    number: "01",
    title: "Audit de votre activité",
    description: "Nous étudions votre flotte, vos clients, vos itinéraires et vos contraintes pour adapter LOGAFRIK à votre réalité"
  },
  {
    number: "02",
    title: "Paramétrage & équipement",
    description: "Configuration du logiciel, installation des boîtiers GPS dans les véhicules et formation des administrateurs"
  },
  {
    number: "03",
    title: "Onboarding des chauffeurs",
    description: "Application mobile sur smartphone des chauffeurs, formation aux nouveaux workflows et accompagnement terrain"
  },
  {
    number: "04",
    title: "Mise en production & support",
    description: "Démarrage opérationnel avec un support technique réactif pendant les premières semaines d'utilisation"
  }
]

const profiles = [
  {
    icon: Truck,
    title: "Transporteurs routiers",
    description: "Sociétés de transport de marchandises générales et frigorifiques"
  },
  {
    icon: Container,
    title: "Opérateurs portuaires",
    description: "Transit de conteneurs depuis le Port d'Abidjan et San-Pédro"
  },
  {
    icon: Package,
    title: "Logisticiens",
    description: "Prestataires logistiques 3PL gérant entreposage et distribution"
  },
  {
    icon: Building2,
    title: "Flottes en propre",
    description: "Industriels et distributeurs qui exploitent leur propre flotte"
  }
]

const faqs = [
  {
    question: "LOGAFRIK fonctionne-t-il sans connexion internet permanente ?",
    answer: "Oui. L'application mobile chauffeur enregistre les positions et bons de livraison en local et synchronise dès que la connexion revient. Indispensable sur les longs trajets et zones rurales."
  },
  {
    question: "Quel matériel GPS est nécessaire ?",
    answer: "Nous fournissons et installons des boîtiers GPS compatibles avec tous les types de véhicules (camions porteurs, tracteurs, semi-remorques). Le coût du matériel est intégré au devis."
  },
  {
    question: "Combien de camions au minimum pour utiliser LOGAFRIK ?",
    answer: "LOGAFRIK est rentable dès 5 véhicules. Nos formules s'adaptent aux flottes de 5 à plus de 500 camions, avec une tarification dégressive par volume."
  },
  {
    question: "Peut-on intégrer LOGAFRIK à notre logiciel de comptabilité ?",
    answer: "Oui. LOGAFRIK exporte les données de facturation et de paie au format standard. Nous proposons aussi des connecteurs natifs pour Sage, Odoo et autres logiciels comptables courants en Côte d'Ivoire."
  },
  {
    question: "Les chauffeurs ont-ils besoin d'un smartphone professionnel ?",
    answer: "L'application fonctionne sur tout smartphone Android (5.0+) ou iOS récent. La plupart de nos clients équipent leurs chauffeurs avec des téléphones Android d'entrée de gamme, ce qui reste très abordable."
  }
]

export default function LogafrikPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={[
          softwareApplicationLd({
            name: "LOGAFRIK",
            description:
              "Logiciel de gestion de transport et de fret : suivi GPS de flotte, gestion des chauffeurs, bons de livraison numériques et reporting.",
            path: "/solutions/logafrik",
          }),
          faqPageLd(faqs),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Nos solutions", path: "/solutions" },
            { name: "LOGAFRIK", path: "/solutions/logafrik" },
          ]),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        <div className="absolute top-20 right-20 w-96 h-96 bg-[#FF6B00] rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#155A36] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-4 py-2 mb-6">
                <Truck className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-[#FF6B00] text-sm font-medium">Gestion de transport et fret</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                LOG<span className="text-[#FF6B00]">AFRIK</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                Le logiciel tout-en-un pour piloter votre flotte de camions et vos conteneurs.
                Conçu pour les opérateurs de transport en Côte d&apos;Ivoire et en Afrique de l&apos;Ouest.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                  <Link href="/contact">
                    Demander une démo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-[#0a1628]" asChild>
                  <Link href="#video">
                    <Play className="mr-2 h-4 w-4" />
                    Voir la vidéo
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Découvrez <span className="text-[#FF6B00]">LOGAFRIK</span> en action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Visionnez une démonstration de notre solution de gestion de flotte et de fret
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative aspect-video bg-gradient-to-br from-[#0a1628] to-[#FF6B00] rounded-2xl overflow-hidden border-4 border-[#FF6B00]/30 shadow-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="h-20 w-20 rounded-full bg-[#FF6B00] flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Play className="h-10 w-10 text-white ml-1" />
                </div>
                <p className="text-xl font-semibold mb-2">Vidéo de présentation LOGAFRIK</p>
                <p className="text-gray-300 text-sm">Cliquez pour lancer la vidéo</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { label: "Temps réel", value: "GPS" },
                { label: "Camions / flotte", value: "5 à 500+" },
                { label: "Mobile chauffeur", value: "iOS & Android" }
              ].map((item) => (
                <div key={item.label} className="text-center p-4 bg-white rounded-xl border-2 border-gray-100">
                  <p className="text-2xl font-bold text-[#FF6B00]">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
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
              Pourquoi choisir <span className="text-[#FF6B00]">LOGAFRIK</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une solution complète pensée pour les transporteurs africains
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#FF6B00]/50 group">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-xl bg-[#FF6B00] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-[#FF6B00] transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Pour <span className="text-[#FF6B00]">qui</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              LOGAFRIK s&apos;adresse à tous les acteurs du transport et de la logistique
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profiles.map((profile, index) => (
              <motion.div
                key={profile.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white rounded-2xl p-6 border-2 hover:border-[#FF6B00]/40 transition-colors"
              >
                <div className="h-16 w-16 rounded-full bg-[#FF6B00]/10 flex items-center justify-center mx-auto mb-4">
                  <profile.icon className="h-8 w-8 text-[#FF6B00]" />
                </div>
                <h3 className="font-semibold mb-2">{profile.title}</h3>
                <p className="text-sm text-muted-foreground">{profile.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="fonctionnement" className="py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Un déploiement maîtrisé en 4 étapes
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 h-full hover:bg-white/10 transition-colors">
                  <span className="text-5xl font-bold text-[#FF6B00]/30">{step.number}</span>
                  <h3 className="font-semibold text-lg mt-4 mb-2 text-white">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-[#FF6B00]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Questions fréquentes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tout ce que vous devez savoir sur LOGAFRIK
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-2 rounded-lg mb-4 px-4 bg-white">
                  <AccordionTrigger className="text-left hover:text-[#FF6B00]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <RelatedSolutions
        currentSlug="logafrik"
        title="Nos autres solutions"
        subtitle="D'autres logiciels métier édités par TECHDIFRIK."
      />

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-[#FF6B00] to-[#0a1628] rounded-3xl px-8 py-16 text-center text-white overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full filter blur-[100px] opacity-20" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <Truck className="h-16 w-16 text-white mx-auto" />
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Prêt à digitaliser votre flotte ?
              </h2>
              <p className="text-lg text-white/90">
                Contactez-nous pour une démonstration personnalisée de LOGAFRIK
                et un devis adapté à la taille de votre activité.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-white text-[#FF6B00] hover:bg-white/90" asChild>
                  <Link href="/contact">
                    Demander une démo gratuite
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-[#FF6B00]" asChild>
                  <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Parler à un expert
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

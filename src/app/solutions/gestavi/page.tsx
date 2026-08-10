"use client"

import Link from "next/link"
import {
  ArrowRight,
  Bird,
  Egg,
  Wheat,
  Syringe,
  TrendingUp,
  Calendar,
  Boxes,
  Sprout,
  Play,
  Phone,
  HeartPulse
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
    icon: Calendar,
    title: "Suivi des cycles d'élevage",
    description: "Pilotez chaque lot de volailles de l'arrivée des poussins jusqu'à la sortie : durée, performance, traçabilité complète"
  },
  {
    icon: Wheat,
    title: "Gestion de l'alimentation",
    description: "Suivi des consommations, stocks de provende et indice de consommation pour optimiser vos coûts d'aliment"
  },
  {
    icon: Syringe,
    title: "Suivi sanitaire & vaccinations",
    description: "Plan de vaccination automatisé, alertes sur les rappels, historique vétérinaire de chaque lot"
  },
  {
    icon: HeartPulse,
    title: "Mortalité & santé",
    description: "Enregistrement quotidien des mortalités, taux de mortalité par lot et alertes en cas d'anomalie"
  },
  {
    icon: Egg,
    title: "Production & ventes",
    description: "Suivi quotidien de la ponte ou des poids, gestion des ventes et facturation simplifiée"
  },
  {
    icon: TrendingUp,
    title: "Reporting de rentabilité",
    description: "Coût de revient par lot, marge brute, indicateurs zootechniques : pilotez votre exploitation avec des chiffres fiables"
  }
]

const steps = [
  {
    number: "01",
    title: "Audit de votre exploitation",
    description: "Visite de votre ferme, recensement des bâtiments, lots en cours et besoins spécifiques (poulets de chair, pondeuses, ou les deux)"
  },
  {
    number: "02",
    title: "Paramétrage du logiciel",
    description: "Création de vos bâtiments, lots et plans de vaccination dans GESTAVI selon vos pratiques d'élevage"
  },
  {
    number: "03",
    title: "Formation des équipes",
    description: "Formation des ouvriers, techniciens et gérants à la saisie quotidienne via interface web et mobile"
  },
  {
    number: "04",
    title: "Suivi & accompagnement",
    description: "Support continu, analyses mensuelles de vos performances et conseils zootechniques pour progresser"
  }
]

const profiles = [
  {
    icon: Bird,
    title: "Poulets de chair",
    description: "Bandes de chair de quelques milliers à plusieurs dizaines de milliers de sujets"
  },
  {
    icon: Egg,
    title: "Pondeuses",
    description: "Élevages de poules pondeuses pour la production d'œufs de consommation"
  },
  {
    icon: Boxes,
    title: "Multi-bâtiments",
    description: "Exploitations avec plusieurs bâtiments et lots en parallèle"
  },
  {
    icon: Sprout,
    title: "Coopératives",
    description: "Groupements d'éleveurs souhaitant uniformiser leurs pratiques et leur reporting"
  }
]

const faqs = [
  {
    question: "GESTAVI fonctionne-t-il sur le terrain, sans bureau ?",
    answer: "Oui. L'application mobile permet à vos ouvriers et techniciens d'enregistrer la pesée, la mortalité, les distributions d'aliment et les vaccinations directement depuis le bâtiment, même sans connexion. La synchronisation se fait dès que le réseau est disponible."
  },
  {
    question: "Faut-il du matériel particulier pour démarrer ?",
    answer: "Non. GESTAVI fonctionne sur un simple smartphone Android ou un ordinateur. Pour les fermes qui le souhaitent, nous proposons en option des balances connectées et capteurs de température/humidité, mais ce n'est pas un prérequis."
  },
  {
    question: "Mes données restent-elles confidentielles ?",
    answer: "Vos données sont hébergées sur des serveurs sécurisés et restent votre propriété exclusive. Aucune donnée n'est partagée avec d'autres éleveurs, même au sein d'une coopérative, sans votre accord explicite."
  },
  {
    question: "Combien de temps faut-il pour être opérationnel ?",
    answer: "Une ferme classique est opérationnelle en 1 à 2 semaines : audit, paramétrage et formation incluse. Pour les exploitations multi-sites ou les coopératives, le déploiement prend généralement 3 à 4 semaines."
  },
  {
    question: "GESTAVI gère-t-il aussi les autres élevages (porcs, lapins...) ?",
    answer: "GESTAVI est actuellement spécialisé dans l'aviculture (poulets de chair et pondeuses). Si vous avez d'autres activités d'élevage, contactez-nous : nous pouvons étudier un développement spécifique adapté à vos besoins."
  }
]

export default function GestaviPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={[
          softwareApplicationLd({
            name: "GESTAVI",
            description:
              "Logiciel de gestion de ferme avicole : suivi des cycles d'élevage, alimentation, vaccinations, production et rentabilité.",
            path: "/solutions/gestavi",
          }),
          faqPageLd(faqs),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Nos solutions", path: "/solutions" },
            { name: "GESTAVI", path: "/solutions/gestavi" },
          ]),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        <div className="absolute top-20 right-20 w-96 h-96 bg-amber-600 rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#155A36] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/50 rounded-full px-4 py-2 mb-6">
                <Bird className="h-4 w-4 text-amber-400" />
                <span className="text-amber-400 text-sm font-medium">Gestion de ferme avicole</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                GEST<span className="text-amber-400">AVI</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                Le logiciel pour piloter votre ferme avicole : cycles d&apos;élevage, alimentation,
                suivi sanitaire, production et rentabilité, tout dans une seule plateforme.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white" asChild>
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
              Découvrez <span className="text-amber-600">GESTAVI</span> en action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Visionnez une démonstration de notre logiciel de gestion avicole
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative aspect-video bg-gradient-to-br from-[#0a1628] to-amber-700 rounded-2xl overflow-hidden border-4 border-amber-600/30 shadow-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="h-20 w-20 rounded-full bg-amber-600 flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Play className="h-10 w-10 text-white ml-1" />
                </div>
                <p className="text-xl font-semibold mb-2">Vidéo de présentation GESTAVI</p>
                <p className="text-gray-300 text-sm">Cliquez pour lancer la vidéo</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { label: "Chair & ponte", value: "2-en-1" },
                { label: "Lots simultanés", value: "Illimités" },
                { label: "Saisie", value: "Mobile + web" }
              ].map((item) => (
                <div key={item.label} className="text-center p-4 bg-white rounded-xl border-2 border-gray-100">
                  <p className="text-2xl font-bold text-amber-600">{item.value}</p>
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
              Pourquoi choisir <span className="text-amber-600">GESTAVI</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une solution conçue par et pour les aviculteurs africains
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
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-amber-500/50 group">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-xl bg-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-amber-600 transition-colors">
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
              Pour <span className="text-amber-600">qui</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              GESTAVI s&apos;adapte à tous les profils d&apos;éleveurs avicoles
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
                className="text-center bg-white rounded-2xl p-6 border-2 hover:border-amber-500/40 transition-colors"
              >
                <div className="h-16 w-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                  <profile.icon className="h-8 w-8 text-amber-600" />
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
              Un déploiement progressif en 4 étapes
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
                  <span className="text-5xl font-bold text-amber-500/40">{step.number}</span>
                  <h3 className="font-semibold text-lg mt-4 mb-2 text-white">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-amber-500" />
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
              Tout ce que vous devez savoir sur GESTAVI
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
                  <AccordionTrigger className="text-left hover:text-amber-600">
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
        currentSlug="gestavi"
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
            className="bg-gradient-to-br from-amber-600 to-[#0a1628] rounded-3xl px-8 py-16 text-center text-white overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full filter blur-[100px] opacity-20" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <Bird className="h-16 w-16 text-white mx-auto" />
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Prêt à professionnaliser votre ferme ?
              </h2>
              <p className="text-lg text-white/90">
                Contactez-nous pour une démonstration de GESTAVI
                et un devis adapté à la taille de votre exploitation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-white text-amber-700 hover:bg-white/90" asChild>
                  <Link href="/contact">
                    Demander une démo gratuite
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-amber-700" asChild>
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

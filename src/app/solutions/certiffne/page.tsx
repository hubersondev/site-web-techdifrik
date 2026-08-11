"use client"

import Link from "next/link"
import {
  ArrowRight,
  Shield,
  Zap,
  RefreshCw,
  FileCheck,
  Clock,
  HeadphonesIcon,
  Building2,
  ArrowDownToLine,
  Play,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { siteConfig, testimonials } from "@/lib/constants"
import { GridBackground } from "@/components/ui/grid-background"
import { RelatedSolutions } from "@/components/sections/related-solutions"
import { Testimonials } from "@/components/sections/testimonials"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd, faqPageLd, softwareApplicationLd } from "@/lib/structured-data"

const features = [
  {
    icon: Shield,
    title: "Conformité totale DGI",
    description: "Respect de toutes les exigences réglementaires de la Direction Générale des Impôts de Côte d'Ivoire"
  },
  {
    icon: Zap,
    title: "Intégration rapide",
    description: "Connectez votre logiciel de facturation en quelques heures seulement"
  },
  {
    icon: RefreshCw,
    title: "Synchronisation automatique",
    description: "Envoi automatique et en temps réel de vos factures vers la plateforme FNE"
  },
  {
    icon: FileCheck,
    title: "Certification des factures",
    description: "Chaque facture reçoit un numéro unique de certification conforme"
  },
  {
    icon: Clock,
    title: "Disponibilité 24/7",
    description: "Service disponible à tout moment pour ne jamais bloquer votre activité"
  },
  {
    icon: HeadphonesIcon,
    title: "Support dédié",
    description: "Une équipe technique à votre écoute pour répondre à toutes vos questions"
  }
]

const steps = [
  {
    number: "01",
    title: "Analyse de votre système",
    description: "Nous analysons votre logiciel de facturation actuel et définissons la meilleure stratégie d'intégration"
  },
  {
    number: "02",
    title: "Configuration & Intégration",
    description: "Notre équipe configure CertifFNE et l'intègre à votre système de facturation existant"
  },
  {
    number: "03",
    title: "Tests & Validation",
    description: "Nous effectuons des tests complets pour garantir le bon fonctionnement de l'interface"
  },
  {
    number: "04",
    title: "Formation & Mise en production",
    description: "Formation de vos équipes et mise en production avec suivi pendant les premiers jours"
  }
]

const faqs = [
  {
    question: "Qu'est-ce que la plateforme FNE ?",
    answer: "FNE (Factures Normalisées Électroniques) est la plateforme de la DGI de Côte d'Ivoire qui permet la dématérialisation et la certification des factures. Toutes les entreprises doivent transmettre leurs factures via cette plateforme pour être en conformité fiscale."
  },
  {
    question: "CertifFNE est-il compatible avec mon logiciel de facturation ?",
    answer: "CertifFNE est conçu pour s'intégrer avec la majorité des logiciels de facturation du marché (Sage, SAP, Odoo, etc.). Notre équipe technique évalue la compatibilité lors de l'analyse initiale et propose des solutions adaptées."
  },
  {
    question: "Combien de temps prend l'intégration ?",
    answer: "Le délai d'intégration varie selon la complexité de votre système existant. En général, une intégration standard prend entre 1 et 2 semaines, incluant les tests et la formation."
  },
  {
    question: "Que se passe-t-il en cas de panne du service ?",
    answer: "CertifFNE dispose d'une infrastructure redondante garantissant une disponibilité de 99.9%. En cas d'incident, notre équipe de support intervient immédiatement et un système de mise en file d'attente garantit qu'aucune facture n'est perdue."
  },
  {
    question: "Proposez-vous un accompagnement après l'installation ?",
    answer: "Oui, nous proposons un support technique continu, des mises à jour régulières pour suivre les évolutions réglementaires, et un accompagnement personnalisé pour toutes vos questions."
  }
]

export default function CertifFNEPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={[
          softwareApplicationLd({
            name: "CertifFNE",
            description:
              "Interface entre les logiciels de facturation et la plateforme FNE de la DGI de Côte d'Ivoire, pour la certification électronique des factures.",
            path: "/solutions/certiffne",
            applicationCategory: "FinanceApplication",
            // Les avis sont affichés plus bas dans la page, condition posée par Google
            // pour qu'un AggregateRating soit pris en compte.
            testimonials,
          }),
          faqPageLd(faqs),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Nos solutions", path: "/solutions" },
            { name: "CertifFNE", path: "/solutions/certiffne" },
          ]),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        {/* Gradient orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#155A36] rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-4 py-2 mb-6">
                <FileCheck className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-[#FF6B00] text-sm font-medium">Solution de conformité fiscale</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Certif<span className="text-[#FF6B00]">FNE</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                L&apos;interface entre vos logiciels de facturation et la plateforme FNE de la DGI.
                Simplifiez votre conformité fiscale en Côte d&apos;Ivoire.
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
              Découvrez <span className="text-[#155A36]">CertifFNE</span> en action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Regardez notre vidéo de présentation pour comprendre comment CertifFNE simplifie votre conformité fiscale
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative aspect-video bg-gradient-to-br from-[#0a1628] to-[#155A36] rounded-2xl overflow-hidden border-4 border-[#155A36]/30 shadow-2xl">
              <video
                src="/videos/video_certiffne.mp4"
                poster="/images/videos/poster-certiffne.webp"
                className="absolute inset-0 w-full h-full object-contain bg-[#0a1628]"
                controls
                playsInline
                preload="none"
              >
                Votre navigateur ne prend pas en charge la lecture vidéo.
              </video>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { label: "Durée", value: "1 min 16" },
                { label: "Certification", value: "100% DGI" },
                { label: "Intégration", value: "Tous logiciels" }
              ].map((item) => (
                <div key={item.label} className="text-center p-4 bg-white rounded-xl border-2 border-gray-100">
                  <p className="text-2xl font-bold text-[#155A36]">{item.value}</p>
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
              Pourquoi choisir <span className="text-[#FF6B00]">CertifFNE</span> ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une solution complète pour automatiser votre conformité fiscale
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
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-xl bg-[#155A36] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-[#155A36] transition-colors">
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
              Un processus simple en 4 étapes pour être en conformité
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

          {/* Process Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-center mb-8 text-white">Flux de certification</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex flex-col items-center text-center p-4">
                <div className="h-16 w-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
                  <Building2 className="h-8 w-8 text-blue-400" />
                </div>
                <p className="font-medium text-white">Votre entreprise</p>
                <p className="text-sm text-gray-400">Création de facture</p>
              </div>

              <ArrowDownToLine className="h-8 w-8 text-[#FF6B00] rotate-0 md:-rotate-90" />

              <div className="flex flex-col items-center text-center p-4">
                <div className="h-16 w-16 rounded-full bg-[#155A36]/30 flex items-center justify-center mb-3 border-2 border-[#155A36]">
                  <FileCheck className="h-8 w-8 text-[#155A36]" />
                </div>
                <p className="font-medium text-[#FF6B00]">CertifFNE</p>
                <p className="text-sm text-gray-400">Certification automatique</p>
              </div>

              <ArrowDownToLine className="h-8 w-8 text-[#FF6B00] rotate-0 md:-rotate-90" />

              <div className="flex flex-col items-center text-center p-4">
                <div className="h-16 w-16 rounded-full bg-[#FF6B00]/20 flex items-center justify-center mb-3">
                  <Shield className="h-8 w-8 text-[#FF6B00]" />
                </div>
                <p className="font-medium text-white">Plateforme FNE</p>
                <p className="text-sm text-gray-400">Validation DGI</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Témoignages — les 8 avis, et non les seuls mis en avant : le schéma
          SoftwareApplication ci-dessus déclare le même @id que /temoignages, donc les
          deux pages doivent porter le même AggregateRating. Deux moyennes divergentes
          pour une même entité seraient des données contradictoires aux yeux de Google,
          et les avis balisés doivent rester visibles sur la page qui les déclare. */}
      <Testimonials
        items={testimonials}
        eyebrow="Ils utilisent CertifFNE"
        title={
          <>
            Déjà adopté par des entreprises{" "}
            <span className="text-[#FF6B00]">ivoiriennes</span>
          </>
        }
        subtitle="Industrie, transit, agriculture, BTP, distribution : retours d'expérience sur notre solution de certification électronique des factures."
        background="light"
        showCta
        ctaHref="/temoignages"
        ctaLabel="Voir tous les témoignages"
      />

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
              Tout ce que vous devez savoir sur CertifFNE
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
                  <AccordionTrigger className="text-left hover:text-[#155A36]">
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
        currentSlug="certiffne"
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
            className="bg-gradient-to-br from-[#155A36] to-[#0a1628] rounded-3xl px-8 py-16 text-center text-white overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-20" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <FileCheck className="h-16 w-16 text-[#FF6B00] mx-auto" />
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Prêt à simplifier votre conformité fiscale ?
              </h2>
              <p className="text-lg text-white/80">
                Contactez-nous pour une démonstration personnalisée de CertifFNE
                et découvrez comment nous pouvons vous aider.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                  <Link href="/contact">
                    Demander une démo gratuite
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-[#155A36]" asChild>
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

"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Shield,
  CheckCircle,
  Lightbulb,
  Handshake,
  Rocket,
  Clock,
  Database,
  GraduationCap,
  Headphones
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { GridBackground } from "@/components/ui/grid-background"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Nous adoptons les dernières technologies pour offrir des solutions modernes et performantes"
  },
  {
    icon: Shield,
    title: "Sécurité",
    description: "La protection de vos données et systèmes est au cœur de toutes nos solutions"
  },
  {
    icon: Award,
    title: "Qualité",
    description: "Nous visons l'excellence dans chaque projet pour dépasser vos attentes"
  },
  {
    icon: Handshake,
    title: "Confiance",
    description: "Un partenariat durable basé sur la transparence et l'engagement"
  }
]

const expertise = [
  "Conception de systèmes informatiques",
  "Solutions logicielles sur mesure",
  "Intégration de services cloud",
  "Cybersécurité & protection des données",
  "Conseil stratégique IT",
  "Transformation digitale"
]

const commitments = [
  {
    icon: Shield,
    title: "Confidentialité",
    description: "Accord de confidentialité signé avant toute mission et politique stricte de protection de vos données"
  },
  {
    icon: Clock,
    title: "Réactivité",
    description: "Réponse garantie sous 24h ouvrées et suivi régulier de l'avancement de votre projet"
  },
  {
    icon: Database,
    title: "Vos données vous appartiennent",
    description: "Les données traitées par nos solutions restent votre propriété exclusive et sont restituables à tout moment dans un format standard"
  },
  {
    icon: GraduationCap,
    title: "Transfert de compétences",
    description: "Formation de vos équipes et documentation complète livrées avec chaque solution"
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Astreinte technique disponible en continu pour les incidents critiques en production"
  },
  {
    icon: CheckCircle,
    title: "Garantie qualité",
    description: "Tests automatisés, revue de code et recette validée avant chaque mise en production"
  }
]

export default function AProposPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "À propos", path: "/a-propos" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        {/* Gradient orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#155A36] rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-4 py-2 mb-6">
                <Users className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-[#FF6B00] text-sm font-medium">Qui sommes-nous ?</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                À propos de <span style={{ color: '#FF6B00' }}>TECHDIFRIK</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl max-w-3xl mx-auto">
                Votre partenaire de confiance pour une transformation digitale réussie
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                La technologie au service de votre <span className="text-[#155A36]">performance</span>
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground text-justify">
                <p>
                  Chez <strong className="text-[#155A36]">TECHDIFRIK</strong>, nous croyons que la technologie
                  est un levier puissant de performance et de croissance. Notre mission est d'accompagner
                  les entreprises, organisations et institutions dans leur transformation digitale en leur
                  offrant des solutions IT innovantes, fiables et évolutives.
                </p>
                <p>
                  De la conception de systèmes informatiques à la mise en place de solutions logicielles
                  sur mesure, en passant par l'intégration de services cloud, la cybersécurité et le
                  conseil stratégique, nous mettons l'expertise et l'innovation au service de vos ambitions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#0a1628] to-[#155A36]/50 rounded-3xl p-8 border border-[#155A36]/30">
                <h3 className="text-white text-xl font-bold mb-6">Notre expertise</h3>
                <ul className="space-y-4">
                  {expertise.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <CheckCircle className="h-5 w-5 text-[#FF6B00] shrink-0" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="h-full overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow rounded-2xl bg-white pt-0">
                <div className="relative w-full aspect-[16/10]">
                  <Image
                    src="/images/about/notre-mission.webp"
                    alt="Notre mission"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-4 left-4 h-14 w-14 rounded-xl bg-[#155A36] flex items-center justify-center shadow-lg">
                    <Target className="h-7 w-7 text-white" />
                  </div>
                </div>
                <CardContent className="p-6 md:p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#155A36]">Notre Mission</h3>
                    <div className="h-1 w-12 bg-[#155A36] mt-2 rounded-full" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Accompagner les entreprises, organisations et institutions dans leur
                    transformation digitale en leur offrant des solutions IT innovantes,
                    fiables et évolutives. Nous plaçons la qualité, la sécurité et la
                    satisfaction client au cœur de nos priorités.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="h-full overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow rounded-2xl bg-white pt-0">
                <div className="relative w-full aspect-[16/10]">
                  <Image
                    src="/images/about/notre-vision.webp"
                    alt="Notre vision"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-4 left-4 h-14 w-14 rounded-xl bg-[#FF6B00] flex items-center justify-center shadow-lg">
                    <Eye className="h-7 w-7 text-white" />
                  </div>
                </div>
                <CardContent className="p-6 md:p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#FF6B00]">Notre Vision</h3>
                    <div className="h-1 w-12 bg-[#FF6B00] mt-2 rounded-full" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Construire un avenir digital performant, durable et accessible à tous.
                    Devenir le partenaire technologique de référence en Afrique, reconnu
                    pour notre expertise, notre innovation et notre engagement envers
                    la réussite de nos clients.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-20 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B00] rounded-full filter blur-[120px] opacity-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#155A36] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-12 space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Nos <span className="text-[#FF6B00]">Engagements</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Des promesses concrètes envers chaque client
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {commitments.map((item, index) => {
              const accent = index % 2 === 0 ? "#155A36" : "#FF6B00"
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:border-white/30 hover:bg-white/[0.07] transition-all"
                >
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${accent}33` }}
                  >
                    <item.icon className="h-6 w-6" style={{ color: accent }} />
                  </div>
                  <h3 className="text-white text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <div className="h-14 w-14 rounded-xl bg-[#155A36]/10 flex items-center justify-center mx-auto mb-4">
              <Heart className="h-7 w-7 text-[#155A36]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Nos Valeurs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Les principes qui guident notre action au quotidien
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group">
                  <CardHeader>
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#155A36] to-[#155A36]/70 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="group-hover:text-[#155A36] transition-colors">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Notre Équipe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une équipe d'experts passionnés à votre service
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-2 overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-[#0a1628] to-[#155A36] p-6 md:p-8 flex items-center justify-center">
                  <Image
                    src="/images/about/notre-equipe.webp"
                    alt="L'équipe TECHDIFRIK"
                    width={1536}
                    height={1024}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-auto rounded-xl shadow-lg"
                  />
                </div>
                <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-xl font-bold mb-4">
                    Compétence technique & compréhension métier
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Notre équipe allie compétence technique et compréhension des enjeux métiers
                    afin de vous proposer des solutions adaptées à votre secteur. Chaque membre
                    de notre équipe est animé par la passion de l'innovation et l'engagement
                    envers la réussite de nos clients.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Développeurs", "Architectes", "Consultants", "Chefs de projet", "Support"].map((role) => (
                      <span
                        key={role}
                        className="bg-[#155A36]/10 text-[#155A36] text-sm font-medium px-3 py-1 rounded-full"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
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
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#155A36] rounded-full filter blur-[80px] opacity-30" />

            <div className="relative z-10">
              <Rocket className="h-12 w-12 text-[#FF6B00] mx-auto mb-6" />
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Rejoignez-nous dans la construction d'un avenir digital
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 text-justify">
                Performant, durable et accessible à tous. Avec TECHDIFRIK, vous bénéficiez
                d'un partenaire de confiance qui place votre succès au cœur de ses priorités.
              </p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                  <Link href="/contact">
                    Démarrer un projet
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

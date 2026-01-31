"use client"

import Link from "next/link"
import {
  ArrowRight,
  CheckCircle,
  Code,
  Cloud,
  Shield,
  Monitor,
  BarChart3,
  Wrench,
  Radio,
  Smartphone,
  GraduationCap,
  Phone,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"

const services = [
  {
    id: "developpement",
    icon: Code,
    title: "Développement de solutions logicielles sur mesure",
    description: "Conception et développement d'applications personnalisées répondant parfaitement à vos besoins métier spécifiques.",
    features: [
      "Analyse des besoins et cahier des charges",
      "Architecture logicielle robuste",
      "Développement agile et itératif",
      "Tests et assurance qualité"
    ],
    color: "from-blue-500 to-blue-600"
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Services Cloud et hébergement sécurisé",
    description: "Solutions d'hébergement cloud performantes et sécurisées pour vos applications et données critiques.",
    features: [
      "Migration vers le cloud",
      "Hébergement haute disponibilité",
      "Sauvegarde et récupération",
      "Optimisation des coûts cloud"
    ],
    color: "from-cyan-500 to-cyan-600"
  },
  {
    id: "cybersecurite",
    icon: Shield,
    title: "Cybersécurité & protection des données",
    description: "Protection complète de votre infrastructure et de vos données contre les menaces informatiques.",
    features: [
      "Audit de sécurité",
      "Protection contre les cyberattaques",
      "Conformité RGPD",
      "Formation à la sécurité"
    ],
    color: "from-red-500 to-red-600"
  },
  {
    id: "integration",
    icon: Monitor,
    title: "Intégration de systèmes & ERP",
    description: "Intégration harmonieuse de vos différents systèmes pour une gestion unifiée de votre entreprise.",
    features: [
      "Intégration ERP (SAP, Odoo, etc.)",
      "Connecteurs et API",
      "Automatisation des processus",
      "Migration de données"
    ],
    color: "from-purple-500 to-purple-600"
  },
  {
    id: "bi-analytics",
    icon: BarChart3,
    title: "Business Intelligence & Data Analytics",
    description: "Transformez vos données en insights stratégiques pour prendre des décisions éclairées.",
    features: [
      "Tableaux de bord interactifs",
      "Analyse prédictive",
      "Reporting automatisé",
      "Data visualisation"
    ],
    color: "from-amber-500 to-amber-600"
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance informatique & support technique",
    description: "Support technique réactif et maintenance préventive pour garantir la continuité de vos opérations.",
    features: [
      "Support 24/7",
      "Maintenance préventive",
      "Gestion de parc informatique",
      "Assistance utilisateurs"
    ],
    color: "from-gray-500 to-gray-600"
  },
  {
    id: "conseil",
    icon: Radio,
    title: "Conseil en transformation digitale",
    description: "Accompagnement stratégique pour réussir votre transformation numérique et rester compétitif.",
    features: [
      "Audit digital",
      "Stratégie de transformation",
      "Conduite du changement",
      "Roadmap technologique"
    ],
    color: "from-[#155A36] to-green-600"
  },
  {
    id: "apps",
    icon: Smartphone,
    title: "Développement d'applications web & mobiles",
    description: "Applications web et mobiles modernes, performantes et adaptées à tous les appareils.",
    features: [
      "Applications iOS & Android",
      "Progressive Web Apps (PWA)",
      "Design responsive",
      "Expérience utilisateur optimisée"
    ],
    color: "from-[#FF6B00] to-orange-600"
  },
  {
    id: "formation",
    icon: GraduationCap,
    title: "Formations professionnelles IT & accompagnement digital",
    description: "Programmes de formation sur mesure pour développer les compétences digitales de vos équipes.",
    features: [
      "Formations personnalisées",
      "Ateliers pratiques",
      "Certification professionnelle",
      "Suivi post-formation"
    ],
    color: "from-indigo-500 to-indigo-600"
  }
]

export default function ServicesPage() {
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
              <div className="inline-flex items-center gap-2 bg-[#155A36]/20 border border-[#155A36]/50 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-[#155A36]" />
                <span className="text-[#155A36] text-sm font-medium">Expertise & Innovation</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Nos <span style={{ color: '#FF6B00' }}>Services</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                Des solutions technologiques complètes pour accompagner votre entreprise
                dans sa transformation digitale et optimiser votre performance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-[#155A36] transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-[#155A36] shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              Pourquoi choisir TechDifrik ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre expertise et notre engagement font la différence
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              { number: "500+", label: "Clients satisfaits" },
              { number: "50+", label: "Experts IT" },
              { number: "99.9%", label: "Disponibilité" },
              { number: "24/7", label: "Support technique" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#155A36] mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
              Notre approche
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Un processus éprouvé pour garantir le succès de vos projets
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "Analyse", description: "Compréhension de vos besoins et objectifs" },
              { step: "02", title: "Conception", description: "Élaboration de la solution adaptée" },
              { step: "03", title: "Réalisation", description: "Développement et mise en œuvre" },
              { step: "04", title: "Support", description: "Accompagnement et maintenance continue" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-6xl font-bold text-[#155A36]/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-1/2 h-0.5 bg-gradient-to-r from-[#155A36]/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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

            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Prêt à démarrer votre projet ?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé.
                Notre équipe d'experts est à votre disposition.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                  <Link href="/contact">
                    Demander un devis gratuit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#155A36]" asChild>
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

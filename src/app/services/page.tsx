"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle, Sparkles, MapPin, Zap, Rocket, Handshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { GridBackground } from "@/components/ui/grid-background"
import { RelatedSolutions } from "@/components/sections/related-solutions"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"
import { services } from "@/lib/services"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Nos services IT", path: "/services" },
        ])}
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
              // `id` rend chaque service atteignable par ancre : le footer pointe
              // vers /services#maintenance et #formation, qui ne menaient nulle part.
              // `scroll-mt-24` empêche le header collant de masquer la cible.
              <motion.div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group overflow-hidden pt-0">
                  {/* Bannière illustrative */}
                  <div className="relative h-56 w-full overflow-hidden">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        // Seule la première carte affleure l'écran au chargement ; les
                        // suivantes se chargent au défilement. Six `priority` généraient
                        // autant de préchargements concurrents.
                        priority={index < 1}
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className={`h-full w-full bg-gradient-to-br ${service.color} transition-transform duration-500 group-hover:scale-110`} />
                    )}
                    {/* Dégradé pour la lisibilité de l'icône */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {/* Icône en superposition */}
                    <div className={`absolute bottom-3 left-4 h-14 w-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg ring-4 ring-white/90 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-xl`}>
                      <service.icon className="h-7 w-7 text-white transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>
                  <CardHeader className="pb-4">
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
              Pourquoi choisir TECHDIFRIK ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Notre expertise et notre engagement font la différence
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              {
                icon: MapPin,
                title: "Ancrage local",
                description: "Une connaissance fine du marché ivoirien et de ses exigences réglementaires (DGI, FNE)"
              },
              {
                icon: Zap,
                title: "Agilité",
                description: "Une équipe à taille humaine, des décisions rapides et zéro bureaucratie inutile"
              },
              {
                icon: Rocket,
                title: "Tech moderne",
                description: "Stack récente, cloud-native et architectures évolutives, sans dette technique héritée"
              },
              {
                icon: Handshake,
                title: "Relation directe",
                description: "Accès direct aux fondateurs et à l'équipe technique, sans intermédiaire commercial"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl border-2 border-gray-100 hover:border-[#155A36]/30 hover:shadow-lg transition-all bg-white"
              >
                <div className="h-12 w-12 rounded-xl bg-[#155A36]/10 flex items-center justify-center mb-4 group-hover:bg-[#155A36] transition-colors">
                  <item.icon className="h-6 w-6 text-[#155A36] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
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

      <RelatedSolutions
        title="Nos produits prêts à l'emploi"
        subtitle="Au-delà du sur-mesure, trois logiciels déjà éprouvés par nos clients."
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

            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Prêt à démarrer votre projet ?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8 text-justify">
                Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé.
                Notre équipe d'experts est à votre disposition.
              </p>
              <div className="flex justify-center">
                <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                  <Link href="/contact">
                    Demander un devis gratuit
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

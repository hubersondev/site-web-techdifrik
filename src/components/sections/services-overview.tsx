"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { featuredServices } from "@/lib/services"

const services = featuredServices.map((s) => ({
  ...s,
  title: s.shortTitle ?? s.title,
  description: s.shortDescription ?? s.description,
}))

export function ServicesOverview() {
  return (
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
            Nos <span className="text-[#155A36]">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des solutions technologiques complètes pour accompagner votre entreprise
            dans sa transformation digitale
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group overflow-hidden pt-0">
                {/* Bannière illustrative */}
                <div className="relative h-48 w-full overflow-hidden">
                  {/* Aucun `priority` ici : cette section vient après le hero et la
                      vidéo, donc jamais dans l'écran au chargement. Chaque `priority`
                      émet un <link rel="preload">, et six d'un coup disputaient la
                      bande passante au contenu réellement visible. */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Dégradé pour la lisibilité de l'icône */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  {/* Icône en superposition */}
                  <div className={`absolute bottom-3 left-4 h-12 w-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg ring-4 ring-white/90 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-xl`}>
                    <service.icon className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-[#155A36] transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button size="lg" className="bg-[#155A36] hover:bg-[#155A36]/90" asChild>
            <Link href="/services">
              Voir tous nos services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

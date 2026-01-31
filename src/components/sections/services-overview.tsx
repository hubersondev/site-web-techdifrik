"use client"

import Link from "next/link"
import {
  Code,
  Cloud,
  Shield,
  Monitor,
  BarChart3,
  Wrench,
  Radio,
  Smartphone,
  GraduationCap,
  ArrowRight
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const services = [
  {
    id: "developpement",
    icon: Code,
    title: "Solutions logicielles sur mesure",
    description: "Applications personnalisées répondant à vos besoins métier",
    color: "from-blue-500 to-blue-600"
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Services Cloud",
    description: "Hébergement sécurisé et migration vers le cloud",
    color: "from-cyan-500 to-cyan-600"
  },
  {
    id: "cybersecurite",
    icon: Shield,
    title: "Cybersécurité",
    description: "Protection des données et sécurité informatique",
    color: "from-red-500 to-red-600"
  },
  {
    id: "integration",
    icon: Monitor,
    title: "Intégration ERP",
    description: "Systèmes de gestion intégrés pour votre entreprise",
    color: "from-purple-500 to-purple-600"
  },
  {
    id: "bi",
    icon: BarChart3,
    title: "Business Intelligence",
    description: "Analyse de données et tableaux de bord décisionnels",
    color: "from-amber-500 to-amber-600"
  },
  {
    id: "apps",
    icon: Smartphone,
    title: "Applications Web & Mobile",
    description: "Développement iOS, Android et applications web",
    color: "from-[#FF6B00] to-orange-600"
  }
]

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
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/50 group">
                <CardHeader>
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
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

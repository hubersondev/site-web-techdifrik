"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle, Shield, Zap, RefreshCw, FileCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const features = [
  {
    icon: Shield,
    title: "Conformité garantie",
    description: "Respect total des exigences de la DGI"
  },
  {
    icon: Zap,
    title: "Intégration rapide",
    description: "Connexion simple avec vos logiciels existants"
  },
  {
    icon: RefreshCw,
    title: "Synchronisation auto",
    description: "Envoi automatique des factures vers FNE"
  }
]

export function CertifFNEHighlight() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-full px-4 py-2">
              <FileCheck className="h-4 w-4 text-[#FF6B00]" />
              <span className="text-[#FF6B00] text-sm font-medium">Solution phare</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-[#155A36]">CertifFNE</span> : La solution de conformité fiscale
            </h2>

            <p className="text-lg text-muted-foreground">
              Simplifiez votre conformité avec la plateforme FNE de la Direction Générale
              des Impôts. Notre logiciel assure l&apos;interfaçage automatique entre vos
              logiciels de facturation et la DGI.
            </p>

            <ul className="space-y-4">
              {[
                "Intégration avec tous les logiciels de facturation",
                "Certification automatique des factures",
                "Tableau de bord de suivi en temps réel",
                "Support technique disponible 24/7"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-[#155A36] mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                <Link href="/solutions">
                  En savoir plus
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-[#155A36] text-[#155A36] hover:bg-[#155A36] hover:text-white" asChild>
                <Link href="/contact">
                  Demander une démo
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-6 bg-white border-2 rounded-xl hover:shadow-lg hover:border-[#155A36]/30 transition-all duration-300 group"
                >
                  <div className="h-12 w-12 rounded-xl bg-[#155A36] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 group-hover:text-[#155A36] transition-colors">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#0a1628] to-[#155A36]/80 rounded-xl p-6 border border-[#155A36]/30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-medium">Processus simplifié</span>
                <span className="bg-[#FF6B00] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  3 étapes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 text-center p-3 bg-white/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">1. Facturation</p>
                  <p className="font-medium text-sm text-white">Votre logiciel</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#FF6B00] shrink-0" />
                <div className="flex-1 text-center p-3 bg-[#FF6B00]/20 rounded-lg border border-[#FF6B00]/30">
                  <p className="text-xs text-gray-400 mb-1">2. Certification</p>
                  <p className="font-medium text-sm text-[#FF6B00]">CertifFNE</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#FF6B00] shrink-0" />
                <div className="flex-1 text-center p-3 bg-white/10 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">3. Validation</p>
                  <p className="font-medium text-sm text-white">Plateforme FNE</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

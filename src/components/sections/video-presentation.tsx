"use client"

import Link from "next/link"
import { FileCheck, ArrowRight, Shield, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const videoFeatures = [
  {
    icon: Shield,
    title: "Conformité DGI",
    description: "100% conforme aux exigences fiscales"
  },
  {
    icon: Zap,
    title: "Intégration rapide",
    description: "Connectez votre logiciel en quelques clics"
  },
  {
    icon: Users,
    title: "25+ entreprises",
    description: "Font déjà confiance à CertifFNE"
  }
]

export function VideoPresentation() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#155A36]/10 border border-[#155A36]/30 rounded-full px-4 py-2 mb-6">
            <FileCheck className="h-4 w-4 text-[#155A36]" />
            <span className="text-[#155A36] text-sm font-medium">Produit phare</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Découvrez <span className="text-[#FF6B00]">CertifFNE</span> en vidéo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Notre solution de certification fiscale qui simplifie votre conformité
            avec la plateforme FNE de la Direction Générale des Impôts
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-video bg-gradient-to-br from-[#0a1628] to-[#155A36]/80 rounded-2xl overflow-hidden">
              {/* `preload="none"` : rien n'est téléchargé avant que l'utilisateur ne
                  lance la lecture. C'est ce qui sort la vidéo du chemin critique — le
                  poster de 28 ko suffit à l'affichage initial. */}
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

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4 border"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[#155A36]/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-[#155A36]" />
                </div>
                <div>
                  <p className="font-bold text-[#155A36]">100%</p>
                  <p className="text-xs text-muted-foreground">Conforme DGI</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {videoFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-4 bg-white border rounded-xl hover:shadow-md hover:border-[#155A36]/30 transition-all duration-300 group"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#155A36] to-[#155A36]/70 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 group-hover:text-[#155A36] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90" asChild>
                <Link href="/solutions/certiffne">
                  En savoir plus sur CertifFNE
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

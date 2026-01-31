"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, X, FileCheck, ArrowRight, Shield, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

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
    title: "500+ entreprises",
    description: "Font déjà confiance à CertifFNE"
  }
]

export function VideoPresentation() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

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
            <div
              className="relative aspect-video bg-gradient-to-br from-[#0a1628] to-[#155A36]/80 rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setIsVideoOpen(true)}
            >
              {/* Video Thumbnail/Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-20 w-20 rounded-full bg-[#FF6B00] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FF6B00]/30">
                    <Play className="h-8 w-8 text-white ml-1" />
                  </div>
                  <p className="text-white font-medium">Voir la présentation</p>
                  <p className="text-white/60 text-sm mt-1">3 minutes</p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1.5">
                <span className="text-white text-sm font-medium">CertifFNE</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-[#FF6B00] rounded-lg px-3 py-1.5">
                <span className="text-white text-xs font-semibold">NOUVEAU</span>
              </div>

              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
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
              <Button
                size="lg"
                variant="outline"
                className="border-[#155A36] text-[#155A36] hover:bg-[#155A36] hover:text-white"
                onClick={() => setIsVideoOpen(true)}
              >
                <Play className="mr-2 h-4 w-4" />
                Regarder la vidéo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-[#FF6B00] transition-colors"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Video iframe placeholder - Replace with actual YouTube embed */}
              <div className="w-full h-full bg-[#0a1628] rounded-xl flex items-center justify-center">
                <div className="text-center text-white">
                  <FileCheck className="h-16 w-16 mx-auto mb-4 text-[#FF6B00]" />
                  <p className="text-xl font-medium mb-2">Vidéo CertifFNE</p>
                  <p className="text-white/60 text-sm">
                    Remplacez ce placeholder par votre vidéo YouTube
                  </p>
                  <p className="text-white/40 text-xs mt-4 font-mono">
                    {/* Exemple: <iframe src="https://www.youtube.com/embed/VIDEO_ID" ... /> */}
                  </p>
                </div>
              </div>

              {/*
                Pour intégrer une vidéo YouTube, remplacez le div ci-dessus par:
                <iframe
                  src="https://www.youtube.com/embed/VOTRE_VIDEO_ID?autoplay=1"
                  className="w-full h-full rounded-xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              */}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

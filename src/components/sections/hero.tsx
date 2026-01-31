"use client"

import Link from "next/link"
import { ArrowRight, Zap, Shield, TrendingUp, Code, Server, Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const techWords = ["Digitaliser", "Innover", "Transformer", "Optimiser", "Automatiser"]

// Positions fixes pour éviter l'erreur d'hydratation
const particlePositions = [
  { left: 5, top: 10, duration: 4, delay: 0 },
  { left: 15, top: 80, duration: 3.5, delay: 0.5 },
  { left: 25, top: 30, duration: 4.5, delay: 1 },
  { left: 35, top: 60, duration: 3, delay: 1.5 },
  { left: 45, top: 20, duration: 5, delay: 0.3 },
  { left: 55, top: 90, duration: 3.8, delay: 0.8 },
  { left: 65, top: 45, duration: 4.2, delay: 1.2 },
  { left: 75, top: 70, duration: 3.3, delay: 0.2 },
  { left: 85, top: 15, duration: 4.8, delay: 1.8 },
  { left: 95, top: 55, duration: 3.6, delay: 0.6 },
  { left: 10, top: 40, duration: 4.1, delay: 1.1 },
  { left: 30, top: 85, duration: 3.9, delay: 0.4 },
  { left: 50, top: 5, duration: 4.4, delay: 1.4 },
  { left: 70, top: 35, duration: 3.2, delay: 0.9 },
  { left: 90, top: 75, duration: 4.6, delay: 1.6 },
]

export function Hero() {
  const [currentWord, setCurrentWord] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % techWords.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a1628]">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(#155A36 1px, transparent 1px), linear-gradient(90deg, #155A36 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating tech elements */}
      <div className="absolute inset-0 overflow-hidden">
        {particlePositions.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#155A36] rounded-full opacity-40"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-[#155A36] rounded-full filter blur-[120px] opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-20"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-[#155A36]/20 border border-[#155A36]/50 rounded-full px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
              </span>
              <span className="text-[#155A36] text-sm font-medium">Leader de la transformation digitale</span>
            </motion.div>

            {/* Main heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
              >
                Nous aidons votre entreprise à
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="h-16 sm:h-20 md:h-24 overflow-hidden"
              >
                <motion.span
                  key={currentWord}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="block text-4xl sm:text-5xl md:text-6xl font-bold"
                  style={{ color: '#FF6B00' }}
                >
                  {techWords[currentWord]}
                </motion.span>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-gray-400 max-w-xl"
            >
              Solutions informatiques sur mesure, digitalisation des processus et accompagnement technologique pour propulser votre entreprise vers le futur.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              {[
                { icon: Shield, text: "CertifFNE" },
                { icon: Code, text: "Développement" },
                { icon: Cloud, text: "Cloud & Infra" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2"
                >
                  <item.icon className="h-4 w-4 text-[#155A36]" />
                  <span className="text-white text-sm">{item.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white font-semibold px-8"
              >
                <Link href="/services">
                  Découvrir nos solutions
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#155A36] text-[#155A36] hover:bg-[#155A36] hover:text-white"
              >
                <Link href="/contact">
                  Demander un devis gratuit
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right content - Tech visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <motion.div
                className="relative bg-gradient-to-br from-[#0d1f35] to-[#0a1628] border border-[#155A36]/30 rounded-3xl p-8 shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Code-like header */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-4 text-gray-500 text-sm font-mono">techdigfrik.solutions</span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#155A36]/10 border border-[#155A36]/30 rounded-xl p-4"
                  >
                    <TrendingUp className="h-6 w-6 text-[#155A36] mb-2" />
                    <p className="text-2xl font-bold text-white">500+</p>
                    <p className="text-gray-500 text-sm">Entreprises digitalisées</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-xl p-4"
                  >
                    <Zap className="h-6 w-6 text-[#FF6B00] mb-2" />
                    <p className="text-2xl font-bold text-white">99.9%</p>
                    <p className="text-gray-500 text-sm">Disponibilité</p>
                  </motion.div>
                </div>

                {/* Code snippet animation */}
                <div className="bg-[#0a1628] rounded-xl p-4 font-mono text-sm overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-400">solution</span>{" "}
                    <span className="text-white">=</span>{" "}
                    <span className="text-yellow-400">await</span>{" "}
                    <span className="text-green-400">TechDifrik</span>
                    <span className="text-white">.</span>
                    <span className="text-blue-300">transform</span>
                    <span className="text-white">(</span>
                    <span className="text-[#FF6B00]">votreEntreprise</span>
                    <span className="text-white">);</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="mt-2"
                  >
                    <span className="text-gray-500">// Résultat: succès garanti 🚀</span>
                  </motion.div>
                </div>

                {/* Floating icons */}
                <motion.div
                  className="absolute -top-6 -right-6 bg-[#155A36] rounded-2xl p-4 shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Server className="h-8 w-8 text-white" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-[#FF6B00] rounded-2xl p-3 shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <Code className="h-6 w-6 text-white" />
                </motion.div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-[#155A36]/20 rounded-3xl rotate-6" />
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-[#155A36]/10 rounded-3xl -rotate-3" />
            </div>
          </motion.div>
        </div>

        {/* Bottom trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <p className="text-gray-500 text-sm text-center mb-6">Ils nous font confiance</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {["Entreprise 1", "Entreprise 2", "Entreprise 3", "Entreprise 4"].map((company, i) => (
              <div key={i} className="text-gray-400 font-semibold text-lg">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

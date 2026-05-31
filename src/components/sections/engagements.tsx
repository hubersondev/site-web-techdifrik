"use client"

import { motion } from "framer-motion"
import {
  Shield,
  Clock,
  Database,
  GraduationCap,
  Headphones,
  CheckCircle,
} from "lucide-react"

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

export function Engagements() {
  return (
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
  )
}

"use client"

import { motion } from "framer-motion"
import { Users, Award, Clock, Headphones } from "lucide-react"

const stats = [
  { value: "500+", label: "Clients accompagnés", icon: Users },
  { value: "10+", label: "Années d'expérience", icon: Award },
  { value: "99%", label: "Clients satisfaits", icon: Clock },
  { value: "24/7", label: "Support technique", icon: Headphones },
]

export function Stats() {
  return (
    <section className="py-20 bg-[#0a1628]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white mb-4">
            TechDifrik en <span className="text-[#FF6B00]">chiffres</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Des résultats concrets qui témoignent de notre engagement envers nos clients
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="h-16 w-16 rounded-full bg-[#155A36]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#155A36]/30 transition-colors">
                <stat.icon className="h-8 w-8 text-[#155A36]" />
              </div>
              <p className="text-4xl md:text-5xl font-bold text-[#FF6B00] mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

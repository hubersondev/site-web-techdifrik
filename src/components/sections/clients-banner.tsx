"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { clientLogos, type ClientLogo } from "@/lib/constants"

type ClientsBannerProps = {
  items?: ClientLogo[]
  eyebrow?: string
  title?: React.ReactNode
  subtitle?: string
  background?: "light" | "dark"
}

export function ClientsBanner({
  items,
  eyebrow = "Nos clients",
  title = (
    <>
      Ils nous font <span className="text-[#FF6B00]">confiance</span>
    </>
  ),
  subtitle = "Des entreprises de tous secteurs ont choisi TECHDIFRIK pour sécuriser leur transformation digitale et leur conformité fiscale.",
  background = "light",
}: ClientsBannerProps) {
  const list = items ?? clientLogos

  if (list.length === 0) return null

  const isDark = background === "dark"

  return (
    <section
      className={
        isDark ? "py-16 md:py-20 bg-[#0a1628]" : "py-16 md:py-20 bg-white"
      }
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <div
            className={
              isDark
                ? "inline-flex items-center gap-2 bg-[#155A36]/20 border border-[#155A36]/40 rounded-full px-4 py-1.5 mb-6"
                : "inline-flex items-center gap-2 bg-[#155A36]/10 border border-[#155A36]/20 rounded-full px-4 py-1.5 mb-6"
            }
          >
            <span className="h-2 w-2 rounded-full bg-[#FF6B00]" />
            <span className="text-sm font-medium text-[#155A36]">{eyebrow}</span>
          </div>
          <h2
            className={
              isDark
                ? "text-3xl font-bold tracking-tight sm:text-4xl text-white mb-4"
                : "text-3xl font-bold tracking-tight sm:text-4xl text-[#0a1628] mb-4"
            }
          >
            {title}
          </h2>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>{subtitle}</p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 items-stretch"
        >
          {list.map((client, index) => (
            <motion.li
              key={client.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index, 9) * 0.05 }}
              className={
                isDark
                  ? "bg-white/95 rounded-xl border border-white/10 hover:border-[#FF6B00]/60 transition-colors duration-300 flex items-center justify-center p-5 aspect-[3/2]"
                  : "bg-white rounded-xl border border-gray-200 hover:border-[#155A36]/40 hover:shadow-md transition-all duration-300 flex items-center justify-center p-5 aspect-[3/2]"
              }
            >
              <div className="relative w-full h-full">
                <Image
                  src={client.logo}
                  alt={`Logo ${client.name}`}
                  fill
                  sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                  className="object-contain"
                />
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

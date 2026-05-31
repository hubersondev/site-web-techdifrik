"use client"

import Link from "next/link"
import { ArrowRight, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function CTA() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#155A36] to-[#0a1628] px-6 py-16 md:px-12 md:py-20"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-20" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#155A36] rounded-full filter blur-[80px] opacity-30" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Rocket className="h-12 w-12 text-[#FF6B00] mx-auto mb-6" />
            </motion.div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Prêt à digitaliser votre entreprise ?
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-2xl mx-auto text-justify">
              Rejoignez les entreprises qui nous font confiance. Contactez-nous
              dès aujourd&apos;hui pour discuter de vos besoins et découvrir comment
              TECHDIFRIK peut transformer votre activité.
            </p>
            <div className="mt-10 flex justify-center">
              <Button size="lg" className="bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white" asChild>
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
  )
}

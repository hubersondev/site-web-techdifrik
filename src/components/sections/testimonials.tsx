"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { testimonials, type Testimonial } from "@/lib/constants"

type TestimonialsProps = {
  items?: Testimonial[]
  eyebrow?: string
  title?: React.ReactNode
  subtitle?: string
  background?: "light" | "dark"
  showCta?: boolean
  ctaHref?: string
  ctaLabel?: string
}

export function Testimonials({
  items,
  eyebrow = "Témoignages clients",
  title = (
    <>
      Retour d&apos;expérience <span className="text-[#FF6B00]">CertifFNE</span>
    </>
  ),
  subtitle = "Des entreprises ivoiriennes témoignent de leur expérience avec notre solution de certification électronique des factures.",
  background = "light",
  showCta = false,
  ctaHref = "/temoignages",
  ctaLabel = "Voir tous les témoignages",
}: TestimonialsProps) {
  const list = items ?? testimonials.filter((t) => t.isFeatured)

  if (list.length === 0) return null

  const isDark = background === "dark"

  return (
    <section
      className={
        isDark
          ? "py-20 bg-[#0a1628]"
          : "py-20 bg-gradient-to-b from-white to-gray-50"
      }
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 max-w-2xl mx-auto"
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card
                className={
                  isDark
                    ? "h-full bg-white/[0.03] border-white/10 hover:border-[#155A36]/60 transition-colors duration-300"
                    : "h-full bg-white border-2 border-gray-100 hover:border-[#155A36]/40 hover:shadow-xl transition-all duration-300"
                }
              >
                <CardContent className="p-7 flex flex-col h-full">
                  <Quote
                    className={
                      isDark
                        ? "h-8 w-8 text-[#FF6B00]/70 mb-4"
                        : "h-8 w-8 text-[#FF6B00] mb-4"
                    }
                    aria-hidden="true"
                  />

                  <div
                    className="flex gap-0.5 mb-4"
                    aria-label={`Note : ${testimonial.rating} sur 5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < testimonial.rating
                            ? "h-4 w-4 fill-[#FF6B00] text-[#FF6B00]"
                            : isDark
                              ? "h-4 w-4 text-gray-700"
                              : "h-4 w-4 text-gray-300"
                        }
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p
                    className={
                      isDark
                        ? "text-gray-300 leading-relaxed flex-1 mb-6 text-justify"
                        : "text-gray-700 leading-relaxed flex-1 mb-6 text-justify"
                    }
                  >
                    « {testimonial.content} »
                  </p>

                  <div
                    className={
                      isDark
                        ? "flex items-center gap-4 pt-5 border-t border-white/10"
                        : "flex items-center gap-4 pt-5 border-t border-gray-100"
                    }
                  >
                    <div
                      className={
                        isDark
                          ? "relative h-12 w-20 bg-white rounded-md p-1.5 flex items-center justify-center shrink-0"
                          : "relative h-12 w-20 bg-white rounded-md flex items-center justify-center shrink-0"
                      }
                    >
                      <Image
                        src={testimonial.logo}
                        alt={`Logo ${testimonial.company}`}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={
                          isDark
                            ? "font-semibold text-white truncate"
                            : "font-semibold text-[#0a1628] truncate"
                        }
                      >
                        {testimonial.company}
                      </p>
                      <p
                        className={
                          isDark
                            ? "text-xs text-gray-400"
                            : "text-xs text-gray-500"
                        }
                      >
                        Client CertifFNE
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {showCta && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center mt-12"
          >
            <Button
              size="lg"
              className="bg-[#155A36] hover:bg-[#155A36]/90 text-white"
              asChild
            >
              <Link href={ctaHref}>
                {ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

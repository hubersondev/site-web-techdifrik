"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"

type CookieBannerProps = {
  onAccept: () => void
  onDecline: () => void
}

export function CookieBanner({ onAccept, onDecline }: CookieBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      // `dialog` plutôt que `alertdialog` : le bandeau n'interrompt pas la
      // navigation, il n'a donc pas à capturer le focus.
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#155A36]/40 bg-[#0a1628]/98 backdrop-blur-sm"
    >
      <div className="container mx-auto flex flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:gap-6">
        <div className="flex flex-1 items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/15">
            <Cookie className="h-5 w-5 text-[#FF6B00]" aria-hidden="true" />
          </div>
          <div>
            <p id="cookie-banner-title" className="font-semibold text-white">
              Mesure d&apos;audience
            </p>
            <p className="mt-1 text-sm leading-relaxed text-gray-400">
              Nous aimerions mesurer la fréquentation du site à l&apos;aide des outils Google
              (Tag Manager et Analytics), afin d&apos;améliorer son contenu. Aucun cookie de
              mesure n&apos;est déposé sans votre accord, et le site fonctionne normalement si
              vous refusez.{" "}
              <Link
                href="/politique-confidentialite"
                className="text-[#FF6B00] underline underline-offset-2 hover:text-[#FF6B00]/80"
              >
                En savoir plus
              </Link>
            </p>
          </div>
        </div>

        {/* Refuser est présenté au même niveau qu'accepter : un refus rendu plus
            difficile que l'acceptation vicierait le consentement recueilli. */}
        <div className="flex shrink-0 gap-3">
          <Button
            variant="outline"
            className="flex-1 border-gray-500 bg-transparent text-white hover:bg-white hover:text-[#0a1628] md:flex-none"
            onClick={onDecline}
          >
            Refuser
          </Button>
          <Button
            className="flex-1 bg-[#FF6B00] text-white hover:bg-[#FF6B00]/90 md:flex-none"
            onClick={onAccept}
          >
            Accepter
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

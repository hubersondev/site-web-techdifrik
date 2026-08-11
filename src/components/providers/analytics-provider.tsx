"use client"

import { useCallback, useEffect, useSyncExternalStore } from "react"
import { GoogleAnalytics } from "@next/third-parties/google"
import {
  CONSENT_EVENT,
  type ConsentChoice,
  pushConsentDefaults,
  pushConsentUpdate,
  readStoredConsent,
  storeConsent,
} from "@/lib/consent"
import { CookieBanner } from "@/components/ui/cookie-banner"

type StoredConsent = ConsentChoice | null

/** Notifie aussi sur `storage`, afin de suivre un choix fait dans un autre onglet. */
function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/**
 * Instantané rendu côté serveur et pendant l'hydratation. `undefined` signifie
 * « choix encore inconnu » : le serveur ne peut pas lire le stockage du visiteur,
 * et afficher le bandeau dès ce premier passage provoquerait un écart d'hydratation.
 */
const getServerSnapshot = (): StoredConsent | undefined => undefined

type AnalyticsProviderProps = {
  /** Identifiant de mesure GA4. Absent, ni bandeau ni script. */
  gaId?: string
}

export function AnalyticsProvider({ gaId }: AnalyticsProviderProps) {
  const consent = useSyncExternalStore<StoredConsent | undefined>(
    subscribe,
    readStoredConsent,
    getServerSnapshot,
  )

  // Couvre le visiteur qui revient avec un consentement déjà accordé : les signaux
  // doivent être posés avant que GA4, monté au même rendu, ne charge son script.
  useEffect(() => {
    if (consent === undefined) return
    pushConsentUpdate(consent === "granted")
  }, [consent])

  // Poussé de façon synchrone, avant le rendu qui monte GA4 : le mode consentement
  // ne dépend ainsi pas de l'ordre entre les effets et le téléchargement du script.
  const accept = useCallback(() => {
    pushConsentDefaults()
    pushConsentUpdate(true)
    storeConsent("granted")
  }, [])

  const decline = useCallback(() => {
    pushConsentUpdate(false)
    storeConsent("denied")
  }, [])

  if (!gaId) return null

  return (
    <>
      {/* Monté uniquement après acceptation : refuser ou ignorer le bandeau
          n'entraîne aucune requête vers Google. */}
      {consent === "granted" && <GoogleAnalytics gaId={gaId} />}

      {consent === null && <CookieBanner onAccept={accept} onDecline={decline} />}
    </>
  )
}

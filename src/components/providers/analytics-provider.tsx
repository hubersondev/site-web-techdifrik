"use client"

import { useCallback, useEffect, useSyncExternalStore } from "react"
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google"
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
  /** Identifiant de mesure GA4, si GA4 est utilisé directement. */
  gaId?: string
  /** Conteneur Google Tag Manager. */
  gtmId?: string
}

export function AnalyticsProvider({ gaId, gtmId }: AnalyticsProviderProps) {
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

  // Rien à demander s'il n'y a rien à charger.
  if (!gaId && !gtmId) return null

  return (
    <>
      {/* Montés uniquement après acceptation : refuser ou ignorer le bandeau
          n'entraîne aucune requête vers Google.

          Le conteneur GTM n'est donc pas injecté dans le <head> à la façon du
          snippet fourni par Google : celui-ci se déclenche au parsing, avant que
          le moindre choix ait pu être exprimé. Ici le chargement suit
          l'hydratation, et seulement si le consentement est accordé. */}
      {consent === "granted" && gtmId && <GoogleTagManager gtmId={gtmId} />}
      {consent === "granted" && gaId && <GoogleAnalytics gaId={gaId} />}

      {consent === null && <CookieBanner onAccept={accept} onDecline={decline} />}
    </>
  )
}

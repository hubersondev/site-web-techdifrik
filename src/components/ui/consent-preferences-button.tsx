"use client"

import { clearStoredConsent } from "@/lib/consent"

/**
 * Rouvre le bandeau de consentement.
 *
 * Le retrait du consentement doit rester aussi simple que son octroi ; sans ce
 * point d'entrée, un choix fait une fois serait définitif. Composant client isolé
 * pour que le pied de page reste rendu côté serveur.
 */
export function ConsentPreferencesButton() {
  return (
    <button
      type="button"
      onClick={clearStoredConsent}
      className="text-left transition-colors hover:text-[#FF6B00]"
    >
      Cookies
    </button>
  )
}

/**
 * Consentement aux cookies de mesure d'audience.
 *
 * Le site applique un opt-in strict : aucune requête n'est émise vers Google avant
 * une acceptation explicite. Le script GA4 n'est pas seulement bridé par le mode
 * consentement, il n'est pas chargé du tout — c'est ce que la politique de
 * confidentialité annonce, et la position la plus défendable au regard de la loi
 * ivoirienne n° 2013-450 sur la protection des données personnelles.
 */

export type ConsentChoice = "granted" | "denied";

/**
 * Le choix vit dans localStorage et non dans un cookie : mémoriser un refus ne
 * doit pas déposer l'objet même que l'utilisateur vient de refuser.
 */
export const CONSENT_STORAGE_KEY = "techdifrik:analytics-consent";

/** Émis après un choix, pour que le bandeau et le provider restent synchronisés. */
export const CONSENT_EVENT = "techdifrik:consent-change";

export function readStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    // Navigation privée ou stockage désactivé : on retombe sur « aucun choix »,
    // ce qui laisse la mesure d'audience éteinte.
    return null;
  }
}

export function storeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Sans persistance, le choix ne vaut que pour la session courante.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
}

export function clearStoredConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // Sans persistance, il n'y avait rien à effacer.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}

function pushToDataLayer(...args: unknown[]): void {
  if (typeof window === "undefined") return;

  const w = window as typeof window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(args);
}

let defaultsPushed = false;

/**
 * Déclare l'état initial du mode consentement v2 : tout est refusé.
 *
 * À appeler avant que `gtag.js` ne s'exécute. La file `dataLayer` étant consommée
 * à son chargement, un « default » poussé ensuite arriverait trop tard. Les signaux
 * publicitaires restent refusés en toutes circonstances — le site ne diffuse aucune
 * publicité et ne pratique aucun profilage.
 */
export function pushConsentDefaults(): void {
  if (defaultsPushed) return;
  defaultsPushed = true;

  pushToDataLayer("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
}

/**
 * Met à jour le seul signal de mesure d'audience.
 *
 * Appelé de façon synchrone au moment du choix, avant le rendu qui monte GA4 : ne
 * pas dépendre de l'ordre entre les effets React et le téléchargement du script.
 */
export function pushConsentUpdate(analyticsGranted: boolean): void {
  pushConsentDefaults();
  pushToDataLayer("consent", "update", {
    analytics_storage: analyticsGranted ? "granted" : "denied",
  });
}

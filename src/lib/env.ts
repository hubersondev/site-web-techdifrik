/** Domaine de production, utilisé quand aucune variable d'environnement ne le surcharge. */
const PRODUCTION_URL = "https://www.techdifrik.com";

/**
 * URL publique du site, sans barre oblique finale.
 *
 * Alimente `metadataBase`, les canoniques, `og:url`, le sitemap et le flux RSS.
 * Une valeur fausse ici rend le site inindexable : c'est exactement ce qui s'est
 * produit tant que le domaine était codé en dur sur un domaine sans DNS.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_URL).replace(/\/$/, "");

/**
 * Conteneur Google Tag Manager.
 *
 * Codé en repli comme le domaine ci-dessus : un identifiant GTM n'est pas un
 * secret — il figure dans le HTML public de tout site qui l'utilise — et le garder
 * ici évite que la mesure ne dépende d'une variable oubliée à la configuration.
 */
export const gtmContainerId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-57QDCMZX";

/**
 * Vrai uniquement sur un déploiement de préproduction Vercel, où `VERCEL_ENV`
 * vaut « preview ». Sert à empêcher l'indexation des URL de preview, qui
 * dupliqueraient le site de production.
 *
 * La condition porte sur la préproduction et non sur la production : le défaut
 * doit rester « indexable ». Un hébergement sans `VERCEL_ENV` — un VPS, par
 * exemple — serait autrement basculé en `noindex` par accident, panne coûteuse
 * et longue à diagnostiquer.
 */
export const isPreviewDeployment =
  process.env.VERCEL_ENV === "preview" || process.env.NEXT_PUBLIC_SITE_ENV === "preview";

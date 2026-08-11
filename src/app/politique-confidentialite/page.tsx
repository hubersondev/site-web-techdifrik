import type { Metadata } from "next"
import { siteConfig, contactPhones } from "@/lib/constants"
import { buildMetadata } from "@/lib/seo"
import { GridBackground } from "@/components/ui/grid-background"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: `Comment ${siteConfig.name} collecte, utilise et protège vos données personnelles. Vos droits et nos engagements.`,
  path: "/politique-confidentialite",
})

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Politique de confidentialité", path: "/politique-confidentialite" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-16 md:py-20">
        <GridBackground />

        <div className="container mx-auto px-4 relative z-10">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
              Politique de <span className="text-[#FF6B00]">Confidentialité</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Protection de vos données personnelles
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto prose prose-lg">
            <div className="bg-white rounded-2xl border p-8 md:p-12 space-y-8">
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">1. Introduction</h2>
                <p className="text-muted-foreground">
                  {siteConfig.name} accorde une grande importance à la protection de vos données personnelles.
                  Cette politique de confidentialité décrit comment nous collectons, utilisons, stockons et
                  protégeons vos informations lorsque vous utilisez notre site web et nos services.
                </p>
                <p className="text-muted-foreground mt-4">
                  En utilisant notre site, vous acceptez les pratiques décrites dans cette politique de confidentialité.
                </p>
              </div>

              {/* Données collectées */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">2. Données collectées</h2>
                <p className="text-muted-foreground">
                  Nous pouvons collecter les types de données suivants :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li><strong>Données d&apos;identification :</strong> nom, prénom, adresse email, numéro de téléphone</li>
                  <li><strong>Données professionnelles :</strong> nom de l&apos;entreprise, fonction, secteur d&apos;activité</li>
                  <li><strong>Données de navigation :</strong> adresse IP, type de navigateur, pages visitées, durée de visite</li>
                  <li><strong>Données de communication :</strong> messages envoyés via notre formulaire de contact</li>
                </ul>
              </div>

              {/* Finalités du traitement */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">3. Finalités du traitement</h2>
                <p className="text-muted-foreground">
                  Vos données personnelles sont collectées pour les finalités suivantes :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Répondre à vos demandes de contact et de devis</li>
                  <li>Vous fournir nos services et solutions</li>
                  <li>Améliorer notre site web et nos services</li>
                  <li>Vous envoyer des informations sur nos produits et services (avec votre consentement)</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </div>

              {/* Base légale */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">4. Base légale du traitement</h2>
                <p className="text-muted-foreground">
                  Le traitement de vos données repose sur :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li><strong>Votre consentement :</strong> pour l&apos;envoi de communications marketing</li>
                  <li><strong>L&apos;exécution d&apos;un contrat :</strong> pour la fourniture de nos services</li>
                  <li><strong>Notre intérêt légitime :</strong> pour améliorer nos services et assurer la sécurité du site</li>
                  <li><strong>Une obligation légale :</strong> pour respecter la réglementation applicable</li>
                </ul>
              </div>

              {/* Conservation des données */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">5. Conservation des données</h2>
                <p className="text-muted-foreground">
                  Vos données personnelles sont conservées pendant une durée n&apos;excédant pas celle nécessaire
                  aux finalités pour lesquelles elles sont collectées :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li><strong>Données clients :</strong> pendant la durée de la relation commerciale + 5 ans</li>
                  <li><strong>Données prospects :</strong> 3 ans à compter du dernier contact</li>
                  <li><strong>Données de navigation :</strong> 13 mois maximum</li>
                </ul>
              </div>

              {/* Partage des données */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">6. Partage des données</h2>
                <p className="text-muted-foreground">
                  Vos données personnelles peuvent être partagées avec :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Nos prestataires techniques (hébergement, maintenance)</li>
                  <li>Nos partenaires commerciaux (avec votre consentement)</li>
                  <li>Les autorités compétentes en cas d&apos;obligation légale</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Nous ne vendons jamais vos données personnelles à des tiers.
                </p>
              </div>

              {/* Sécurité */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">7. Sécurité des données</h2>
                <p className="text-muted-foreground">
                  Nous mettons en place des mesures techniques et organisationnelles appropriées pour protéger
                  vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li>Chiffrement SSL/TLS des communications</li>
                  <li>Accès restreint aux données personnelles</li>
                  <li>Sauvegardes régulières et sécurisées</li>
                  <li>Formation de notre personnel à la protection des données</li>
                </ul>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">8. Cookies et mesure d&apos;audience</h2>
                <p className="text-muted-foreground">
                  Les cookies sont de petits fichiers texte stockés sur votre appareil. Notre site n&apos;en
                  dépose aucun à des fins de mesure d&apos;audience ou de publicité sans votre accord
                  préalable.
                </p>
                <p className="text-muted-foreground mt-4">
                  Types de cookies utilisés :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li>
                    <strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site et à la
                    sécurité de nos formulaires (protection anti-robot Cloudflare Turnstile). Ils ne
                    requièrent pas votre consentement.
                  </li>
                  <li>
                    <strong>Cookies de mesure d&apos;audience :</strong> déposés par Google Tag Manager
                    et Google Analytics 4 uniquement si vous l&apos;acceptez, afin de mesurer la
                    fréquentation du site et d&apos;améliorer son contenu. Tant que vous n&apos;avez
                    pas accepté, aucun script Google n&apos;est chargé et aucune donnée ne lui est
                    transmise. Seule exception : si votre navigateur n&apos;exécute pas JavaScript,
                    le recueil de votre choix devient impossible et un appel technique sans script
                    est adressé à Google Tag Manager. Conservation des données : 14 mois au maximum.
                  </li>
                  <li>
                    <strong>Préférences :</strong> votre choix en matière de mesure d&apos;audience est
                    enregistré localement dans votre navigateur, et non dans un cookie.
                  </li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Nous n&apos;utilisons aucun cookie publicitaire et ne pratiquons aucun profilage à des
                  fins commerciales.
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong className="text-[#155A36]">Modifier votre choix :</strong> vous pouvez accepter
                  ou refuser la mesure d&apos;audience à tout moment via le lien{" "}
                  <em>Cookies</em> en bas de chaque page. Un refus n&apos;altère en rien le
                  fonctionnement du site. Vous pouvez également configurer votre navigateur pour bloquer
                  les cookies.
                </p>
              </div>

              {/* Vos droits */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">9. Vos droits</h2>
                <p className="text-muted-foreground">
                  Conformément à la réglementation applicable, vous disposez des droits suivants :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li><strong>Droit d&apos;accès :</strong> obtenir une copie de vos données</li>
                  <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                  <li><strong>Droit à l&apos;effacement :</strong> demander la suppression de vos données</li>
                  <li><strong>Droit à la limitation :</strong> limiter le traitement de vos données</li>
                  <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                  <li><strong>Droit d&apos;opposition :</strong> vous opposer au traitement de vos données</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  Pour exercer ces droits, contactez-nous à : <strong>{siteConfig.contact.email}</strong>
                </p>
              </div>

              {/* Modifications */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">10. Modifications</h2>
                <p className="text-muted-foreground">
                  Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment.
                  Les modifications entrent en vigueur dès leur publication sur le site. Nous vous encourageons
                  à consulter régulièrement cette page.
                </p>
              </div>

              {/* Contact */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">11. Contact</h2>
                <p className="text-muted-foreground">
                  Pour toute question concernant cette politique de confidentialité ou vos données personnelles,
                  vous pouvez nous contacter :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  <li><strong>Email :</strong> {siteConfig.contact.email}</li>
                  <li><strong>Téléphone :</strong> {contactPhones.join(" / ")}</li>
                  <li><strong>Adresse :</strong> {siteConfig.contact.address}</li>
                </ul>
              </div>

              <div className="pt-8 border-t">
                <p className="text-sm text-gray-500 text-center">
                  Dernière mise à jour : Janvier 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

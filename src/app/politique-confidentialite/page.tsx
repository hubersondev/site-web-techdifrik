"use client"

import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-16 md:py-20">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#155A36 1px, transparent 1px), linear-gradient(90deg, #155A36 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
              Politique de <span className="text-[#FF6B00]">Confidentialité</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Protection de vos données personnelles
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto prose prose-lg"
          >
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
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">8. Cookies</h2>
                <p className="text-muted-foreground">
                  Notre site utilise des cookies pour améliorer votre expérience de navigation. Les cookies sont
                  de petits fichiers texte stockés sur votre appareil. Vous pouvez configurer votre navigateur
                  pour refuser les cookies, mais certaines fonctionnalités du site pourraient ne plus fonctionner.
                </p>
                <p className="text-muted-foreground mt-4">
                  Types de cookies utilisés :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-6">
                  <li><strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site</li>
                  <li><strong>Cookies analytiques :</strong> pour comprendre l&apos;utilisation du site</li>
                  <li><strong>Cookies de préférences :</strong> pour mémoriser vos choix</li>
                </ul>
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
                  <li><strong>Téléphone :</strong> {siteConfig.contact.phone}</li>
                  <li><strong>Adresse :</strong> {siteConfig.contact.address}</li>
                </ul>
              </div>

              <div className="pt-8 border-t">
                <p className="text-sm text-gray-500 text-center">
                  Dernière mise à jour : Janvier 2025
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

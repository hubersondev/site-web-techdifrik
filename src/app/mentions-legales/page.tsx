import type { Metadata } from "next"
import { siteConfig, contactPhones } from "@/lib/constants"
import { buildMetadata } from "@/lib/seo"
import { GridBackground } from "@/components/ui/grid-background"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: `Mentions légales et informations relatives à l'éditeur du site ${siteConfig.name}.`,
  path: "/mentions-legales",
})

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Mentions légales", path: "/mentions-legales" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-16 md:py-20">
        <GridBackground />

        <div className="container mx-auto px-4 relative z-10">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
              Mentions <span className="text-[#FF6B00]">Légales</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Informations légales concernant le site {siteConfig.name}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto prose prose-lg">
            <div className="bg-white rounded-2xl border p-8 md:p-12 space-y-8">
              {/* Éditeur du site */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">1. Éditeur du site</h2>
                <p className="text-muted-foreground">
                  Le site <strong>{siteConfig.url}</strong> est édité par :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  <li><strong>Raison sociale :</strong> {siteConfig.name}</li>
                  <li><strong>Adresse :</strong> {siteConfig.contact.address}</li>
                  <li><strong>Téléphone :</strong> {contactPhones.join(" / ")}</li>
                  <li><strong>Email :</strong> {siteConfig.contact.email}</li>
                </ul>
              </div>

              {/* Directeur de publication */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">2. Directeur de publication</h2>
                <p className="text-muted-foreground">
                  Le directeur de la publication du site est le représentant légal de {siteConfig.name}.
                </p>
              </div>

              {/* Hébergement */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">3. Hébergement</h2>
                <p className="text-muted-foreground">
                  Le site est hébergé par :
                </p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  <li><strong>Hébergeur :</strong> Vercel Inc.</li>
                  <li><strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, USA</li>
                  <li><strong>Site web :</strong> https://vercel.com</li>
                </ul>
              </div>

              {/* Propriété intellectuelle */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">4. Propriété intellectuelle</h2>
                <p className="text-muted-foreground">
                  L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, sons, logiciels, etc.)
                  est la propriété exclusive de {siteConfig.name} ou de ses partenaires et est protégé par les lois
                  françaises et internationales relatives à la propriété intellectuelle.
                </p>
                <p className="text-muted-foreground mt-4">
                  Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des
                  éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation
                  écrite préalable de {siteConfig.name}.
                </p>
              </div>

              {/* Limitation de responsabilité */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">5. Limitation de responsabilité</h2>
                <p className="text-muted-foreground">
                  {siteConfig.name} s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations
                  diffusées sur ce site. Toutefois, {siteConfig.name} ne peut garantir l&apos;exactitude, la précision
                  ou l&apos;exhaustivité des informations mises à disposition sur ce site.
                </p>
                <p className="text-muted-foreground mt-4">
                  En conséquence, {siteConfig.name} décline toute responsabilité pour toute imprécision, inexactitude
                  ou omission portant sur des informations disponibles sur ce site.
                </p>
              </div>

              {/* Liens hypertextes */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">6. Liens hypertextes</h2>
                <p className="text-muted-foreground">
                  Le site peut contenir des liens hypertextes vers d&apos;autres sites. {siteConfig.name} n&apos;exerce
                  aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
                </p>
              </div>

              {/* Droit applicable */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">7. Droit applicable</h2>
                <p className="text-muted-foreground">
                  Les présentes mentions légales sont régies par le droit ivoirien. En cas de litige, les tribunaux
                  d&apos;Abidjan seront seuls compétents.
                </p>
              </div>

              {/* Contact */}
              <div>
                <h2 className="text-2xl font-bold text-[#155A36] mb-4">8. Contact</h2>
                <p className="text-muted-foreground">
                  Pour toute question concernant ces mentions légales, vous pouvez nous contacter :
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

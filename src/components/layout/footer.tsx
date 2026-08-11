import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"
import { siteConfig, footerNavigation, footerServices, telHref, contactPhones } from "@/lib/constants"
import { ConsentPreferencesButton } from "@/components/ui/consent-preferences-button"

export function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/">
              <Image
                src="/images/logo_techdifrik.png"
                alt={siteConfig.name}
                width={180}
                height={60}
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-sm text-gray-400 text-justify">
              {siteConfig.description}
            </p>
            {/* Ces liens ne contiennent qu'une icône : sans `aria-label`, un lecteur
                d'écran annonce « lien » sans pouvoir dire lequel, et Lighthouse les
                signale comme dépourvus de nom identifiable. */}
            <div className="flex space-x-4">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} sur LinkedIn`}
                className="text-gray-400 hover:text-[#FF6B00] transition-colors"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} sur X (Twitter)`}
                className="text-gray-400 hover:text-[#FF6B00] transition-colors"
              >
                <Twitter className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} sur Facebook`}
                className="text-gray-400 hover:text-[#FF6B00] transition-colors"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Navigation</h3>
            <ul className="space-y-2">
              {footerNavigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Services</h3>
            <ul className="space-y-2">
              {footerServices.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-4 w-4 text-[#155A36] shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#FF6B00] transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <Phone className="h-4 w-4 text-[#155A36] shrink-0 mt-0.5" />
                <span className="flex flex-col gap-1">
                  {contactPhones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="hover:text-[#FF6B00] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-[#155A36] shrink-0 mt-0.5" />
                <span className="text-justify">{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-8 border-t border-white/10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            <Link href="/mentions-legales" className="hover:text-[#FF6B00] transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-[#FF6B00] transition-colors">
              Politique de confidentialité
            </Link>
            <ConsentPreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  )
}

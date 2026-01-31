import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"
import { siteConfig, navigation } from "@/lib/constants"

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
            <p className="text-sm text-gray-400">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4">
              <Link href={siteConfig.social.linkedin} className="text-gray-400 hover:text-[#FF6B00] transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href={siteConfig.social.twitter} className="text-gray-400 hover:text-[#FF6B00] transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href={siteConfig.social.facebook} className="text-gray-400 hover:text-[#FF6B00] transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Navigation</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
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
              <li>
                <Link href="/services" className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                  Développement logiciel
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                  Cloud & Hébergement
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                  Cybersécurité
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                  Conseil & Formation
                </Link>
              </li>
              <li>
                <Link href="/solutions/certiffne" className="text-sm text-gray-400 hover:text-[#FF6B00] transition-colors">
                  CertifFNE
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-4 w-4 text-[#155A36]" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#FF6B00] transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="h-4 w-4 text-[#155A36]" />
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} className="hover:text-[#FF6B00] transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-[#155A36]" />
                {siteConfig.contact.address}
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
          </div>
        </div>
      </div>
    </footer>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { navigation, siteConfig } from "@/lib/constants"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0a1628] shadow-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo_techdifrik.png"
            alt={siteConfig.name}
            width={180}
            height={60}
            className="h-14 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navigation.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-link text-base font-medium transition-colors ${active ? 'active' : ''}`}
                style={{ color: active ? '#FF6B00' : '#ffffff' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#FF6B00'}
                onMouseLeave={(e) => e.currentTarget.style.color = active ? '#FF6B00' : '#ffffff'}
              >
                {item.name}
              </Link>
            )
          })}
          <Button asChild className="bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white">
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
              <Phone className="h-4 w-4 mr-2" />
              Parler à un expert
            </a>
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-white hover:text-[#FF6B00]">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[350px] bg-[#0a1628] border-l border-white/10 p-0">
            <SheetTitle className="sr-only">Menu de navigation</SheetTitle>

            {/* Logo */}
            <div className="p-6 border-b border-white/10">
              <Image
                src="/images/logo_techdifrik.png"
                alt={siteConfig.name}
                width={140}
                height={50}
                className="h-10 w-auto"
              />
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col p-6">
              {navigation.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 px-4 text-base font-medium transition-all duration-300 rounded-lg mb-1 ${
                      active
                        ? 'bg-[#FF6B00]/20 text-[#FF6B00] border-l-4 border-[#FF6B00]'
                        : 'text-white hover:bg-white/10 hover:text-[#FF6B00]'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* CTA Button */}
            <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-[#0a1628]">
              <Button asChild className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white">
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} onClick={() => setIsOpen(false)}>
                  <Phone className="h-4 w-4 mr-2" />
                  Parler à un expert
                </a>
              </Button>
              <p className="text-center text-gray-500 text-xs mt-3">
                {siteConfig.contact.phone}
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

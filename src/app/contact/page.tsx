"use client"

import { useRef, useState } from "react"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle, Headphones, type LucideIcon } from "lucide-react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { siteConfig, telHref, contactPhones } from "@/lib/constants"
import { GridBackground } from "@/components/ui/grid-background"

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""

type ContactEntry = {
  icon: LucideIcon
  title: string
  value: string
  /** `null` pour une donnée non cliquable, comme l'adresse ou les horaires. */
  href?: string | null
  /** Plusieurs coordonnées cliquables ; prend le pas sur `value` et `href`. */
  values?: Array<{ text: string; href: string }>
  color: string
}

const contactInfo: ContactEntry[] = [
  {
    icon: Phone,
    title: "Téléphone",
    value: siteConfig.contact.phone,
    values: contactPhones.map((phone) => ({ text: phone, href: telHref(phone) })),
    color: "bg-[#FF6B00]"
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    color: "bg-[#155A36]"
  },
  {
    icon: MapPin,
    title: "Adresse",
    value: siteConfig.contact.address,
    href: null,
    color: "bg-purple-600"
  },
  {
    icon: Clock,
    title: "Horaires",
    value: "Lundi - Vendredi: 8h-17h",
    href: null,
    color: "bg-blue-600"
  }
]

const subjects = [
  "Demande d'information",
  "Demande de devis",
  "Démo CertifFNE",
  "Support technique",
  "Partenariat",
  "Autre"
]

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState<string>("")
  const turnstileRef = useRef<TurnstileInstance | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrorMessage("Veuillez patienter pendant la vérification anti-spam.")
      return
    }

    setIsLoading(true)
    setErrorMessage(null)

    const formData = new FormData(e.currentTarget)
    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone") || undefined,
      company: formData.get("company") || undefined,
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
      turnstileToken,
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data: { ok?: boolean; error?: string } = await response.json().catch(() => ({}))

      if (!response.ok || !data.ok) {
        setErrorMessage(data.error ?? "Une erreur est survenue. Veuillez réessayer.")
        turnstileRef.current?.reset()
        setTurnstileToken("")
        return
      }

      setIsSubmitted(true)
    } catch {
      setErrorMessage("Impossible de joindre le serveur. Vérifiez votre connexion.")
      turnstileRef.current?.reset()
      setTurnstileToken("")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        {/* Gradient orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#155A36] rounded-full filter blur-[120px] opacity-20" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#FF6B00] rounded-full filter blur-[100px] opacity-15" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-4 py-2 mb-6">
                <MessageCircle className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-[#FF6B00] text-sm font-medium">Nous sommes à votre écoute</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Contactez <span style={{ color: '#FF6B00' }}>TECHDIFRIK</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl text-justify">
                Une question ? Un projet ? Notre équipe d'experts est disponible pour
                vous accompagner dans votre transformation digitale.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 -mt-20 relative z-20">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-[#155A36]/30">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{item.title}</p>
                        {item.values ? (
                          <div className="flex flex-col">
                            {item.values.map((entry) => (
                              <a
                                key={entry.text}
                                href={entry.href}
                                className="text-muted-foreground hover:text-[#FF6B00] transition-colors"
                              >
                                {entry.text}
                              </a>
                            ))}
                          </div>
                        ) : item.href ? (
                          <a
                            href={item.href}
                            className="text-muted-foreground hover:text-[#FF6B00] transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-2 shadow-xl overflow-hidden py-0 gap-0">
                <CardHeader className="bg-[#0a1628] text-white px-6 py-6">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="h-9 w-9 rounded-lg bg-[#FF6B00]/20 flex items-center justify-center">
                      <Send className="h-4 w-4 text-[#FF6B00]" />
                    </div>
                    Envoyez-nous un message
                  </CardTitle>
                  <CardDescription className="text-gray-400 ml-12">
                    Remplissez le formulaire et nous vous répondrons sous 24h.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 sm:p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="h-20 w-20 rounded-full bg-[#155A36]/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-10 w-10 text-[#155A36]" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Message envoyé !</h3>
                      <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                        Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setIsSubmitted(false)}
                        className="border-[#155A36] text-[#155A36] hover:bg-[#155A36] hover:text-white"
                      >
                        Envoyer un autre message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                        <label>
                          Ne pas remplir
                          <input
                            type="text"
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                          />
                        </label>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                            Prénom <span className="text-[#FF6B00]">*</span>
                          </Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            autoComplete="given-name"
                            maxLength={80}
                            placeholder="Votre prénom"
                            required
                            className="h-11 border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                            Nom <span className="text-[#FF6B00]">*</span>
                          </Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            autoComplete="family-name"
                            maxLength={80}
                            placeholder="Votre nom"
                            required
                            className="h-11 border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                            Email <span className="text-[#FF6B00]">*</span>
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            maxLength={254}
                            placeholder="votre@email.com"
                            required
                            className="h-11 border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                            Téléphone
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={40}
                            placeholder="+225 XX XX XX XX XX"
                            className="h-11 border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium text-gray-700">
                          Entreprise
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          autoComplete="organization"
                          maxLength={120}
                          placeholder="Nom de votre entreprise"
                          className="h-11 border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
                          Sujet <span className="text-[#FF6B00]">*</span>
                        </Label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          className="flex h-11 w-full appearance-none rounded-md border-2 border-gray-200 bg-white bg-no-repeat pl-3 pr-10 py-2 text-sm cursor-pointer focus:border-[#155A36] focus:outline-none focus:ring-2 focus:ring-[#155A36]/20 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23155A36' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                            backgroundPosition: 'right 0.75rem center',
                            backgroundSize: '1rem',
                          }}
                        >
                          <option value="">Sélectionnez un sujet</option>
                          {subjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                          Message <span className="text-[#FF6B00]">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          minLength={10}
                          maxLength={5000}
                          placeholder="Décrivez votre projet ou votre demande..."
                          rows={5}
                          required
                          className="border-2 border-gray-200 focus:border-[#155A36] focus-visible:ring-[#155A36]/20 transition-colors resize-none"
                        />
                      </div>

                      {TURNSTILE_SITE_KEY && (
                        <div className="flex justify-center">
                          <Turnstile
                            ref={turnstileRef}
                            siteKey={TURNSTILE_SITE_KEY}
                            onSuccess={setTurnstileToken}
                            onExpire={() => setTurnstileToken("")}
                            onError={() => setTurnstileToken("")}
                            options={{ theme: "light", language: "fr" }}
                          />
                        </div>
                      )}

                      {errorMessage && (
                        <div
                          role="alert"
                          className="rounded-md border-2 border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          {errorMessage}
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="w-full h-12 bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white font-semibold text-base shadow-lg shadow-[#FF6B00]/20 hover:shadow-xl hover:shadow-[#FF6B00]/30 transition-all cursor-pointer disabled:cursor-not-allowed"
                        size="lg"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="animate-spin mr-2">&#9696;</span>
                            Envoi en cours...
                          </>
                        ) : (
                          <>
                            Envoyer le message
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center pt-2">
                        En soumettant ce formulaire, vous acceptez notre{" "}
                        <a href="/politique-confidentialite" className="text-[#155A36] hover:text-[#FF6B00] underline underline-offset-2 transition-colors">
                          politique de confidentialité
                        </a>.
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Side - Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Support Card */}
              <Card className="bg-[#0a1628] text-white border-0">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-xl bg-[#FF6B00] flex items-center justify-center shrink-0">
                      <Headphones className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Support technique</h3>
                      <p className="text-gray-400 mb-4">
                        Besoin d'aide avec CertifFNE ou une de nos solutions ?
                        Notre équipe support est disponible pour vous assister.
                      </p>
                      <Button className="bg-[#155A36] hover:bg-[#155A36]/90" asChild>
                        <a href={telHref(siteConfig.contact.phone)}>
                          <Phone className="mr-2 h-4 w-4" />
                          Appeler le support
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Teaser */}
              <Card className="border-2 hover:border-[#155A36]/30 transition-colors">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-4">Questions fréquentes</h3>
                  <ul className="space-y-3">
                    {[
                      "Comment fonctionne CertifFNE ?",
                      "Quels sont vos délais de mise en place ?",
                      "Proposez-vous des formations ?",
                      "Comment obtenir un devis ?"
                    ].map((question, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground hover:text-[#155A36] cursor-pointer transition-colors">
                        <CheckCircle className="h-4 w-4 text-[#155A36]" />
                        {question}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Map placeholder */}
              <div className="bg-gradient-to-br from-[#0a1628] to-[#155A36]/50 rounded-xl h-64 flex items-center justify-center border-2 border-[#155A36]/30">
                <div className="text-center text-white">
                  <MapPin className="h-12 w-12 mx-auto mb-3 text-[#FF6B00]" />
                  <p className="font-semibold text-lg">Notre bureau</p>
                  <p className="text-gray-400">{siteConfig.contact.address}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

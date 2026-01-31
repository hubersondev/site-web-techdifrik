"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/constants"

const contactInfo = [
  {
    icon: Phone,
    title: "Téléphone",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s/g, '')}`,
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
    value: "Lun - Ven: 8h - 18h",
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulation d'envoi (à remplacer par votre logique d'envoi réelle)
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#155A36 1px, transparent 1px), linear-gradient(90deg, #155A36 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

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
                Contactez <span style={{ color: '#FF6B00' }}>TechDifrik</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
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
                        {item.href ? (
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
              <Card className="border-2 shadow-xl">
                <CardHeader className="bg-[#0a1628] text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5 text-[#FF6B00]" />
                    Envoyez-nous un message
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Remplissez le formulaire et nous vous répondrons sous 24h.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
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
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">Prénom *</Label>
                          <Input
                            id="firstName"
                            placeholder="Votre prénom"
                            required
                            className="border-2 focus:border-[#155A36]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Nom *</Label>
                          <Input
                            id="lastName"
                            placeholder="Votre nom"
                            required
                            className="border-2 focus:border-[#155A36]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="votre@email.com"
                            required
                            className="border-2 focus:border-[#155A36]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Téléphone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+225 XX XX XX XX XX"
                            className="border-2 focus:border-[#155A36]"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Entreprise</Label>
                        <Input
                          id="company"
                          placeholder="Nom de votre entreprise"
                          className="border-2 focus:border-[#155A36]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Sujet *</Label>
                        <select
                          id="subject"
                          className="flex h-10 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background focus:border-[#155A36] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                          required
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
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          placeholder="Décrivez votre projet ou votre demande..."
                          rows={5}
                          required
                          className="border-2 focus:border-[#155A36]"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white"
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

                      <p className="text-xs text-muted-foreground text-center">
                        En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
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
                        <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}>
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

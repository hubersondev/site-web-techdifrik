"use client"

import { useMemo, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Calendar,
  Clock,
  Tag,
  TrendingUp,
  Newspaper,
  Bell,
  CheckCircle,
  Loader2
} from "lucide-react"
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { GridBackground } from "@/components/ui/grid-background"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbLd } from "@/lib/structured-data"
import {
  articles,
  getCategoriesWithCount,
  getFeaturedArticle,
} from "@/lib/articles"

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""

const featuredArticle = getFeaturedArticle()
const categories = getCategoriesWithCount()
const otherArticles = articles.filter((a) => !a.featured)

export default function ActualitesPage() {
  const [email, setEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [alreadySubscribed, setAlreadySubscribed] = useState(false)
  const [subscribeError, setSubscribeError] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState<string>("")
  const [activeCategory, setActiveCategory] = useState<string>("Tous")
  const turnstileRef = useRef<TurnstileInstance | null>(null)

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubscribeError(null)

    const trimmedEmail = email.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setSubscribeError("Veuillez saisir une adresse email valide.")
      return
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setSubscribeError("Veuillez patienter pendant la vérification anti-spam.")
      return
    }

    const formData = new FormData(e.currentTarget)
    const honeypot = formData.get("website")

    setIsSubscribing(true)
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, website: honeypot, turnstileToken }),
      })

      const data: { ok?: boolean; alreadySubscribed?: boolean; error?: string } =
        await response.json().catch(() => ({}))

      if (!response.ok || !data.ok) {
        setSubscribeError(
          data.error ?? "Une erreur est survenue. Veuillez réessayer plus tard."
        )
        turnstileRef.current?.reset()
        setTurnstileToken("")
        return
      }

      setAlreadySubscribed(Boolean(data.alreadySubscribed))
      setIsSubscribed(true)
      setEmail("")
    } catch {
      setSubscribeError(
        "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
      )
      turnstileRef.current?.reset()
      setTurnstileToken("")
    } finally {
      setIsSubscribing(false)
    }
  }

  const filteredArticles = useMemo(
    () =>
      activeCategory === "Tous"
        ? otherArticles
        : otherArticles.filter((a) => a.category === activeCategory),
    [activeCategory],
  )

  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Actualités", path: "/actualites" },
        ])}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a1628] py-20 md:py-32">
        <GridBackground />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-4 py-2 mb-6">
                <Newspaper className="h-4 w-4 text-[#FF6B00]" />
                <span className="text-[#FF6B00] text-sm font-medium">Blog & Actualités</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                Actualités <span style={{ color: '#FF6B00' }}>TECHDIFRIK</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl text-justify">
                Restez informé des dernières tendances technologiques, de nos nouveautés produits
                et de nos événements à venir.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2">
                  {featuredArticle.image ? (
                    <div className="relative min-h-[300px]">
                      <Image
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                        priority
                      />
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-[#155A36] to-[#0a1628] p-8 md:p-12 flex items-center justify-center min-h-[300px]">
                      <div className="text-center">
                        <TrendingUp className="h-16 w-16 text-white/80 mx-auto mb-4" />
                        <span className="text-white/60 text-sm">Article à la une</span>
                      </div>
                    </div>
                  )}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-[#FF6B00] text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {featuredArticle.category}
                      </span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={featuredArticle.date}>{featuredArticle.dateLabel}</time>
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                      <Link
                        href={`/actualites/${featuredArticle.slug}`}
                        className="hover:text-[#155A36] transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      {featuredArticle.excerpt}
                    </p>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {featuredArticle.readTime} de lecture
                      </span>
                      <Button className="bg-[#155A36] hover:bg-[#155A36]/90" asChild>
                        <Link href={`/actualites/${featuredArticle.slug}`}>
                          Lire l&apos;article
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="sticky top-24"
              >
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Catégories
                </h3>
                <ul className="space-y-2">
                  {categories.map((category) => {
                    const isActive = activeCategory === category.name
                    return (
                      <li key={category.name}>
                        <button
                          type="button"
                          onClick={() => setActiveCategory(category.name)}
                          aria-current={isActive ? "page" : undefined}
                          className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition-colors text-left cursor-pointer ${
                            isActive
                              ? "bg-[#155A36] text-white hover:bg-[#155A36]/90"
                              : "hover:bg-muted"
                          }`}
                        >
                          <span>{category.name}</span>
                          <span
                            className={`text-sm px-2 py-0.5 rounded-full ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "text-muted-foreground bg-muted"
                            }`}
                          >
                            {category.count}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-8 p-6 bg-[#0a1628] rounded-xl text-white">
                  <Bell className="h-8 w-8 text-[#FF6B00] mb-4" />
                  <h4 className="font-semibold mb-2">Newsletter</h4>
                  <p className="text-sm text-gray-400 mb-4">
                    Recevez nos dernières actualités directement dans votre boîte mail.
                  </p>

                  {isSubscribed ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2 rounded-lg bg-[#155A36]/20 border border-[#155A36]/50 p-3 text-sm text-white"
                    >
                      <CheckCircle className="h-5 w-5 text-[#22c55e] shrink-0 mt-0.5" />
                      <span>
                        {alreadySubscribed
                          ? "Cette adresse est déjà abonnée à notre newsletter."
                          : "Merci ! Votre abonnement a bien été pris en compte."}
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} noValidate>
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
                      <label htmlFor="newsletter-email" className="sr-only">
                        Adresse email
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (subscribeError) setSubscribeError(null)
                        }}
                        disabled={isSubscribing}
                        placeholder="Votre email"
                        aria-invalid={subscribeError ? true : undefined}
                        aria-describedby={subscribeError ? "newsletter-error" : undefined}
                        className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-500 mb-3 focus:outline-none focus:ring-2 focus:ring-[#FF6B00] disabled:opacity-60"
                      />
                      {TURNSTILE_SITE_KEY && (
                        <div className="mb-3 flex justify-center">
                          <Turnstile
                            ref={turnstileRef}
                            siteKey={TURNSTILE_SITE_KEY}
                            onSuccess={setTurnstileToken}
                            onExpire={() => setTurnstileToken("")}
                            onError={() => setTurnstileToken("")}
                            options={{ theme: "dark", language: "fr", size: "flexible" }}
                          />
                        </div>
                      )}
                      {subscribeError && (
                        <p id="newsletter-error" className="text-xs text-red-400 mb-3">
                          {subscribeError}
                        </p>
                      )}
                      <Button
                        type="submit"
                        disabled={isSubscribing}
                        className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90"
                      >
                        {isSubscribing ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Abonnement...
                          </>
                        ) : (
                          "S'abonner"
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Articles */}
            <div className="lg:col-span-3">
              {activeCategory !== "Tous" && (
                <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
                  <p className="text-sm text-muted-foreground">
                    {filteredArticles.length} article{filteredArticles.length > 1 ? "s" : ""} dans la catégorie{" "}
                    <span className="font-semibold text-[#155A36]">{activeCategory}</span>
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveCategory("Tous")}
                    className="text-[#155A36] hover:text-[#155A36]/80"
                  >
                    Voir tous les articles
                  </Button>
                </div>
              )}

              {filteredArticles.length === 0 ? (
                <div className="text-center py-16 bg-gray-50 rounded-xl">
                  <Newspaper className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Aucun article dans cette catégorie pour le moment.
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredArticles.map((article, index) => (
                    <motion.div
                      key={article.slug}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-[#155A36]/50">
                        <CardHeader>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="bg-[#155A36]/10 text-[#155A36] text-xs font-semibold px-3 py-1 rounded-full">
                              {article.category}
                            </span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </span>
                          </div>
                          <CardTitle className="text-lg hover:text-[#155A36] transition-colors">
                            <Link href={`/actualites/${article.slug}`}>{article.title}</Link>
                          </CardTitle>
                          <CardDescription>{article.excerpt}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <time dateTime={article.date}>{article.dateLabel}</time>
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-[#155A36] hover:text-[#155A36]/80"
                              asChild
                            >
                              <Link href={`/actualites/${article.slug}`}>
                                Lire
                                <ArrowRight className="ml-1 h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

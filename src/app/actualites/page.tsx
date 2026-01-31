"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Calendar,
  Clock,
  Tag,
  TrendingUp,
  Newspaper,
  Bell
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

const featuredArticle = {
  id: 1,
  title: "TechDifrik lance une nouvelle version de CertifFNE avec des fonctionnalités avancées",
  excerpt: "Découvrez les nouvelles fonctionnalités de notre solution phare pour la certification électronique des factures, désormais plus rapide et plus intuitive.",
  date: "15 Janvier 2025",
  readTime: "5 min",
  category: "Produit",
  image: "/images/actualites/certiffne-update.jpg"
}

const articles = [
  {
    id: 2,
    title: "Comment la digitalisation transforme les entreprises ivoiriennes",
    excerpt: "Une analyse approfondie de l'impact de la transformation digitale sur le tissu économique local.",
    date: "10 Janvier 2025",
    readTime: "4 min",
    category: "Tendances"
  },
  {
    id: 3,
    title: "Nouveau partenariat stratégique avec des acteurs du secteur bancaire",
    excerpt: "TechDifrik renforce sa présence dans le secteur financier grâce à de nouvelles collaborations.",
    date: "5 Janvier 2025",
    readTime: "3 min",
    category: "Partenariat"
  },
  {
    id: 4,
    title: "Guide pratique : Se conformer aux exigences fiscales de la DGI",
    excerpt: "Tout ce que vous devez savoir pour assurer la conformité fiscale de votre entreprise.",
    date: "28 Décembre 2024",
    readTime: "7 min",
    category: "Guide"
  },
  {
    id: 5,
    title: "TechDifrik au salon SIETTA 2024 : Retour sur notre participation",
    excerpt: "Revivez les moments forts de notre présence au plus grand salon technologique d'Afrique de l'Ouest.",
    date: "20 Décembre 2024",
    readTime: "4 min",
    category: "Événement"
  },
  {
    id: 6,
    title: "Les 5 tendances tech à suivre en 2025 pour les PME",
    excerpt: "Intelligence artificielle, cloud, cybersécurité... Quelles technologies adopter cette année ?",
    date: "15 Décembre 2024",
    readTime: "6 min",
    category: "Tendances"
  }
]

const categories = [
  { name: "Tous", count: 15 },
  { name: "Produit", count: 5 },
  { name: "Tendances", count: 4 },
  { name: "Partenariat", count: 3 },
  { name: "Événement", count: 2 },
  { name: "Guide", count: 1 }
]

export default function ActualitesPage() {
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
                Actualités <span style={{ color: '#FF6B00' }}>TechDifrik</span>
              </h1>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">
                Restez informé des dernières tendances technologiques, de nos nouveautés produits
                et de nos événements à venir.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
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
                <div className="bg-gradient-to-br from-[#155A36] to-[#0a1628] p-8 md:p-12 flex items-center justify-center min-h-[300px]">
                  <div className="text-center">
                    <TrendingUp className="h-16 w-16 text-white/80 mx-auto mb-4" />
                    <span className="text-white/60 text-sm">Article à la une</span>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-[#FF6B00] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {featuredArticle.category}
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredArticle.date}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredArticle.readTime} de lecture
                    </span>
                    <Button className="bg-[#155A36] hover:bg-[#155A36]/90">
                      Lire l'article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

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
                  {categories.map((category) => (
                    <li key={category.name}>
                      <button className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-muted transition-colors text-left">
                        <span>{category.name}</span>
                        <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                          {category.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-6 bg-[#0a1628] rounded-xl text-white">
                  <Bell className="h-8 w-8 text-[#FF6B00] mb-4" />
                  <h4 className="font-semibold mb-2">Newsletter</h4>
                  <p className="text-sm text-gray-400 mb-4">
                    Recevez nos dernières actualités directement dans votre boîte mail.
                  </p>
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-500 mb-3"
                  />
                  <Button className="w-full bg-[#FF6B00] hover:bg-[#FF6B00]/90">
                    S'abonner
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Articles */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-6">
                {articles.map((article, index) => (
                  <motion.div
                    key={article.id}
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
                        <CardTitle className="text-lg hover:text-[#155A36] transition-colors cursor-pointer">
                          {article.title}
                        </CardTitle>
                        <CardDescription>{article.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {article.date}
                          </span>
                          <Button variant="ghost" size="sm" className="text-[#155A36] hover:text-[#155A36]/80">
                            Lire
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg" className="border-[#155A36] text-[#155A36] hover:bg-[#155A36] hover:text-white">
                  Charger plus d'articles
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

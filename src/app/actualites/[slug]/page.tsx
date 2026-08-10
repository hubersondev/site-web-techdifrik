import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GridBackground } from "@/components/ui/grid-background";
import {
  articles,
  getArticleBySlug,
  getRelatedArticles,
  type Article,
  type ArticleBlock,
} from "@/lib/articles";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedSolutions } from "@/components/sections/related-solutions";
import { blogPostingLd, breadcrumbLd } from "@/lib/structured-data";

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article introuvable",
      description: "Cet article n'existe plus ou a été déplacé.",
      path: `/actualites/${slug}`,
    });
  }
  return buildMetadata({
    title: article.title,
    // Les excerpts sont écrits pour l'affichage et dépassent souvent la limite
    // d'affichage de Google : on les tronque proprement, sauf description dédiée.
    description: article.metaDescription ?? truncateForMeta(article.excerpt),
    path: `/actualites/${article.slug}`,
    ogType: "article",
    keywords: [article.category, "TECHDIFRIK", "actualités"],
    article: { publishedTime: article.date, section: article.category },
    ...(article.image && { image: { url: article.image, alt: article.title } }),
  });
}

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="text-base md:text-lg leading-relaxed text-gray-700">
          {block.text}
        </p>
      );
    case "heading":
      return block.level === 2 ? (
        <h2
          key={index}
          className="text-2xl md:text-3xl font-bold text-[#0a1628] mt-10 mb-4"
        >
          {block.text}
        </h2>
      ) : (
        <h3
          key={index}
          className="text-xl md:text-2xl font-semibold text-[#0a1628] mt-8 mb-3"
        >
          {block.text}
        </h3>
      );
    case "list":
      return (
        <ul key={index} className="space-y-2 list-disc pl-6 text-base md:text-lg text-gray-700">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote
          key={index}
          className="border-l-4 border-[#FF6B00] bg-[#FF6B00]/5 px-6 py-4 my-6 italic text-gray-700"
        >
          <p className="text-lg leading-relaxed">« {block.text} »</p>
          {block.author && (
            <footer className="mt-2 text-sm not-italic text-gray-500">
              — {block.author}
            </footer>
          )}
        </blockquote>
      );
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, 3);

  return (
    <div className="min-h-screen">
      <JsonLd
        data={[
          blogPostingLd(article),
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Actualités", path: "/actualites" },
            { name: article.title, path: `/actualites/${article.slug}` },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-[#0a1628] py-16 md:py-24">
        <GridBackground />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-[#FF6B00] transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour aux actualités
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/50 rounded-full px-3 py-1 text-[#FF6B00] text-xs font-medium">
                <Tag className="h-3 w-3" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-gray-400 text-sm">
                <Calendar className="h-4 w-4" />
                <time dateTime={article.date}>{article.dateLabel}</time>
              </span>
              <span className="inline-flex items-center gap-1 text-gray-400 text-sm">
                <Clock className="h-4 w-4" />
                {article.readTime} de lecture
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              {article.title}
            </h1>

            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      <article className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-5">
            {article.blocks.map((block, index) => renderBlock(block, index))}
          </div>
        </div>
      </article>

      <RelatedSolutions
        title="Nos solutions logicielles"
        subtitle="Les produits TECHDIFRIK qui répondent aux enjeux évoqués dans nos articles."
        background="light"
      />

      {related.length > 0 && (
        <RelatedArticlesSection related={related} />
      )}

      <section className="py-16 bg-gradient-to-br from-[#155A36] to-[#0a1628] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Une question sur cet article ?
            </h2>
            <p className="text-gray-300 mb-8">
              Notre équipe est disponible pour échanger sur vos enjeux digitaux et fiscaux.
            </p>
            <Button
              size="lg"
              className="bg-[#FF6B00] hover:bg-[#FF6B00]/90"
              asChild
            >
              <Link href="/contact">
                Nous contacter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function RelatedArticlesSection({ related }: { related: Article[] }) {
  return (
    <section className="py-16 bg-gray-50 border-t">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0a1628] mb-8 text-center">
          Articles à découvrir
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {related.map((article) => (
            <Card
              key={article.slug}
              className="h-full hover:shadow-lg transition-all duration-300 hover:border-[#155A36]/50"
            >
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
                    {article.dateLabel}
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
          ))}
        </div>
      </div>
    </section>
  );
}

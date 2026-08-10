import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { otherSolutions } from "@/lib/solutions"

type RelatedSolutionsProps = {
  /** Solution à exclure de la liste, sur une page produit. */
  currentSlug?: string
  title?: string
  subtitle?: string
  background?: "light" | "gray"
}

/**
 * Bloc de liens vers les produits maison.
 *
 * Introduit pour faire circuler le maillage interne : hors en-tête et pied de page,
 * chaque page ne renvoyait que vers /contact. Les pages produits ne se citaient
 * jamais entre elles, et /services n'ouvrait sur aucune d'elles.
 */
export function RelatedSolutions({
  currentSlug,
  title = "Nos solutions logicielles",
  subtitle = "Des produits développés en interne pour des besoins métier précis.",
  background = "gray",
}: RelatedSolutionsProps) {
  const solutions = otherSolutions(currentSlug)

  if (solutions.length === 0) return null

  return (
    <section className={`py-16 ${background === "gray" ? "bg-gray-50" : "bg-white"} border-t`}>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0a1628]">{title}</h2>
          <p className="mt-3 text-muted-foreground">{subtitle}</p>
        </div>

        <div
          className={`grid gap-6 max-w-5xl mx-auto ${
            solutions.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {solutions.map((solution) => (
            <Link
              key={solution.slug}
              href={solution.href}
              className="group flex flex-col gap-3 rounded-xl border-2 bg-white p-6 transition-all duration-300 hover:border-[#155A36]/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#155A36]/10">
                <solution.icon className="h-6 w-6 text-[#155A36]" />
              </div>
              <span className="text-lg font-bold text-[#0a1628] group-hover:text-[#155A36] transition-colors">
                {solution.name}
              </span>
              <span className="text-sm text-muted-foreground flex-1">{solution.tagline}</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[#FF6B00]">
                En savoir plus
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

import type { LucideIcon } from "lucide-react";
import { Bird, FileCheck, Truck } from "lucide-react";

/**
 * Référentiel des produits édités par TECHDIFRIK, réduit à ce qu'un lien a besoin
 * de connaître.
 *
 * `solutions/page.tsx` conserve son propre tableau, plus riche (fonctionnalités,
 * couleurs, badges), destiné à sa grille de présentation.
 */

export type SolutionSummary = {
  slug: string;
  name: string;
  /** Accroche d'une ligne, affichée sous le nom dans les blocs de liens. */
  tagline: string;
  href: string;
  icon: LucideIcon;
};

export const solutionSummaries: SolutionSummary[] = [
  {
    slug: "certiffne",
    name: "CertifFNE",
    tagline: "Certification électronique de vos factures, conforme aux exigences de la DGI.",
    href: "/solutions/certiffne",
    icon: FileCheck,
  },
  {
    slug: "logafrik",
    name: "LOGAFRIK",
    tagline: "Gestion de transport et de fret : flotte, chauffeurs et livraisons.",
    href: "/solutions/logafrik",
    icon: Truck,
  },
  {
    slug: "gestavi",
    name: "GESTAVI",
    tagline: "Gestion de ferme avicole : cycles d'élevage, sanitaire et rentabilité.",
    href: "/solutions/gestavi",
    icon: Bird,
  },
];

/** Toutes les solutions, hormis celle passée en argument. */
export function otherSolutions(currentSlug?: string): SolutionSummary[] {
  if (!currentSlug) return solutionSummaries;
  return solutionSummaries.filter((solution) => solution.slug !== currentSlug);
}

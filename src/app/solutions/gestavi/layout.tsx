import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "GESTAVI — Logiciel de gestion de ferme avicole",
  description:
    "GESTAVI : pilotez votre ferme avicole avec précision. Suivi des cycles d'élevage, alimentation, vaccinations, production et rentabilité. Conçu pour les éleveurs de poulets et pondeuses en Côte d'Ivoire.",
  path: "/solutions/gestavi",
  keywords: ["GESTAVI", "ferme avicole", "élevage poulet", "pondeuses", "aviculture", "Côte d'Ivoire"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

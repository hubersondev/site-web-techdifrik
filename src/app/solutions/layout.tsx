import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos solutions",
  description:
    "Découvrez les solutions logicielles TECHDIFRIK : CertifFNE pour la conformité FNE, Logafrik et autres produits pour digitaliser votre activité en Côte d'Ivoire.",
  path: "/solutions",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

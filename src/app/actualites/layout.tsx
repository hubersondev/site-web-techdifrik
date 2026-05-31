import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Actualités",
  description:
    "Suivez l'actualité de TECHDIFRIK : nouveautés CertifFNE, analyses sur la transformation digitale en Côte d'Ivoire et guides pratiques pour les entreprises.",
  path: "/actualites",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

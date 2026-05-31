import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "Découvrez TECHDIFRIK, entreprise IT basée à Abidjan : notre mission, nos valeurs et notre équipe dédiée à la transformation digitale des entreprises en Côte d'Ivoire.",
  path: "/a-propos",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

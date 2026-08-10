import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "TECHDIFRIK, entreprise IT basée à Abidjan : notre mission, nos valeurs et l'équipe qui accompagne la transformation digitale en Côte d'Ivoire.",
  path: "/a-propos",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

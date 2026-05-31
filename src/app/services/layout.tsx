import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos services IT",
  description:
    "Développement logiciel sur mesure, cloud, cybersécurité, intégration ERP, business intelligence : nos services IT pour digitaliser votre entreprise en Côte d'Ivoire.",
  path: "/services",
  keywords: ["développement logiciel", "cloud", "cybersécurité", "ERP", "business intelligence", "Abidjan"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

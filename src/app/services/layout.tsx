import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos services IT",
  description:
    "Développement sur mesure, cloud, cybersécurité, intégration ERP et business intelligence : nos services IT pour digitaliser votre entreprise.",
  path: "/services",
  keywords: ["développement logiciel", "cloud", "cybersécurité", "ERP", "business intelligence", "Abidjan"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

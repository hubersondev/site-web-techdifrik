import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "CertifFNE — Certification électronique des factures",
  description:
    "CertifFNE : interface entre vos logiciels de facturation et la plateforme FNE de la DGI. Conforme aux exigences fiscales ivoiriennes. Demandez une démo.",
  path: "/solutions/certiffne",
  keywords: ["CertifFNE", "FNE", "DGI", "facturation électronique", "conformité fiscale", "Côte d'Ivoire"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

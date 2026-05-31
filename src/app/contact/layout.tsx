import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez TECHDIFRIK pour vos projets IT, une démo de CertifFNE ou un devis. Notre équipe est à votre écoute à Abidjan, Côte d'Ivoire.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

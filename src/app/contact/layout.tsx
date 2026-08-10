import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez TECHDIFRIK pour vos projets IT, une démo de CertifFNE ou un devis. Notre équipe est à votre écoute à Abidjan, Côte d'Ivoire.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  // Injecté depuis le layout : la page contact est un composant client.
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      {children}
    </>
  );
}

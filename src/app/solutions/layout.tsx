import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nos solutions",
  description:
    "Les solutions logicielles TECHDIFRIK : CertifFNE pour la conformité FNE, LOGAFRIK pour le transport et GESTAVI pour l'aviculture.",
  path: "/solutions",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "LOGAFRIK — Logiciel de gestion de transport et de fret",
  description:
    "LOGAFRIK : pilotez vos camions et conteneurs en temps réel. Suivi GPS, gestion des chauffeurs, bons de livraison numériques. Pour transporteurs ivoiriens.",
  path: "/solutions/logafrik",
  keywords: ["LOGAFRIK", "gestion transport", "fret", "camion", "conteneur", "GPS flotte", "Côte d'Ivoire"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

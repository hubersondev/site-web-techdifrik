import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "LOGAFRIK — Logiciel de gestion de transport et de fret",
  description:
    "LOGAFRIK : pilotez votre flotte de camions et conteneurs en temps réel. Suivi GPS, gestion chauffeurs, bons de livraison numériques, reporting de flotte. Conçu pour les transporteurs en Côte d'Ivoire.",
  path: "/solutions/logafrik",
  keywords: ["LOGAFRIK", "gestion transport", "fret", "camion", "conteneur", "GPS flotte", "Côte d'Ivoire"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

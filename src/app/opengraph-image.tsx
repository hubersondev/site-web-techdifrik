import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

// Image de partage par défaut du site, héritée par toutes les routes qui ne
// définissent pas la leur. Générée à la compilation : aucun fichier binaire à
// maintenir, et le visuel suit automatiquement la charte définie ici.
//
// Contraintes Satori (le moteur de rendu de next/og) : flexbox uniquement,
// `display: "flex"` explicite sur tout conteneur à plusieurs enfants, et pas de
// `filter: blur()` — les halos sont donc des cercles en opacité réduite.

export const alt = `${siteConfig.name} — Transformation digitale en Côte d'Ivoire`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DARK = "#0a1628";
const GREEN = "#155A36";
const ORANGE = "#FF6B00";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: DARK,
          padding: "68px 72px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
        }}
      >
        {/* Halos décoratifs */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: -170,
            right: -110,
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundColor: GREEN,
            opacity: 0.5,
          }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: -230,
            left: -150,
            width: 420,
            height: 420,
            borderRadius: 9999,
            backgroundColor: ORANGE,
            // Au-delà de ~0.12, l'orange virait au brun terne sur le fond sombre.
            opacity: 0.1,
          }}
        />

        {/* Haut : localisation */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 9999,
              backgroundColor: ORANGE,
            }}
          />
          <div
            style={{
              display: "flex",
              color: "#e5e7eb",
              fontSize: 26,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Abidjan · Côte d&apos;Ivoire
          </div>
        </div>

        {/* Centre : marque et accroche */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#ffffff",
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              width: 132,
              height: 8,
              backgroundColor: ORANGE,
              borderRadius: 9999,
              marginTop: 26,
              marginBottom: 26,
            }}
          />
          <div
            style={{
              display: "flex",
              color: "#d1d5db",
              fontSize: 40,
              fontWeight: 400,
              lineHeight: 1.3,
              maxWidth: 900,
            }}
          >
            Transformation digitale des entreprises
          </div>
        </div>

        {/* Bas : expertises et domaine */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", color: "#9ca3af", fontSize: 25 }}>
            Développement · Cloud · Cybersécurité · CertifFNE
          </div>
          <div
            style={{
              display: "flex",
              color: ORANGE,
              fontSize: 25,
              fontWeight: 600,
            }}
          >
            {siteConfig.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

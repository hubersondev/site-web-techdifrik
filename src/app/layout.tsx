import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/providers/motion-provider";
import { AnalyticsProvider } from "@/components/providers/analytics-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/constants";
import { gtmContainerId, isPreviewDeployment } from "@/lib/env";
import { localBusinessLd, organizationLd } from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Les balises og:image / twitter:image proviennent de src/app/opengraph-image.tsx
// (convention Next.js, héritée par toutes les routes). Ne pas les redéclarer ici :
// l'ancienne valeur pointait vers /images/og-image.png, un fichier absent du dépôt.

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Transformation digitale en Côte d'Ivoire`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "TECHDIFRIK",
    "solutions digitales",
    "Côte d'Ivoire",
    "CertifFNE",
    "FNE",
    "DGI",
    "facturation électronique",
    "digitalisation",
    "transformation numérique",
    "conseil IT",
    "Abidjan",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  applicationName: siteConfig.name,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: {
    canonical: siteConfig.url,
    // Rend le flux détectable par les agrégateurs sans passer par la page actualités.
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: `${siteConfig.name} — Actualités` },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  // Les URL de preview dupliqueraient le site de production : elles sont exclues
  // de l'index. Le défaut reste « indexable » — voir isPreviewDeployment.
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      },
};

export const viewport: Viewport = {
  themeColor: "#0a1628",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased`}>
        {/* Repli Google Tag Manager pour les navigateurs sans JavaScript.
            À la différence du chargement piloté par <AnalyticsProvider>, cet appel
            part sans consentement : sans JavaScript, le bandeau ne peut pas
            s'afficher et aucun choix ne peut être recueilli. Écarté des previews,
            comme le reste de la mesure d'audience. */}
        {!isPreviewDeployment && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmContainerId}`}
              title="Google Tag Manager"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        {/* Identité de l'entreprise, présente sur toutes les pages. Les schémas
            propres à chaque contenu (article, produit, FAQ) sont posés par les pages. */}
        <JsonLd data={[organizationLd, localBusinessLd]} />
        <MotionProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
        {/* La mesure d'audience est écartée des previews, qui fausseraient les
            statistiques de production. Sans identifiant, ni bandeau ni script. */}
        <AnalyticsProvider
          gaId={isPreviewDeployment ? undefined : process.env.NEXT_PUBLIC_GA_ID}
          gtmId={isPreviewDeployment ? undefined : gtmContainerId}
        />
      </body>
    </html>
  );
}

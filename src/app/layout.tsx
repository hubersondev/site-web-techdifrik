import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/providers/motion-provider";
import { siteConfig } from "@/lib/constants";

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
  alternates: { canonical: siteConfig.url },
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
  robots: {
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

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo_techdifrik.png`,
  description: siteConfig.description,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cocody Riviera Palmeraie, Rue Ministre",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  sameAs: [siteConfig.social.linkedin, siteConfig.social.twitter, siteConfig.social.facebook],
};

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.url}#localbusiness`,
  name: siteConfig.name,
  image: `${siteConfig.url}/images/logo_techdifrik.png`,
  url: siteConfig.url,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cocody Riviera Palmeraie, Rue Ministre",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
  areaServed: { "@type": "Country", name: "Côte d'Ivoire" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd) }}
        />
        <MotionProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}

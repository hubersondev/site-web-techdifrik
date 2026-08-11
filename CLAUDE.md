# TECHDIFRIK - Site Web

## Description du projet

Site web vitrine pour TECHDIFRIK, une entreprise IT basée en Côte d'Ivoire spécialisée dans la transformation digitale des entreprises.

## Stack technique

- **Framework**: Next.js 16 (App Router)
- **Langage**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Composants UI**: Radix UI + shadcn/ui
- **Icônes**: Lucide React

## Structure du projet

```
src/
├── app/                    # Pages (App Router)
│   ├── page.tsx           # Accueil
│   ├── a-propos/          # À propos
│   ├── services/          # Nos services
│   ├── solutions/         # Nos solutions
│   │   └── certiffne/     # Page CertifFNE
│   ├── actualites/        # Actualités
│   ├── contact/           # Contact
│   ├── mentions-legales/  # Mentions légales
│   └── politique-confidentialite/  # Politique de confidentialité
├── components/
│   ├── layout/            # Header, Footer
│   ├── sections/          # Sections réutilisables (Hero, CTA, Stats, etc.)
│   └── ui/                # Composants UI (Button, Card, etc.)
├── lib/
│   ├── constants.ts       # Configuration du site (nom, contact, navigation)
│   └── utils.ts           # Utilitaires
└── public/
    └── images/            # Images et logo
```

## Palette de couleurs

- **Fond sombre**: `#0a1628`
- **Vert principal**: `#155A36`
- **Orange accent**: `#FF6B00`
- **Texte clair**: `#ffffff`
- **Texte gris**: `#9ca3af` (gray-400)

## Informations de contact

- **Email**: info@techdifrik.com
- **Téléphone**: +225 07 79 92 48 06 (principal) / +225 07 16 84 41 12
- **Adresse**: Cocody, Abidjan – Côte d'Ivoire

## Produit phare

**CertifFNE** - Solution de certification électronique des factures conforme aux exigences de la DGI (Direction Générale des Impôts) de Côte d'Ivoire. Interface entre les logiciels de facturation et la plateforme FNE.

## Commandes utiles

```bash
# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer le build de production
npm start

# Linter
npm run lint
```

## Notes de développement

- Toujours utiliser les couleurs définies dans la palette
- Les animations utilisent Framer Motion avec `whileInView` pour les effets au scroll
- Le menu actif est détecté via `usePathname()` de Next.js
- Les informations de contact sont centralisées dans `src/lib/constants.ts`
- Le site est responsive (mobile-first avec breakpoints md: et lg:)

# Audit SEO — Site TECHDIFRIK

> **Date de l'audit** : 10 août 2026
> **Méthode** : analyse du code source **et** du HTML réellement généré par `npm run build` (30 pages prérendues), afin de juger le rendu effectif et non les intentions du code.
> **Version auditée** : Next.js 16.2.3 (App Router, Turbopack) — commit `e6c9464`
> **Note globale** : **55 / 100** (11,0/20)
>
> ⚠️ **Révision du 10/08/2026** — La vérification DNS/production a révélé un blocage d'indexation
> majeur (§2.0) initialement sous-estimé et classé en point mineur. Note révisée de 64 à 55/100.

---

## Sommaire

- [1. Points forts](#1-points-forts)
- [2. Problèmes critiques](#2-problèmes-critiques)
- [3. Problèmes majeurs](#3-problèmes-majeurs)
- [4. Points mineurs](#4-points-mineurs)
- [5. Notation détaillée](#5-notation-détaillée)
- [6. Plan d'amélioration priorisé](#6-plan-damélioration-priorisé)
- [7. Suivi d'avancement](#7-suivi-davancement)

---

## 1. Points forts

| Élément | État | Détail |
|---|---|---|
| Métadonnées par page | ✅ | Les 13 pages ont un `title` + `description` rédigés à la main |
| URL canoniques | ✅ | Absolues et correctes sur toutes les pages |
| `sitemap.xml` | ✅ | Dynamique : 12 routes statiques + 9 articles (`src/app/sitemap.ts`) |
| `robots.txt` | ✅ | Généré, `/api/` et `/_next/` bloqués, sitemap déclaré |
| Rendu | ✅ | 30 pages en SSG → HTML complet pour les crawlers |
| Images | ✅ | `next/image` partout, **0 balise `<img>` brute**, `sizes` + `priority` renseignés |
| Attributs `alt` | ✅ | Présents sur les 10 images du site |
| Structure Hn | ✅ | Exactement 1 `<h1>` par page, hiérarchie h2/h3 cohérente |
| Polices | ✅ | `next/font` (Inter) → aucun CLS de police |
| Divers | ✅ | `lang="fr"`, HSTS, en-têtes de sécurité, `compress: true` |
| JSON-LD | ⚠️ | `Organization` + `LocalBusiness` présents (bonne base SEO local Abidjan) |

---

## 2. Problèmes critiques

### 2.0 — 🚨 BLOQUANT : les canoniques pointent vers un domaine qui n'existe pas

**C'est le problème le plus grave du site. Il empêche purement et simplement l'indexation.**

Vérifications effectuées le 10/08/2026 :

```
# Résolution DNS
techdifrik.ci        → AUCUNE RÉSOLUTION (timeout, pas d'enregistrement)
www.techdifrik.ci    → AUCUNE RÉSOLUTION
techdifrik.com       → 216.198.79.1        (IP Vercel)
www.techdifrik.com   → 216.198.79.65 / 64.29.17.65  (IP Vercel)

# En-têtes de production
$ curl -I https://techdifrik.com
HTTP/1.1 308 Permanent Redirect
Location: https://www.techdifrik.com/
Server: Vercel

# HTML RÉELLEMENT SERVI en production sur www.techdifrik.com
<title>TECHDIFRIK — Transformation digitale en Côte d'Ivoire</title>
rel="canonical" href="https://techdifrik.ci"        ← domaine mort
property="og:url" content="https://techdifrik.ci"   ← domaine mort
```

**Diagnostic** : le site est en production sur **`https://www.techdifrik.com`** (Vercel), mais
`src/lib/constants.ts:4` déclare `url: "https://techdifrik.ci"`. Comme `src/app/layout.tsx:20`
alimente `metadataBase` depuis cette constante, **la valeur erronée se propage à tout le SEO** :
canoniques, `og:url`, `sitemap.xml` et `robots.txt`.

**Conséquences concrètes :**

1. **Non-indexation** — Sur chaque page de `www.techdifrik.com`, Google lit une canonique qui
   désigne `techdifrik.ci`. Il suit cette instruction, tente d'explorer `techdifrik.ci`, et échoue
   au DNS. Statut GSC attendu : *« URL envoyée avec balise canonical d'exclusion »* ou
   *« Page en double, Google n'a pas choisi la même URL canonique »* → **les pages ne s'indexent pas**.
2. **Sitemap rejeté par la Search Console** — Un `sitemap.xml` listant des URL `techdifrik.ci`
   soumis dans une propriété `techdifrik.com` déclenche l'erreur *« Le sitemap contient des URL
   non autorisées »*. La soumission échoue tant que ce n'est pas corrigé.
3. **Partages sociaux cassés** — `og:url` pointe vers un domaine mort, en plus de l'absence
   d'`og:image` (§2.1).

**Correction** : une seule ligne, `src/lib/constants.ts:4` →
`url: "https://www.techdifrik.com"` (avec `www`, puisque la production redirige `techdifrik.com`
vers `www.techdifrik.com` en 308). Puis redéployer.

> **Décision préalable requise** : si `techdifrik.ci` est le domaine cible à terme, il faut
> l'acheter/configurer et planifier une migration propre (301 de `.com` vers `.ci`, changement
> d'adresse dans GSC). En attendant, la canonique **doit** désigner le domaine réellement en ligne.

**Fichiers concernés** : `src/lib/constants.ts:4` (→ propagation vers `src/app/layout.tsx`,
`src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/seo.ts`)

---

### 2.1 — `og:image` absent sur 100 % des pages

Le HTML généré ne contient **aucune** balise `og:image` ni `twitter:image`, sur aucune page :

```
/ → og:title, og:description, og:url, og:site_name, og:locale, og:type ... et rien d'autre
```

**Cause** : `src/lib/seo.ts:24` redéclare l'objet `openGraph` complet. Next.js **ne fusionne pas** les sous-objets de metadata entre layout parent et page enfant — l'objet enfant écrase intégralement celui de `src/app/layout.tsx:44`, y compris son tableau `images`.

**Cause aggravante** : `/images/og-image.png`, référencé en `src/app/layout.tsx:16`, **n'existe pas dans `public/`**. Même sans le bug d'écrasement, l'image renverrait un 404.

**Impact** : tout partage sur WhatsApp, LinkedIn ou Facebook affiche un lien nu, sans visuel. C'est le canal d'acquisition principal en Côte d'Ivoire — perte de CTR social très lourde, pour deux corrections triviales.

**Fichiers concernés** : `src/lib/seo.ts`, `src/app/layout.tsx`, `public/images/`

---

### 2.2 — Le `<h1>` de la page d'accueil ne contient aucun mot-clé

`src/components/sections/hero.tsx:112` :

```
<h1>Nous aidons votre entreprise à</h1>
```

Le mot rotatif (« digitaliser… ») est placé dans un `<motion.span>` **hors** du `h1`. Le signal sémantique le plus fort du site — le H1 de la homepage — est donc une phrase tronquée, sans « transformation digitale », sans « Côte d'Ivoire », sans « IT ».

**Fichier concerné** : `src/components/sections/hero.tsx:112`

---

## 3. Problèmes majeurs

### 3.1 — Données structurées : le contenu existe, le balisage manque

Seuls `Organization` et `LocalBusiness` sont présents (`src/app/layout.tsx:69-118`). Manquent, alors que **le contenu est déjà disponible dans le code** :

| Schéma manquant | Contenu déjà présent | Gain perdu |
|---|---|---|
| `Article` / `BlogPosting` | 9 articles avec `date`, `excerpt`, `image` (`src/lib/articles.ts`) | Google Actualités, Discover |
| `FAQPage` | 3 blocs FAQ (`solutions/certiffne/page.tsx:80`, `logafrik`, `gestavi`) | Rich snippets FAQ en SERP |
| `BreadcrumbList` | Arborescence claire | Fil d'Ariane dans les SERP |
| `SoftwareApplication` | CertifFNE, LOGAFRIK, GESTAVI | Encart produit |
| `Review` / `AggregateRating` | `testimonials` possède déjà un champ `rating` (`src/lib/constants.ts`) | ⭐ étoiles en SERP |
| `Service` | 10 services dans `src/lib/services.ts` | Meilleure compréhension de l'offre |

---

### 3.2 — Titres incohérents entre pages

Le `title: "Nos solutions"` de `src/app/solutions/layout.tsx:5` **annule le `template`** du layout racine pour tous ses segments enfants :

```
/a-propos             → "À propos | TECHDIFRIK"                    ✅
/solutions            → "Nos solutions | TECHDIFRIK"               ✅
/solutions/certiffne  → "CertifFNE — Certification..."             ❌ marque absente
/solutions/logafrik   → "LOGAFRIK — Logiciel de gestion..."        ❌
/solutions/gestavi    → "GESTAVI — Logiciel de gestion..."         ❌
/actualites/[slug]    → "TECHDIFRIK dévoile MyTDFRIK, ..."         ❌
```

À l'inverse, l'accueil **duplique** la marque en OpenGraph :
`og:title = "TECHDIFRIK — Transformation digitale en Côte d'Ivoire | TECHDIFRIK"`

**Fichiers concernés** : `src/app/solutions/layout.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`

---

### 3.3 — Performance / Core Web Vitals (facteur de classement direct)

```
public/videos/video_certiffne.mp4     16 Mo   ← chargée sur l'ACCUEIL, sans poster
public/images/about/notre-vision.png  1,9 Mo
public/images/about/notre-mission.png 1,8 Mo
------------------------------------------------
(comparaison : les 9 images /services en WebP = 748 Ko au total)
```

- La vidéo de **16 Mo** (`src/components/sections/video-presentation.tsx:61`) n'a pas d'attribut `poster`, et est référencée sur **deux** pages : l'accueil et `/solutions/certiffne`.
- **3,7 Mo de PNG** sur `/a-propos`, alors que tout le reste du site est déjà optimisé en WebP — incohérence évidente.

> **Correction du 10/08/2026** — La formulation initiale (« 16 Mo chargés sur l'accueil ») était
> inexacte : `preload="metadata"` ne télécharge que l'en-tête du fichier, pas les 16 Mo. Le poids
> pesait donc sur les visiteurs qui lançaient la lecture, et non sur le chargement initial. Le
> problème restait réel — un poster manquant et 16 Mo pour 77 s de vidéo affichée dans un cadre de
> quelques centaines de pixels — mais son effet sur le LCP était surestimé. Le gain de performance
> le plus certain venait des PNG de `/a-propos`, visibles au scroll.

---

### 3.4 — Deux liens morts sur toutes les pages

`src/lib/constants.ts:29-30` déclare dans le footer :

```js
{ name: "Maintenance", href: "/services#maintenance" },
{ name: "Formation",   href: "/services#formation" },
```

Or `src/app/services/page.tsx` ne contient **aucun attribut `id=`**. Ces deux ancres ne mènent nulle part, sur l'intégralité du site.

---

### 3.5 — Maillage interne contextuel quasi inexistant

Le maillage global via header/footer fonctionne (12 destinations distinctes depuis l'accueil). Mais **dans le corps du contenu**, chaque page ne pointe que vers `/contact` :

- `/services` (10 services détaillés) → **aucun lien** vers `/solutions/certiffne`, `logafrik` ou `gestavi`
- Les 3 pages solutions ne se lient **jamais** entre elles
- Les 9 articles ne pointent vers aucune page produit

Conséquence : le PageRank interne ne circule pas vers les pages qui doivent convertir.

---

## 4. Points mineurs

| # | Point | Détail |
|---|---|---|
| 4.1 | Descriptions tronquées | Limite Google ~155-160 car. : `/solutions/gestavi` 218, `/solutions/logafrik` 209, `/` 183, `/a-propos` 179, `/services` 175 |
| 4.2 | ~~Pas de `manifest.webmanifest`~~ | ✅ Sprint 4 |
| 4.3 | ~~Pas de flux RSS/Atom~~ | ✅ Sprint 4 — `/rss.xml`, déclaré en `alternate` sur 22 pages |
| 4.4 | ~~OG article incomplet~~ | ✅ Sprint 2 |
| 4.5 | ~~Directive `Host:` non standard~~ | ✅ Sprint 4 — retirée |
| 4.6 | ~~`siteConfig.url` en dur~~ | **Reclassé en §2.0 — problème critique bloquant, et non mineur.** Reste valable pour la partie « garde `noindex` hors production » |
| 4.7 | Assets de template inutilisés | 5 SVG dans `public/` : `next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg` |

---

## 5. Notation détaillée

### État initial (10/08/2026, avant travaux)

| Dimension | Note | Pondération | Commentaire |
|---|---|---|---|
| Technique & indexabilité | 8/20 | 20 % | Outillage excellent (SSG, sitemap, robots) mais **canoniques vers un domaine mort** (§2.0) → indexation bloquée |
| Métadonnées | 12/20 | 25 % | Bien rédigées mais `og:image` mort partout |
| Données structurées | 8/20 | 15 % | Base locale seule, tout le reste manquant |
| Contenu & sémantique | 14/20 | 25 % | Riche, mais H1 accueil vide et maillage plat |
| Performance | 11/20 | 15 % | Bonnes pratiques annulées par 16 Mo + 3,7 Mo |
| **Total pondéré** | **11,0/20** | **100 %** | **≈ 55/100** |

### Après les sprints 0 à 4

| Dimension | Avant | Après | Ce qui a changé |
|---|---|---|---|
| Technique & indexabilité | 8/20 | **18/20** | Domaine canonique corrigé, garde `noindex` sur les previews, URL externalisée, RSS, manifest |
| Métadonnées | 12/20 | **17/20** | `og:image` sur 22 pages, titres uniformisés, descriptions sous 160 car. |
| Données structurées | 8/20 | **18/20** | BlogPosting, FAQPage, BreadcrumbList, SoftwareApplication, Review |
| Contenu & sémantique | 14/20 | **17/20** | H1 d'accueil porteur, maillage contextuel sur 13 pages, ancres réparées |
| Performance | 11/20 | **17/20** | `public/` réduit de 72 %, vidéo hors du chemin critique |
| **Total pondéré** | **11,0/20** | **17,4/20** | **55 → ≈ 87/100** |

> Ces notes portent sur ce qui est **vérifiable dans le code et le HTML généré**. Elles ne
> préjugent ni du positionnement réel, ni des scores Core Web Vitals de terrain, ni de
> l'éligibilité aux résultats enrichis — trois choses qui ne se mesurent qu'en ligne, sur
> plusieurs semaines. Voir « Reste à faire » de chaque sprint.

**Lecture de l'état initial** : les fondations techniques étaient bien construites — SSG, sitemap
dynamique, `next/image` généralisé, JSON-LD local. Mais elles étaient **neutralisées par une seule
ligne de configuration** (§2.0) qui rendait le site inindexable. Le potentiel réel du site était
donc très supérieur à sa note, et la correction la plus rentable a coûté une ligne.

**Deux actions restent bloquantes et hors code** : déployer (la correction du domaine n'a aucun
effet tant qu'elle n'est pas en ligne), puis créer la propriété Search Console — voir Sprint 0.

---

## 6. Plan d'amélioration priorisé

### Sprint 0 — 🚨 URGENT : débloquer l'indexation (< 1 h) → cible **~62/100**

**À faire avant toute autre action SEO, y compris avant la Search Console.**

| # | Action | Fichier / Outil |
|---|---|---|
| 0.1 | Trancher le domaine officiel : `www.techdifrik.com` (en ligne) ou `techdifrik.ci` (à configurer) | Décision métier |
| 0.2 | Corriger `url:` avec le domaine réellement servi | `src/lib/constants.ts:4` |
| 0.3 | Redéployer et vérifier la canonique servie en production | Vercel + `curl` |
| 0.4 | Créer la propriété Search Console — **type « Domaine »** (validation DNS TXT : couvre www, non-www, http et https en une fois) | Google Search Console |
| 0.5 | Soumettre `sitemap.xml`, puis « Inspection d'URL » → *Demander une indexation* sur l'accueil et les 3 pages solutions | Google Search Console |

> **Pourquoi la Search Console vient après 0.2 et non avant** : un sitemap listant des URL
> `techdifrik.ci` soumis dans une propriété `techdifrik.com` est rejeté (*« URL non autorisées »*).
> Corriger d'abord évite un échec de soumission garanti.

### Sprint 1 — Impact fort / effort faible → cible **~72/100**

| # | Action | Fichier(s) |
|---|---|---|
| 1 | **Corriger `buildMetadata`** : injecter `images` dans `openGraph` **et** `twitter` à chaque appel, avec override possible par page | `src/lib/seo.ts` |
| 2 | **Créer l'image OG 1200×630** manquante + variantes par produit (CertifFNE, LOGAFRIK, GESTAVI) | `public/images/` |
| 3 | **Réécrire le H1 de l'accueil** : englober le mot rotatif dans le `h1`, ou H1 statique riche en mots-clés + animation en sous-titre | `src/components/sections/hero.tsx:112` |
| 4 | **Uniformiser les titres** : retirer le `title` de `solutions/layout.tsx` (ou y ajouter un `template`) ; dédupliquer la marque sur l'accueil | `src/app/solutions/layout.tsx`, `src/app/page.tsx` |
| 5 | **Corriger les 2 ancres mortes** : ajouter `id="maintenance"` / `id="formation"` | `src/app/services/page.tsx` |
| 6 | **Raccourcir les 5 descriptions** > 160 caractères | layouts concernés |

### Sprint 2 — Données structurées → cible **~84/100**

| # | Action |
|---|---|
| 7 | `Article` / `BlogPosting` sur les 9 articles + OG `article:*` |
| 8 | `FAQPage` sur les 3 pages solutions (FAQ déjà rédigées) |
| 9 | `BreadcrumbList` sur toutes les pages profondes |
| 10 | `SoftwareApplication` sur CertifFNE / LOGAFRIK / GESTAVI |
| 11 | `Review` + `AggregateRating` sur `/temoignages` (champ `rating` déjà présent) |

### Sprint 3 — Performance → cible **~91/100**

| # | Action |
|---|---|
| 12 | Compresser la vidéo (16 Mo → ~2-3 Mo en H.264/WebM) + attribut `poster` + chargement différé au scroll |
| 13 | Convertir `notre-mission.png` et `notre-vision.png` en WebP (3,7 Mo → ~200 Ko) |
| 14 | Purger les 5 SVG de template inutilisés |

### Sprint 4 — Contenu & autorité

| # | Action |
|---|---|
| 15 | Maillage contextuel : `/services` → solutions, solutions entre elles, articles → produits |
| 16 | Flux RSS + `manifest.webmanifest` |
| 17 | `NEXT_PUBLIC_SITE_URL` en variable d'env + `noindex` automatique hors production |
| 18 | Google Business Profile pour le SEO local Abidjan (la Search Console est traitée en Sprint 0) |

### Hors plan — Mesure d'audience GA4 (11/08/2026)

`@next/third-parties` 16.3.0 installé, `GoogleAnalytics` câblé en **opt-in strict**.

**Pourquoi l'opt-in strict et non le seul mode consentement** : la politique de confidentialité
annonçait déjà des « cookies analytiques » et le consentement, alors qu'aucun outil de mesure
n'était installé et qu'aucun mécanisme de recueil n'existait. Charger GA4 d'emblée, même bridé
par le mode consentement, aurait émis des requêtes vers Google avant tout accord. Ici le script
n'est pas chargé du tout tant que l'acceptation n'est pas donnée.

Le conteneur **Google Tag Manager `GTM-57QDCMZX`** est chargé par le même mécanisme
(`gtmContainerId` dans `src/lib/env.ts`, surchargeable par `NEXT_PUBLIC_GTM_ID`).

Le snippet officiel de Google, destiné au `<head>`, n'a **pas** été collé tel quel : il se
déclenche au parsing du document, donc avant que le moindre choix ait pu être exprimé, ce qui
aurait vidé de son sens le bandeau et contredit la politique de confidentialité. Le composant
`GoogleTagManager` charge le même conteneur après hydratation, et seulement si le consentement
est accordé.

Le `<noscript>` du snippet a en revanche été ajouté dans le `<body>` du layout racine, sur
décision de l'équipe. Conséquence assumée : pour un navigateur sans JavaScript, le bandeau ne
peut pas s'afficher, donc cet appel part **sans consentement**. La section 8 de la politique de
confidentialité mentionne explicitement cette exception, afin que le texte reste exact. Il est
également écarté des previews, comme le reste de la mesure d'audience.

À surveiller : de nombreux robots n'exécutent pas JavaScript et déclencheront donc ce repli, ce
qui peut gonfler les statistiques d'un trafic non humain. Si les chiffres paraissent aberrants,
c'est la première piste à examiner.

> **Attention au double comptage** : si le conteneur GTM contient déjà une balise GA4, laisser
> `NEXT_PUBLIC_GA_ID` vide. Renseigner les deux ferait compter chaque page vue deux fois.

| Élément | Emplacement |
|---|---|
| Stockage du choix, signaux mode consentement v2 | `src/lib/consent.ts` |
| Montage conditionnel de GA4 | `src/components/providers/analytics-provider.tsx` |
| Bandeau | `src/components/ui/cookie-banner.tsx` |
| Retrait du consentement (lien « Cookies », pied de page) | `src/components/ui/consent-preferences-button.tsx` |
| Section 8 réécrite : GA4 nommé, finalité, 14 mois, retrait | `politique-confidentialite/page.tsx` |

Choix de conception :
- Le choix est conservé dans `localStorage`, non dans un cookie : mémoriser un refus ne doit pas
  déposer l'objet même que l'utilisateur vient de refuser.
- « Refuser » et « Accepter » ont le même poids visuel — un refus rendu plus difficile vicierait
  le consentement.
- Les signaux du mode consentement sont poussés **de façon synchrone** au clic, avant le rendu
  qui monte GA4, pour ne pas dépendre de l'ordre entre les effets React et le téléchargement de
  `gtag.js`. Les signaux publicitaires restent refusés en toutes circonstances.
- `useSyncExternalStore` plutôt qu'un `useState` dans un effet : c'est le mécanisme prévu pour
  lire un stockage externe sans écart d'hydratation, et la règle `react-hooks/set-state-in-effect`
  rejetait l'autre approche.
- Aucune mesure sur les previews, qui fausseraient les statistiques de production.

Vérifié sur le serveur de production local, avec `NEXT_PUBLIC_GA_ID` défini : **zéro** requête
vers `googletagmanager` ou `google-analytics` dans le HTML servi, et aucun appel `gtag(`.

**Reste à valider à la main** (aucun navigateur disponible dans la session) : affichage du
bandeau, chargement effectif de GA4 après clic sur « Accepter », absence de requête après
« Refuser », persistance du choix et réouverture via le lien « Cookies ». Procédure : renseigner
`NEXT_PUBLIC_GA_ID`, lancer `npm run dev`, puis observer l'onglet Réseau filtré sur
`googletagmanager`.

---

## 7. Suivi d'avancement

### Sprint 0 — 🚨 Débloquer l'indexation
- [x] 0.1 Trancher le domaine officiel → **`https://www.techdifrik.com`** (décidé le 10/08/2026)
- [x] 0.2 Corriger `siteConfig.url` (`src/lib/constants.ts:4`) — vérifié au build : 21 URL du
      sitemap, robots.txt et les 13 canoniques migrés ; **zéro occurrence de `techdifrik.ci`**
      restante dans `.next/server/app/`
- [ ] 0.3 Redéployer + vérifier la canonique servie en prod (`curl -sL https://www.techdifrik.com | grep canonical`)
- [ ] 0.4 Créer la propriété Search Console (type « Domaine », DNS TXT)
- [ ] 0.5 Soumettre le sitemap + demander l'indexation des pages clés

### Sprint 1 — Impact fort / effort faible ✅ terminé le 10/08/2026
- [x] 1. Corriger `buildMetadata` — `og:image` + `twitter:image` désormais sur **22/22 pages**
      indexables (seul `_global-error` en est dépourvu, ce qui est attendu)
- [x] 2. Image OG 1200×630 — générée par `src/app/opengraph-image.tsx` (`ImageResponse`), donc
      aucun binaire à maintenir. Vérifiée : PNG 1200×630, 55 ko, rendu conforme à la charte
- [x] 3. H1 de l'accueil — rendu final : *« Nous aidons votre entreprise à Digitaliser son
      activité en Côte d'Ivoire »* (contre *« Nous aidons votre entreprise à »* seul)
- [x] 4. Titres uniformisés — `title.absolute` dans `buildMetadata` : les pages solutions et les
      9 articles portent à nouveau le suffixe de marque ; plus de duplication sur l'accueil
- [x] 5. Ancres du footer — `id={service.id}` + `scroll-mt-24` : les **9** services sont
      atteignables par ancre, `#maintenance` et `#formation` inclus
- [x] 6. Descriptions — **0 page au-delà de 160 caractères** (22 pages vérifiées)

#### Écarts constatés par rapport au plan initial

| Constat | Détail |
|---|---|
| **7 descriptions concernées, pas 5** | `/solutions` (169) et `/actualites` (168) dépassaient aussi la limite ; l'estimation initiale ne retenait que les cas les plus flagrants |
| **6 articles hors limite** | Non identifié au départ : les articles tirent leur description de leur `excerpt`, écrit pour l'affichage. Traité par `truncateForMeta()` (coupe sur frontière de mot) plus un champ optionnel `metaDescription` pour un override éditorial |
| **Mesures initiales surestimées** | Les longueurs de l'audit (183, 218…) étaient comptées en **octets** : en UTF-8, chaque accent français en pèse deux. Les valeurs réelles en caractères étaient inférieures d'environ 5 à 10 %. Les dépassements restaient réels, mais moins amples qu'annoncé. Mesure exacte désormais faite en Unicode |
| **`opengraph-image.tsx` seul ne suffit pas** | L'hypothèse initiale — le fichier est hérité par toutes les routes — s'est révélée fausse : dès qu'une page redéclare `openGraph`, Next remplace l'objet du parent, images comprises. Constaté au build (image présente sur `/` uniquement), corrigé par une déclaration explicite dans `buildMetadata` |
| **11 titres dépassent 60 caractères** | Effet partiel de l'action 4 : le suffixe ajoute 13 caractères. Choix assumé — Google tronque la fin du titre, donc c'est le suffixe de marque qui disparaît, jamais les mots-clés placés en tête. Reste 9 titres d'articles longs par rédaction (77 à 103 car.), à traiter éditorialement si souhaité |

### Sprint 2 — Données structurées ✅ terminé le 10/08/2026
- [x] 7. `BlogPosting` sur les **9 articles** — `datePublished`, `articleSection`, image de
      couverture, `author`/`publisher` avec logo. Plus les balises `article:published_time`,
      `article:modified_time`, `article:author` et `article:section`
- [x] 8. `FAQPage` sur les **3 pages solutions** — 5 questions balisées chacune
- [x] 9. `BreadcrumbList` sur **20 pages** (toutes sauf l'accueil, où il n'a pas d'objet)
- [x] 10. `SoftwareApplication` sur CertifFNE (`FinanceApplication`), LOGAFRIK et GESTAVI
      (`BusinessApplication`)
- [x] 11. `Review` + `AggregateRating` — 8 avis, moyenne 5/5, sur `/temoignages`

Infrastructure introduite : `src/lib/structured-data.ts` (constructeurs) et
`src/components/seo/json-ld.tsx` (injection). Les schémas `Organization` et `LocalBusiness`,
jusque-là écrits en dur dans `layout.tsx`, y ont été déplacés — une seule définition de
l'entreprise, au lieu de deux blocs qui dupliquaient déjà son adresse.

Vérification : **0 bloc JSON invalide** sur les 23 pages générées (parsing automatisé).

#### Décisions de conception à connaître

| Sujet | Décision et motif |
|---|---|
| **Avis rattachés à CertifFNE, pas à l'entreprise** | Google écarte les avis qu'une organisation publie sur sa propre entité : un `AggregateRating` porté par `Organization` ou `LocalBusiness` n'affiche **aucune étoile**. Rattachés au produit `SoftwareApplication`, ils redeviennent éligibles |
| **Avis posés sur `/temoignages` et `/solutions/certiffne`** | Google exige que les avis balisés soient visibles sur la page qui les déclare. Les 8 témoignages sont désormais affichés sur les deux pages, qui portent donc le même `AggregateRating` |
| **Aucun champ `offers`** | Les tarifs ne sont pas publics. Inventer un prix pour satisfaire le validateur produirait une donnée fausse ; Google se limite à un avertissement non bloquant |
| **Fil d'Ariane dans les pages, pas les layouts** | Un `BreadcrumbList` dans `solutions/layout.tsx` s'appliquerait aussi aux pages produits, qui déclarent déjà le leur — deux fils d'Ariane concurrents sur une même page. Seul `contact/` passe par son layout, la page étant un composant client |
| **Échappement des chevrons** | `JsonLd` convertit `<` en `<` : une réponse de FAQ contenant `</script>` refermerait sinon la balise et exposerait le reste du JSON en HTML |

#### Reste à faire

- **Valider avec le [test des résultats enrichis](https://search.google.com/test/rich-results)**
  après déploiement. La validation faite ici porte sur la structure et la syntaxe du JSON, pas
  sur les règles d'éligibilité de Google, qui ne se vérifient que sur une URL en ligne.
- ~~**Étoiles sur la page de conversion**~~ ✅ **fait le 11/08/2026** — `<Testimonials />` a été
  ajouté sur `/solutions/certiffne`, entre la section « Comment ça marche » et la FAQ, ce qui a
  permis d'y déclarer l'`AggregateRating`.

  Les **8** avis y sont affichés, et non les seuls mis en avant. Motif : le schéma
  `SoftwareApplication` des deux pages partage le même `@id`
  (`…/solutions/certiffne#software`). Deux moyennes divergentes pour une même entité seraient
  des données contradictoires aux yeux de Google. Vérifié après build : `@id`,
  `aggregateRating` (5/5 sur 8 avis) et liste d'avis strictement identiques sur les deux pages,
  et les 8 avis balisés sont bien présents dans le HTML visible de chacune.

### Sprint 3 — Performance ✅ terminé le 10/08/2026
- [x] 12. Vidéo — **16,7 Mo → 5,0 Mo** (−68 %), plus un poster de 25 ko et `preload="none"`
- [x] 13. PNG de `/a-propos` — **3,62 Mo → 126 ko** (−96,5 %)
- [x] 14. Purge des 5 SVG de template (3,3 ko)

**Poids de `public/` : 22,6 Mo → 6,4 Mo (−72 %).**

| Fichier | Avant | Après | Gain |
|---|---|---|---|
| `video_certiffne.mp4` | 16 671 688 o | 5 280 456 o | −68,3 % |
| `poster-certiffne.webp` | — | 24 838 o | *(nouveau)* |
| `notre-mission` | 1 865 915 o (PNG) | 48 186 o (WebP) | −97,4 % |
| `notre-vision` | 1 928 073 o (PNG) | 80 532 o (WebP) | −95,8 % |
| 5 SVG de template | 3 314 o | 0 | −100 % |

#### Choix d'encodage

La vidéo a été ré-encodée en **H.264 540×960, CRF 28, `+faststart`**, audio AAC 96 kb/s.

Le calibrage vient de la taille d'affichage réelle, non du format source. La vidéo est en 9:16
dans un conteneur `aspect-video` (16:9) avec `object-contain` : elle n'occupe donc que **~32 % de
la largeur** du cadre, soit environ 190×340 px sur desktop et 108×193 px sur mobile. Servir du
1080×1920 pour un tel affichage était le vrai gaspillage — davantage que le débit binaire.
Contrôle visuel effectué à la taille d'affichage : aucune différence perceptible avec l'original.

Deux pistes écartées :
- **VP9/WebM** — testé en 720×1280 CRF 34 : **9,9 Mo**, soit près du double du H.264 retenu, pour
  un encodage bien plus lent. Sans intérêt sur ce contenu.
- **Cible de 2-3 Mo annoncée au plan** — irréaliste pour 77 s de vidéo réelle filmée : cela
  imposerait un débit d'environ 300 kb/s, avec des artefacts visibles. 5 Mo est le bon compromis.

`preload="none"` est en réalité le levier décisif : plus aucun octet de vidéo n'est demandé avant
que l'utilisateur ne lance la lecture, sur les deux pages concernées.

#### Reste à faire

- **Le cadre 16:9 gâche 68 % de son espace** pour une vidéo verticale. Un conteneur
  `aspect-[9/16]` à largeur contenue afficherait la vidéo bien plus grande, sans bandes vides.
  C'est un changement de design, laissé à l'appréciation de l'équipe.
- **Mesurer sur PageSpeed Insights** après déploiement : les gains décrits ici sont des poids de
  fichiers, pas des scores Core Web Vitals, qui dépendent aussi du réseau et du terrain (CrUX).

### Sprint 4 — Contenu & autorité ✅ terminé le 10/08/2026
- [x] 15. Maillage interne contextuel — composant `RelatedSolutions` posé sur `/services`, les
      3 pages produits (en excluant la courante) et les 9 articles, soit **13 pages**
- [x] 16. Flux RSS (`/rss.xml`) + `manifest.webmanifest` avec icônes 192, 512 et maskable
- [x] 17. `NEXT_PUBLIC_SITE_URL` + garde `noindex` sur les previews
- [ ] 18. Google Business Profile — action hors code, à faire par l'équipe

#### Maillage : effet mesuré

Nombre de liens vers les pages produits, relevé sur le HTML généré (le pied de page en
apportait un par cible, et c'était le seul) :

| Page | Avant | Après |
|---|---|---|
| `/services` | 1 par produit | **2** par produit |
| Chaque article (×9) | 1 par produit | **2** par produit |
| `/solutions/certiffne` | 1 | **2** vers LOGAFRIK et GESTAVI |
| `/solutions/logafrik` | 1 | **2** vers CertifFNE et GESTAVI |
| `/solutions/gestavi` | 1 | **2** vers CertifFNE et LOGAFRIK |

Un référentiel partagé (`src/lib/solutions.ts`) porte les métadonnées de lien.
`solutions/page.tsx` conserve son propre tableau, plus riche (fonctionnalités, couleurs,
badges) : les deux besoins diffèrent, et le fusionner imposait de retoucher la grille de
présentation sans bénéfice SEO.

#### Garde d'indexation : vérifiée par build comparatif

| Contexte | `meta robots` | `robots.txt` |
|---|---|---|
| Build normal | `index, follow` | `Allow: /` + sitemap |
| `VERCEL_ENV=preview` | `noindex, nofollow` | `Disallow: /` |

La condition porte sur la **préproduction** et non sur la production : le défaut reste
« indexable ». Tester `VERCEL_ENV === "production"` aurait basculé en `noindex` tout
hébergement sans cette variable — un VPS, par exemple — panne coûteuse et longue à détecter.
`NEXT_PUBLIC_SITE_ENV=preview` permet le même verrouillage hors Vercel.

Surcharge d'URL vérifiée : `NEXT_PUBLIC_SITE_URL="https://recette.exemple.ci/"` se propage aux
canoniques et au sitemap, barre oblique finale normalisée.

#### Nettoyage au passage

La directive `Host:` du `robots.txt` (point 4.5, non standard et ignorée par Google) a été
retirée.

---

## Méthode de vérification

Après chaque sprint, revalider sur le HTML généré et non sur le code :

```bash
npm run build

# Vérifier les balises OG réellement émises
grep -o 'property="og:[^"]*" content="[^"]*"' .next/server/app/index.html

# Vérifier titres et canoniques page par page
grep -o '<title>[^<]*</title>' .next/server/app/solutions/certiffne.html

# Vérifier les JSON-LD présents
grep -o '"@type":"[^"]*"' .next/server/app/index.html
```

Outils externes complémentaires : Google Rich Results Test, PageSpeed Insights (mobile), Search Console (Couverture + Core Web Vitals).

---

## 8. Mise en production — 11 août 2026

### Ce qui a bloqué, et qu'il faut retenir

Le code était juste depuis le matin, mais la production servait un build **vieux de 65 jours**
(`Age: 5573068`, `X-Vercel-Cache: HIT`). Cause : le projet Vercel n'avait **aucun dépôt Git
connecté**, si bien qu'aucun push ne déclenchait de déploiement. Un correctif validé au build
peut donc rester totalement absent du site — c'est la leçon opérationnelle de cette journée.

Le dépôt `hubersondev/site-web-techdifrik` est désormais connecté au projet : les pushes sur
`main` déploient automatiquement, et les branches obtiennent des previews — ce qui active enfin
la garde `noindex` de `src/lib/env.ts`.

### Résultats PageSpeed Insights (mobile, première mesure en ligne)

| Catégorie | Score |
|---|---|
| **SEO** | **100 / 100** |
| **Bonnes pratiques** | **100 / 100** |
| Performances | 89 |
| Accessibilité | 89 |
| Navigation agentique | 1 / 2 — audit non identifié |

Les deux scores à 89 ont été corrigés dans la foulée :

- **Accessibilité** : les trois liens sociaux du pied de page n'avaient qu'une icône SVG, sans
  nom accessible. Ajout d'`aria-label`. Audit des 23 pages après correction : plus aucun `<a>`
  ni `<button>` sans nom.
- **Performances** : `priority={index < 6}` dans `services-overview.tsx` émettait six
  `<link rel="preload">` pour des images de troisième section, invisibles au chargement.
  Préchargements de la page d'accueil ramenés de **7 à 1**.

### Vérifié en ligne

Canonique, `og:image`, `robots.txt`, `sitemap.xml` (21 URL), `rss.xml`,
`manifest.webmanifest`, données structurées, second numéro de téléphone, et absence de tout
chargement Google avant consentement. Le bandeau de consentement est visible dans l'aperçu
mobile de PageSpeed, ce qui confirme son fonctionnement en production.

### Search Console

Propriété de type « Domaine » validée par TXT DNS chez Hostinger — l'enregistrement a été
**ajouté** à côté du SPF Zoho existant, et non substitué. Sitemap soumis : **21 URL détectées**.

Reste à faire : demander l'indexation des pages de conversion, valider les résultats enrichis,
et créer le Google Business Profile (action 18).

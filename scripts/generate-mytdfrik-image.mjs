import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Génère une image de couverture brandée pour l'article MyTDFRIK.
 *
 * Le visuel reprend la charte TECHDIFRIK :
 *   - fond sombre (#0a1628)
 *   - grille décorative
 *   - halos vert (#155A36) et orange (#FF6B00)
 *   - titre « MyTDFRIK » et accroche produit
 *
 * Usage :
 *   node scripts/generate-mytdfrik-image.mjs
 *   node scripts/generate-mytdfrik-image.mjs mon-nom-de-fichier   # nom de sortie personnalisé
 *
 * Sortie : public/images/actualites/<nom>.webp  (1200 x 630, ratio Open Graph)
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const OUTPUT_NAME = process.argv[2] ?? "mytdfrik";
const OUTPUT_DIR = path.resolve(__dirname, "..", "public", "images", "actualites");
const OUTPUT_PATH = path.join(OUTPUT_DIR, `${OUTPUT_NAME}.webp`);

const WIDTH = 1200;
const HEIGHT = 630;

// Palette TECHDIFRIK
const DARK = "#0a1628";
const GREEN = "#155A36";
const ORANGE = "#FF6B00";
const GRAY = "#9ca3af";

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${DARK}"/>
      <stop offset="100%" stop-color="#0d2138"/>
    </linearGradient>
    <radialGradient id="orbGreen" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GREEN}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${GREEN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="orbOrange" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${ORANGE}" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="${ORANGE}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Fond (pleine page, peut être rogné) -->
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>

  <!-- Halos -->
  <circle cx="${WIDTH - 120}" cy="110" r="320" fill="url(#orbGreen)"/>
  <circle cx="120" cy="${HEIGHT - 60}" r="300" fill="url(#orbOrange)"/>

  <!-- Contenu centré (reste dans la zone sûre même recadré en carré) -->
  <!-- Badge -->
  <rect x="${WIDTH / 2 - 116}" y="138" rx="22" ry="22" width="232" height="44" fill="${ORANGE}"/>
  <text x="${WIDTH / 2}" y="167" font-family="Arial, Helvetica, sans-serif" font-size="18"
        font-weight="700" letter-spacing="1.5" fill="#ffffff" text-anchor="middle">NOUVEAU PRODUIT</text>

  <!-- Titre -->
  <text x="${WIDTH / 2}" y="312" font-family="Arial, Helvetica, sans-serif" font-size="104"
        font-weight="800" text-anchor="middle">
    <tspan fill="${ORANGE}">My</tspan><tspan fill="#ffffff">TDFRIK</tspan>
  </text>

  <!-- Accroche -->
  <text x="${WIDTH / 2}" y="378" font-family="Arial, Helvetica, sans-serif" font-size="32"
        font-weight="500" fill="#ffffff" text-anchor="middle">Plateforme de gestion centralisée</text>
  <text x="${WIDTH / 2}" y="422" font-family="Arial, Helvetica, sans-serif" font-size="32"
        font-weight="500" fill="#ffffff" text-anchor="middle">des demandes clients</text>

  <!-- Pied -->
  <rect x="${WIDTH / 2 - 23}" y="470" width="46" height="4" rx="2" fill="${ORANGE}"/>
  <text x="${WIDTH / 2}" y="512" font-family="Arial, Helvetica, sans-serif" font-size="22"
        font-weight="700" letter-spacing="3" fill="${GRAY}" text-anchor="middle">TECHDIFRIK</text>
</svg>`;

const formatSize = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

await mkdir(OUTPUT_DIR, { recursive: true });

await sharp(Buffer.from(svg))
  .webp({ quality: 90, effort: 6 })
  .toFile(OUTPUT_PATH);

const { size } = await stat(OUTPUT_PATH);
const relative = path.relative(path.resolve(__dirname, ".."), OUTPUT_PATH).replace(/\\/g, "/");

console.log(`Image générée : ${relative}  (${WIDTH}x${HEIGHT}, ${formatSize(size)})`);
console.log(`Chemin public : /images/actualites/${OUTPUT_NAME}.webp`);

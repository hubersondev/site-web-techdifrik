import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const subdir = process.argv[2];
if (!subdir) {
  console.error("Usage: node scripts/convert-images-to-webp.mjs <subdir-under-public-images>");
  console.error('Example: node scripts/convert-images-to-webp.mjs clients');
  process.exit(1);
}

const TARGET_DIR = path.resolve(__dirname, "..", "public", "images", subdir);
const QUALITY = 82;
const EFFORT = 6;
const MAX_WIDTH = 1600;

const formatSize = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

const files = await readdir(TARGET_DIR);
const candidates = files.filter((f) => /\.(png|jpe?g)$/i.test(f));

let totalBefore = 0;
let totalAfter = 0;

for (const file of candidates) {
  const inputPath = path.join(TARGET_DIR, file);
  const outputPath = path.join(TARGET_DIR, `${path.parse(file).name}.webp`);

  const { size: beforeSize } = await stat(inputPath);
  totalBefore += beforeSize;

  await sharp(inputPath)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: EFFORT })
    .toFile(outputPath);

  const { size: afterSize } = await stat(outputPath);
  totalAfter += afterSize;

  const ratio = ((1 - afterSize / beforeSize) * 100).toFixed(0);
  console.log(`  ${file.padEnd(32)} ${formatSize(beforeSize).padStart(8)} -> ${formatSize(afterSize).padStart(8)}  (-${ratio}%)`);
}

console.log(`\nTotal: ${formatSize(totalBefore)} -> ${formatSize(totalAfter)}  (-${((1 - totalAfter / totalBefore) * 100).toFixed(0)}%)`);

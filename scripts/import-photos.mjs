// Turns the raw photo dump into small, pre-sized WebP files + a JSON manifest.
//
// Every photo is written once per width in WIDTHS (e.g. name-480.webp, name-960.webp, name-1600.webp).
// The site never resizes images at request time: src/lib/image-loader.ts simply points next/image at the
// nearest pre-made width. That keeps Vercel's Image Optimization (a metered resource) completely unused.
//
// Usage: node scripts/import-photos.mjs "<raw folder>"
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2] ?? "drive-download-20261211T065846Z-1-001";
const OUT = "public/photos";
const MANIFEST = "src/data/photos.json";
const EXT = new Set([".jpg", ".jpeg", ".png", ".heic", ".webp"]);

// width -> WebP quality. Smaller files get slightly lower quality; nobody can tell at those sizes.
export const WIDTHS = { 480: 72, 960: 76, 1600: 80 };

// folder name in the dump -> category key used by the site
const CATEGORY = {
  "Book Bus Fellow": "book-bus",
  "COY 19 & COP 29": "cop29",
  Leo: "leo",
  "Naveenta - Karkhana Samuha": "naveenta",
  NYCA: "nyca",
  "Positive Masculinity Champion": "masculinity",
  "YCSA Fellowship - Plastic Free Tomorrow": "plastic-free",
  "Youth Educator - We for Change": "we-for-change",
};

// Originals that are never imported: screenshots, video-call captures, duplicates, a sideways shot,
// and low-quality copies of photos that exist in full resolution elsewhere in the dump.
const EXCLUDE = new Set([
  "481299387_1790202705167392_7253908649511448149_n.jpg",
  "Bikash.jpg",
  "COY 19 & COP 29/FB_IMG_1731832444388.jpg",
  "DSC_9479 (1).jpg",
  "Naveenta - Karkhana Samuha/DSC06868.JPG",
  "NYCA/DSC_0306.JPG",
  "NYCA/WhatsApp Image 2025-02-15 at 9.01.29 PM.jpeg",
  "NYCA/WhatsApp Image 2025-02-15 at 9.02.45 PM.jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-07 at 4.00.25 PM.jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.11.05 PM.jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.13.31 PM (1).jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.13.31 PM (2).jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.13.31 PM.jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.13.32 PM.jpeg",
  "Positive Masculinity Champion/WhatsApp Image 2026-10-10 at 1.13.33 PM.jpeg",
]);

const slug = (s) =>
  s.toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.has(path.extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

const files = await walk(SRC);
const manifest = [];
const seen = new Set();
let i = 0;

for (const file of files) {
  i++;
  const rel = path.relative(SRC, file);
  if (EXCLUDE.has(rel.replaceAll("\\", "/"))) continue;
  const top = rel.split(path.sep)[0];
  const category = rel.includes(path.sep) ? CATEGORY[top] ?? "misc" : "misc";
  let name = slug(path.basename(file));
  while (seen.has(`${category}/${name}`)) name += "-x";
  seen.add(`${category}/${name}`);

  const dir = path.join(OUT, category);
  await fs.mkdir(dir, { recursive: true });

  try {
    const meta = await sharp(file, { failOn: "none" }).metadata();
    const stat = await fs.stat(file);
    const base = sharp(file, { failOn: "none" }).rotate();
    let largest;
    for (const [w, q] of Object.entries(WIDTHS)) {
      largest = await base
        .clone()
        .resize({ width: +w, height: +w, fit: "inside", withoutEnlargement: true })
        .webp({ quality: q, effort: 6, smartSubsample: true })
        .toFile(path.join(dir, `${name}-${w}.webp`));
    }
    manifest.push({
      // logical path; the actual files are <name>-480/-960/-1600.webp (see src/lib/photo.ts)
      src: "/" + path.posix.join("photos", category, `${name}.webp`),
      width: largest.width,
      height: largest.height,
      category,
      // size of the original file, to tell sharp camera photos from compressed WhatsApp copies
      originalWidth: meta.width,
      originalHeight: meta.height,
      originalKB: Math.round(stat.size / 1024),
      original: rel.replaceAll("\\", "/"),
    });
    process.stdout.write(`\r${i}/${files.length}`);
  } catch (err) {
    console.warn(`\nskipped ${rel}: ${err.message}`);
  }
}

await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`\nwrote ${manifest.length} photos -> ${MANIFEST}`);

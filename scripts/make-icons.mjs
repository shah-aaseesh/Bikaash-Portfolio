// Renders the site icon (a serif "B" with the crimson underline) into the files Next.js picks up:
// src/app/icon.png (browser tab) and src/app/apple-icon.png (iOS home screen).
// Usage: node scripts/make-icons.mjs
import sharp from "sharp";

const svg = (size, radius) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="#faf5ea"/>
  <text x="256" y="350" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="330" fill="#22201c">B</text>
  <path d="M118 410 C 190 392, 262 424, 330 404 S 380 396, 396 402" fill="none" stroke="#b0283a" stroke-width="26" stroke-linecap="round"/>
</svg>`;

await sharp(Buffer.from(svg(512, 112))).png().toFile("src/app/icon.png");
// iOS rounds the corners itself, so the apple icon is a full square
await sharp(Buffer.from(svg(180, 0))).resize(180, 180).png().toFile("src/app/apple-icon.png");
console.log("wrote src/app/icon.png and src/app/apple-icon.png");

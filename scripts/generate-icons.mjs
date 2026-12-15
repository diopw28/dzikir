// Membuat ikon PNG untuk PWA dari public/icons/icon.svg.
// Jalankan sekali dengan: node scripts/generate-icons.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const svg = readFileSync("public/icons/icon.svg");
const out = [
  ["public/icons/icon-192.png", 192, 0],
  ["public/icons/icon-512.png", 512, 0],
  ["public/icons/apple-touch-icon.png", 180, 0],
  // Ikon "maskable": diberi ruang aman agar tidak terpotong oleh bentuk ikon Android.
  ["public/icons/icon-maskable-512.png", 512, 64],
];

for (const [file, size, pad] of out) {
  const inner = size - pad * 2;
  await sharp(svg)
    .resize(inner, inner)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#176B4D" })
    .png()
    .toFile(file);
  console.log("✓", file);
}

/**
 * Optimasi gambar sertifikat di public/certs:
 * resize ke lebar maksimum 960px + re-encode WebP q72.
 * Jalankan: bun run optimize:images
 * (Ukuran sumber 1600px jauh melebihi kebutuhan tampilan kartu ~400px
 *  dan lightbox ~1024px; hasilnya payload jauh lebih ringan.)
 */
import { readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = "public/certs";
const MAX_W = 960;
const QUALITY = 72;

let totalBefore = 0;
let totalAfter = 0;

for (const file of readdirSync(DIR).sort()) {
  if (!/\.(webp|png|jpe?g)$/i.test(file)) continue;
  const src = path.join(DIR, file);
  const before = statSync(src).size;
  totalBefore += before;

  const img = sharp(src);
  const meta = await img.metadata();
  const resizeOpts = (meta.width ?? 0) > MAX_W ? { width: MAX_W } : {};
  const buf = await img
    .resize(resizeOpts.width ? resizeOpts : null)
    .webp({ quality: QUALITY })
    .toBuffer();

  const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
  writeFileSync(out, buf);
  totalAfter += buf.length;

  console.log(
    `${file.padEnd(34)} ${meta.width}x${meta.height} ${(before / 1024).toFixed(0).padStart(4)}KB` +
      ` → ${(buf.length / 1024).toFixed(0).padStart(3)}KB`
  );
}

console.log(
  `\nTotal: ${(totalBefore / 1024).toFixed(0)}KB → ${(totalAfter / 1024).toFixed(0)}KB` +
    ` (hemat ${(((1 - totalAfter / totalBefore) * 100) || 0).toFixed(0)}%)`
);

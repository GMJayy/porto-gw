/**
 * Optimasi gambar sertifikat dengan sharp:
 * - salinan penuh: lebar ≤960px, WebP q78
 * - thumbnail grid: lebar 480px, WebP q70 → public/certs/thumbs/
 * - tulis ulang src/data/cert-dimensions.json (anti layout shift)
 *
 * Jalankan: bun run optimize:images
 * Letakkan file sumber (JPG/PNG/WebP apa pun) di public/certs/src/ terlebih dahulu.
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CERTS_DIR = path.resolve("public/certs");
const THUMBS_DIR = path.join(CERTS_DIR, "thumbs");
const SRC_DIR = path.join(CERTS_DIR, "src");
const DIMS_FILE = path.resolve("src/data/cert-dimensions.json");

const THUMB_WIDTH = 480;
const FULL_WIDTH = 960;

async function main() {
  await mkdir(THUMBS_DIR, { recursive: true });

  const sources = await readdir(SRC_DIR).catch(() => []);
  const dims = {};

  if (sources.length > 0) {
    for (const file of sources) {
      const key = path.parse(file).name;
      const input = path.join(SRC_DIR, file);

      const full = sharp(input).rotate();
      const meta = await full.metadata();
      const width = Math.min(meta.width ?? FULL_WIDTH, FULL_WIDTH);
      await full
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(CERTS_DIR, `${key}.webp`));

      const thumb = sharp(input).rotate();
      const thumbMeta = await thumb.metadata();
      const thumbWidth = Math.min(thumbMeta.width ?? THUMB_WIDTH, THUMB_WIDTH);
      await thumb
        .resize({ width: thumbWidth, withoutEnlargement: true })
        .webp({ quality: 70 })
        .toFile(path.join(THUMBS_DIR, `${key}.webp`));

      const finalMeta = await sharp(path.join(CERTS_DIR, `${key}.webp`)).metadata();
      const finalThumbMeta = await sharp(path.join(THUMBS_DIR, `${key}.webp`)).metadata();
      dims[key] = {
        w: finalMeta.width,
        h: finalMeta.height,
        tw: finalThumbMeta.width,
        th: finalThumbMeta.height,
      };
      console.log(`${key}.webp: full ${dims[key].w}x${dims[key].h}, thumb ${dims[key].tw}x${dims[key].th}`);
    }

    await writeFile(DIMS_FILE, JSON.stringify(dims, null, 2) + "\n");
    console.log(`OK — dimensi ditulis ke ${path.relative(process.cwd(), DIMS_FILE)}`);
    return;
  }

  /* Tanpa sumber baru: sinkronkan dimensi dari file yang sudah ada. */
  const files = (await readdir(CERTS_DIR)).filter((f) => f.endsWith(".webp"));
  for (const file of files) {
    const key = path.parse(file).name;
    const meta = await sharp(path.join(CERTS_DIR, file)).metadata();
    const thumbPath = path.join(THUMBS_DIR, file);
    const thumbMeta = await sharp(thumbPath)
      .metadata()
      .catch(() => null);
    dims[key] = {
      w: meta.width,
      h: meta.height,
      tw: thumbMeta?.width ?? meta.width,
      th: thumbMeta?.height ?? meta.height,
    };
  }
  await writeFile(DIMS_FILE, JSON.stringify(dims, null, 2) + "\n");
  console.log(`OK — ${files.length} file disinkronkan ke ${path.relative(process.cwd(), DIMS_FILE)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

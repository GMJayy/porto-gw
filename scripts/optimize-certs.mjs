/**
 * Optimasi gambar sertifikat baru langsung ke AVIF dengan sharp:
 * - salinan penuh: lebar <=960px, AVIF q58 -> public/certs/<nama>.avif
 * - thumbnail    : lebar <=480px, AVIF q62 -> public/certs/thumbs/<nama>.avif
 *   (dokumen portrait otomatis di-crop 480x360 dari atas khusus thumbnail kartu)
 *
 * Jalankan: bun run optimize:images
 * Letakkan file sumber (JPG/PNG/WebP/AVIF) di public/certs/src/ terlebih dahulu.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CERTS_DIR = path.resolve("public/certs");
const SRC_DIR = path.join(CERTS_DIR, "src");
const THUMBS_DIR = path.join(CERTS_DIR, "thumbs");

const FULL_WIDTH = 960;
const THUMB_WIDTH = 480;
const PORTRAIT_THUMB_HEIGHT = 360;

async function main() {
  const sources = await readdir(SRC_DIR).catch(() => []);

  if (sources.length === 0) {
    console.log("Tidak ada file sumber baru di public/certs/src/.");
    return;
  }

  await mkdir(THUMBS_DIR, { recursive: true });

  for (const file of sources) {
    const key = path.parse(file).name;
    const input = path.join(SRC_DIR, file);
    const outFull = path.join(CERTS_DIR, `${key}.avif`);
    const outThumb = path.join(THUMBS_DIR, `${key}.avif`);

    const baseImg = sharp(input).rotate();
    const meta = await baseImg.metadata();
    const isPortrait = (meta.height ?? 0) > (meta.width ?? 0);

    await baseImg
      .clone()
      .resize({ width: FULL_WIDTH, withoutEnlargement: true })
      .avif({ quality: 58, effort: 5 })
      .toFile(outFull);

    if (isPortrait) {
      await baseImg
        .clone()
        .resize({
          width: THUMB_WIDTH,
          height: PORTRAIT_THUMB_HEIGHT,
          fit: "cover",
          position: "top",
        })
        .avif({ quality: 62, effort: 5 })
        .toFile(outThumb);
    } else {
      await baseImg
        .clone()
        .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
        .avif({ quality: 62, effort: 5 })
        .toFile(outThumb);
    }

    const m = await sharp(outFull).metadata();
    const t = await sharp(outThumb).metadata();
    console.log(
      `${key}.avif: full ${m.width}x${m.height} + thumb ${t.width}x${t.height}${
        isPortrait ? " (portrait crop 4:3 top)" : ""
      }`
    );
  }

  console.log("OK: seluruh sertifikat baru dioptimasi ke AVIF.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

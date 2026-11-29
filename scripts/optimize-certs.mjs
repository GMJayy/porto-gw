/**
 * Optimasi gambar sertifikat dengan sharp:
 * - salinan penuh: lebar ≤960px, WebP q78 → public/certs/<nama>.webp
 *
 * Catatan: fitur pratinjau (thumbnail + cert-dimensions.json) sudah
 * dihapus dari situs — kartu sertifikat kini memakai tautan langsung
 * ke gambar dokumen, jadi tidak ada thumbnail yang perlu dibuat.
 *
 * Jalankan: bun run optimize:images
 * Letakkan file sumber (JPG/PNG/WebP apa pun) di public/certs/src/ terlebih dahulu.
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CERTS_DIR = path.resolve("public/certs");
const SRC_DIR = path.join(CERTS_DIR, "src");

const FULL_WIDTH = 960;

async function main() {
  const sources = await readdir(SRC_DIR).catch(() => []);

  if (sources.length === 0) {
    console.log("Tidak ada file sumber baru di public/certs/src/ — selesai.");
    return;
  }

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

    const finalMeta = await sharp(
      path.join(CERTS_DIR, `${key}.webp`)
    ).metadata();
    console.log(`${key}.webp: ${finalMeta.width}x${finalMeta.height}`);
  }

  console.log("OK — semua gambar sertifikat dioptimasi.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

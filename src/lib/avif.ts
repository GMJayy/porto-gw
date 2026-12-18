import { readFileSync } from "node:fs";
import path from "node:path";

/** Baca dimensi asli AVIF (box ISOBMFF `ispe`) saat build agar setiap <img> punya width & height eksplisit. */
export function getAvifDimensions(publicPath: string): {
  width: number;
  height: number;
} {
  try {
    const filePath = path.resolve("public", publicPath.replace(/^\//, ""));
    const buf = readFileSync(filePath);
    const idx = buf.indexOf(Buffer.from("ispe"));
    if (idx !== -1 && idx + 16 <= buf.length) {
      return {
        width: buf.readUInt32BE(idx + 8),
        height: buf.readUInt32BE(idx + 12),
      };
    }
  } catch {
    // Fallback ke dimensi standar kartu 480x340
  }
  return { width: 480, height: 340 };
}

export function thumbOf(url: string): string {
  return url.replace("/certs/", "/certs/thumbs/");
}

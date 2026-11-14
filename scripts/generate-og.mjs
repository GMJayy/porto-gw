/**
 * Generate aset SEO visual: OG image 1200x630 (public/og-image.png)
 * dan PNG ikon sementara untuk favicon.
 * Jalankan: bun scripts/generate-og.mjs
 * Gaya mengikuti tema situs: terminal emerald gelap (lihat DESIGN.md).
 */
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const W = 1200;
const H = 630;

/* Garis grid 44px ala .bg-grid di globals.css */
let grid = "";
for (let x = 44; x < W; x += 44) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#10b981" stroke-opacity="0.05"/>`;
for (let y = 44; y < H; y += 44) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#10b981" stroke-opacity="0.05"/>`;

const mono = "'DejaVu Sans Mono','Courier New',monospace";
const sans = "'DejaVu Sans','Noto Sans',sans-serif";

const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="42%" cy="-10%" r="70%">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#0b1512"/>
  ${grid}
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <!-- Kolom kiri: identitas -->
  <text x="70" y="150" font-family="${mono}" font-size="30" fill="#34d399">$ whoami</text>
  <text x="70" y="222" font-family="${sans}" font-weight="700" font-size="56" fill="#f1f7f4">Jayyid Jiddan</text>
  <text x="70" y="292" font-family="${sans}" font-weight="700" font-size="56" fill="#f1f7f4">As Sidiq<tspan fill="#34d399">.</tspan></text>
  <text x="70" y="352" font-family="${mono}" font-size="25" fill="#9fb8ae">&gt; Security Researcher · VDP &amp; Bug Bounty</text>
  <text x="70" y="396" font-family="${mono}" font-size="22" fill="#9fb8ae">&gt; Hall of Fame: VU Amsterdam · WHO · SBA.gov</text>

  <!-- Chip statistik -->
  <g font-family="${mono}" font-size="19" fill="#a7f3d0">
    <rect x="70" y="448" width="188" height="44" rx="10" fill="#10b981" fill-opacity="0.09" stroke="#10b981" stroke-opacity="0.4"/>
    <text x="92" y="477">11 sertifikat</text>
    <rect x="274" y="448" width="204" height="44" rx="10" fill="#10b981" fill-opacity="0.09" stroke="#10b981" stroke-opacity="0.4"/>
    <text x="296" y="477">6 pengakuan</text>
    <rect x="494" y="448" width="204" height="44" rx="10" fill="#10b981" fill-opacity="0.09" stroke="#10b981" stroke-opacity="0.4"/>
    <text x="516" y="477">1 writeup CVE</text>
  </g>

  <text x="70" y="568" font-family="${mono}" font-size="24" fill="#34d399">jayy.my.id</text>

  <!-- Jendela terminal kanan -->
  <g>
    <rect x="724" y="130" width="416" height="330" rx="14" fill="#071210" stroke="#10b981" stroke-opacity="0.3" stroke-width="1.5"/>
    <line x1="724" y1="176" x2="1140" y2="176" stroke="#10b981" stroke-opacity="0.25"/>
    <circle cx="752" cy="153" r="7" fill="#ef4444" fill-opacity="0.85"/>
    <circle cx="776" cy="153" r="7" fill="#f59e0b" fill-opacity="0.85"/>
    <circle cx="800" cy="153" r="7" fill="#10b981" fill-opacity="0.85"/>
    <text x="824" y="159" font-family="${mono}" font-size="15" fill="#5f7c72">jayyid@kali: ~</text>
    <g font-family="${mono}" font-size="17">
      <text x="748" y="216"><tspan fill="#34d399">➜</tspan><tspan fill="#5eead4" dx="10">whoami</tspan></text>
      <text x="748" y="252" fill="#8aa69c">jayyid: 15 y/o security researcher</text>
      <text x="748" y="288"><tspan fill="#34d399">➜</tspan><tspan fill="#5eead4" dx="10">cat</tspan><tspan fill="#8aa69c" dx="10">laporan_terbaru.txt</tspan></text>
      <text x="748" y="324" fill="#8aa69c">Hall of Fame WHO · 3 Okt 2026</text>
      <text x="748" y="360" fill="#34d399">[✓] Valid &amp; fixed. Terima kasih!</text>
      <text x="748" y="396" fill="#8aa69c"># belajar tidak mengenal batasan usia.</text>
      <text x="748" y="432"><tspan fill="#34d399">➜</tspan><tspan fill="#34d399"> ▍</tspan></text>
    </g>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og-image.png");

/* PNG ikon 256px untuk bahan favicon.ico (dikonversi scripts/make-favicon.py) */
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0b1512"/>
  <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" fill="none" stroke="#10b981" stroke-opacity="0.55" stroke-width="3"/>
  <path d="M14 20 L26 32 L14 44" fill="none" stroke="#34d399" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="33" y="38" width="16" height="6.5" rx="2" fill="#34d399"/>
</svg>`;
await sharp(Buffer.from(iconSvg)).resize(256, 256).png().toFile("/tmp/icon-256.png");

const meta = await sharp("public/og-image.png").metadata();
console.log(`og-image.png ${meta.width}x${meta.height}, ${(meta.size / 1024).toFixed(0)}KB`);
writeFileSync("scripts/.og-svg.svg", svg);
console.log("icon-256.png siap di /tmp/icon-256.png");

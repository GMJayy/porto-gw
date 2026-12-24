# Portofolio Cybersecurity — Jayyid Jiddan As Sidiq (@Jayy)

Portofolio single-page bertema cybersecurity gelap (emerald), dibangun dengan **pure Astro 7 + TypeScript + Tailwind CSS 4** — tanpa React, tanpa hydration, tanpa library animasi.

**Total JS klien: ±3,6 KB** (navbar, scroll-reveal, dan filter+lightbox sertifikat). Seluruh halaman HTML statis; CSS ter-inline ke dalam HTML sehingga nol request render-blocking.

## Menjalankan Proyek

```bash
# 1. Install dependensi
bun install

# 2. Mode development → http://localhost:4321
bun run dev

# 3. Build produksi → dist/
bun run build

# 4. Preview hasil build secara lokal
bun run preview
```

## Hasil Rewrite dari Next.js (v2.0.0)

| Aspek | Next.js (lama) | Astro (baru) |
|---|---|---|
| Runtime klien | React 19 + Next runtime (~90–100 KB JS) | 3 modul vanilla (~3,6 KB) |
| Fitur terminal | Jendela `jayyid@kali:~`, typewriter `$ whoami`, kursor berkedip, ikon Terminal, `$ contact_me`, scanline CRT | **Dihapus** (keputusan pemilik) |
| Hero kanan | Jendela terminal palsu | Kartu "Pengakuan & Apresiasi" berisi fakta asli (VU Amsterdam, WHO, VDP pemerintah RI) |
| Viewer sertifikat | Lightbox React + state | `<dialog>` native (Esc, focus trap, backdrop gratis) |
| CSS | File terpisah + tw-animate-css | Ter-inline ke HTML, animasi dialog ditulis sendiri |
| Font | next/font (server bundling) | Self-host WebP woff2 + `<link rel="preload">` |
| Gambar sertifikat | 10×960px langsung di grid (~365 KB) | Thumbnail 480px di grid (~137 KB), file penuh hanya dimuat saat lightbox dibuka |

Typo yang diperbaiki: judul kontak "sekadar ~~paling~~ → menyapa", titik dua ganda pada deskripsi Coursera & TCM, `11-12` → `11–12 Agustus`, label statistik "Tahun Usia Peneliti" → "Tahun Usia", penomoran hex `0x0x` → desimal `02`, prefiks `~/` dan `//` gaya terminal dihilangkan.

> Catatan URL Medium: slug pada `mediumUrl` memuat ejaan judul saat artikel dipublikasikan ("autherization", "redaced") dan sengaja **tidak diubah** agar tautan tetap cocok dengan canonical Medium.

## Edit Konten (1 File!)

Semua teks, sertifikat, writeup, hall of fame, sosial, dan navigasi terpusat di:

```
src/data/portfolio.ts
```

- **Profil, bio, usia, CV** → objek `profile` (usia dipakai di kartu Tentang dan statistik hero)
- **Statistik hero** → dihitung otomatis `getStats()` saat build
- **Sertifikat** → array `certifications` (field `imageUrl` menunjuk gambar `public/certs/*.webp`)
- **Hall of Fame** → array `hallOfFame` (entri `featured: true` tampil sebagai kartu besar)
- **Writeup Medium** → array `writeups`
- **Sosial & navigasi** → `socials` dan `navLinks`

## Mengganti Gambar Sertifikat

1. Simpan scan/PDF sertifikat sebagai gambar di `public/certs/src/` (nama file bebas, mis. `jombang.png`).
2. Optimasi otomatis (full ≤960px q78 + thumbnail 480px q70 + JSON dimensi anti-layout-shift):
   ```bash
   bun run optimize:images
   ```
3. Update field `imageUrl` pada sertifikat terkait di `portfolio.ts` (`/certs/<nama>.webp`).

Filter kategori, thumbnail grid, lightbox, dan lazy-load mengikuti data secara otomatis.

## Mengganti CV

Timpa `public/cv/cv.pdf` dengan PDF terbaru. Tautan lihat/unduh di hero, navbar, dan kontak otomatis memakai file tersebut; nama file unduhan diatur lewat `profile.cvFileName` di `src/data/portfolio.ts`.

## Arah Desain

- **`DESIGN.md`** — arahan visual: palet, dosis glow/motion, dan alasan tiap keputusan.
- Kontras warna terverifikasi WCAG AA (teks utama 16.02:1, muted 5.05:1, aksen 10.22:1).

## Struktur Penting

```
src/
├── data/
│   ├── portfolio.ts          # ⭐ SEMUA KONTEN DI SINI
│   └── cert-dimensions.json  # dimensi gambar (dibuat scripts/optimize-certs.mjs)
├── styles/global.css         # tema emerald + token Tailwind 4 + utilitas
├── layouts/Layout.astro      # SEO, JSON-LD Person+ProfilePage, preload font, reveal
├── components/
│   ├── Navbar.astro          # progress bar, active-section, menu mobile
│   ├── Hero.astro            # peran statis + kartu pengakuan + statistik
│   ├── About.astro           # bio + kartu identitas
│   ├── Skills.astro          # daftar keahlian (baris, bukan grid kartu)
│   ├── Certifications.astro  # filter kategori + viewer <dialog>
│   ├── HallOfFame.astro      # pengakuan resmi
│   ├── Writeups.astro        # writeup utama + tautan Medium
│   ├── Contact.astro         # email + sosial
│   ├── Footer.astro
│   ├── SectionHeader.astro
│   ├── Reveal.astro
│   └── Icon.astro            # ikon Lucide inline (tanpa dependensi)
└── pages/index.astro         # rakitan seluruh section
public/
├── robots.txt, sitemap.xml   # SEO statis
├── fonts/                    # Geist & Geist Mono (self-host, preloaded)
├── cv/cv.pdf                 # CV terbaru (unduhan)
├── certs/ (+ thumbs/)        # dokumen sertifikat
└── internal-vault/           # honeypot: index.html, bait.avif, backup_db.sql
```

## Variabel Lingkungan (opsional)

Slot verifikasi Search Console / Bing — kosong berarti tanpa meta:

```
PUBLIC_GOOGLE_SITE_VERIFICATION=...
PUBLIC_BING_VERIFICATION=...
```

## Honeypot (`/internal-vault/`)

Jebakan dekoratif untuk scanner: meme `bait.avif` (12 KB), telemetri klien **lokal** (tanpa CDN pihak ketiga, tanpa pengiriman data selain pengecekan IP publik lewat ipify), klasifikasi scanner + threat score, auth gate & tombol `backup_db.sql` yang menghindari kursor, JWT palsu, dan stream log teapot.

- `_redirects` + `robots.txt` mengarahkan path decoy (`/.env`, `/wp-admin/`, `/wp-login.php`, `/phpmyadmin/`, `/actuator/env`, dll.) ke halaman ini dengan **status 200** (rewrite) agar terlihat seperti aset benar-benar terbuka bagi scanner — tanpa Pages Functions, jadi tidak memakai kuota 100.000 request/hari Workers.
- `_headers` memasang `noindex`, `Cache-Control: no-store`, dan CSP ketat pada seluruh path honeypot.
- `public/internal-vault/backup_db.sql` adalah file umpan berisi lelucon, nol kredensial asli.

## Deploy

Hasil `bun run build` adalah folder `dist/` murni statis — deploy ke **Netlify, Vercel, Cloudflare Pages, GitHub Pages**, atau VPS mana pun (serve `dist/` lewat Nginx/Caddy). Tidak ada server Node yang dibutuhkan.

## Lisensi & Kredit

Konten pribadi milik Jayyid Jiddan As Sidiq. Tema & komponen dibuat khusus untuk portofolio ini. Ikon: Lucide (ISC). Font: Geist & Geist Mono (OFL, via Fontsource).

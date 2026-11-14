# Portofolio Cybersecurity — Jayyid Jiddan As Sidiq (@gm.jayy)

Portofolio single-page bertema terminal cybersecurity (dark emerald), dibangun dengan **Next.js 16 + TypeScript + Tailwind CSS 4**. Ringan: seluruh halaman dirender statis di server, JS klien hanya dipakai di 4 komponen kecil (navbar, reveal, hero, certifications), tanpa database/API/library animasi.

## Menjalankan Proyek

Proyek ini memakai **Bun** sebagai package manager & runtime (bukan npm). Pastikan **Bun 1.2+** sudah terpasang (`curl -fsSL https://bun.sh/install | bash`).

```bash
# 1. Install dependensi
bun install

# 2. Mode development → http://localhost:3000
bun run dev
```

## Build Produksi

```bash
bun run build
bun run start   # menjalankan server standalone via runtime Bun
# Alternatif node: bun run start:node  (node .next/standalone/server.js)
```

> Catatan: script `build` memakai `cp` (Linux/macOS). Di Windows gunakan WSL atau salin manual `.next/static` → `.next/standalone/.next/static` dan `public` → `.next/standalone/public`.

## Edit Konten (1 File!)

Semua teks, sertifikat, writeup, hall of fame, sosial, dan navigasi terpusat di:

```
src/lib/portfolio-data.ts
```

- **Profil, bio, usia** → objek `profile` (usia dipakai di kartu Tentang dan terminal hero)
- **Statistik hero** → dihitung otomatis dari `getStats()`, tidak perlu diedit
- **Sertifikat** → array `certifications` (field `imageUrl` menunjuk gambar di `public/certs/*.webp`; hapus field tersebut jika tidak ingin thumbnail/viewer tampil)
- **Hall of Fame** → array `hallOfFame` (entri dengan `featured: true` tampil sebagai kartu besar)
- **Writeup Medium** → array `writeups`
- **Sosial & navigasi** → `socials` dan `navLinks`

## Mengganti Gambar Sertifikat

1. Simpan scan/PDF sertifikat sebagai gambar ke `public/certs/` (nama file bebas, mis. `jombang.webp`).
2. Optimasi otomatis (resize ≤960px, WebP q72 — satu perintah):
   ```bash
   bun run optimize:images
   ```
3. Update field `imageUrl` pada sertifikat terkait di `portfolio-data.ts`.

Viewer/lightbox, navigasi ←/→, tombol Esc, dan lazy-load sudah otomatis mengikuti data.

## Arah Desain & Rulebook

- **`DESIGN.md`** — arahan visual: identitas terminal, palet, dosis glow/motion, dan alasan tiap keputusan (WAJIB dibaca sebelum mengubah UI).
- **`AGENTS.md`** — routing untuk AI coding agent + rulebook **anti-slop v3.2.30** yang terpasang di `.agents/skills/` (filter anti output generik untuk agent seperti Codex/Copilot/Kimi/Pi). Semua keputusan visual wajib punya alasan tertulis dan lolos Delivery Gate antislop.
- Kontras warna terverifikasi WCAG AA via `python3 scripts/contrast-theme.py` (WCAG 2.x, oklch → sRGB).

## Struktur Penting

```
src/
├── app/
│   ├── layout.tsx        # Metadata SEO + JSON-LD Person + canonical/OG/Twitter
│   ├── page.tsx          # Rakitan seluruh section
│   ├── sitemap.ts        # /sitemap.xml (otomatis)
│   ├── robots.ts         # /robots.txt + directive Sitemap
│   ├── icon.svg          # Favicon SVG (identitas terminal)
│   ├── favicon.ico       # Fallback ico 16/32/48
│   └── globals.css       # Tema emerald terminal + utilitas kustom
├── components/portfolio/
│   ├── navbar.tsx        # Progress bar, active-section, menu mobile
│   ├── hero.tsx          # Typewriter + jendela terminal + statistik
│   ├── about.tsx         # Bio + kartu identitas
│   ├── skills.tsx        # Daftar keahlian (baris, bukan grid kartu)
│   ├── certifications.tsx# Filter kategori + viewer sertifikat (lightbox)
│   ├── hall-of-fame.tsx  # Pengakuan resmi
│   ├── writeups.tsx      # Writeup utama + tautan Medium
│   ├── contact.tsx       # Email + sosial
│   └── footer.tsx
└── lib/portfolio-data.ts # ⭐ SEMUA KONTEN DI SINI
```

## Deploy

- **Vercel (paling mudah):** push ke GitHub → import di vercel.com → selesai (tanpa konfigurasi tambahan).
- **VPS/shared:** jalankan `bun run build` lalu serve folder standalone di belakang Nginx/Caddy.

## Lisensi & Kredit

Konten pribadi milik Jayyid Jiddan As Sidiq. Tema & komponen dibuat khusus untuk portofolio ini. Rulebook anti-slop: [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) (MIT).

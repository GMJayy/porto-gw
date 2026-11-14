# LAPORAN PERBAIKAN PORTOFOLIO

Dikerjakan dengan rulebook **anti-slop v3.2.30** (miqdadbadjuber/anti-slop) yang terpasang
di `.agents/skills/` project ini. Mode: **during** (aturan diterapkan sambil mengedit).
Semua angka kontras dihitung dengan `scripts/contrast-theme.py`, semua interaksi
diklik-telusuri di headless browser (bukti di bagian bawah).

## Ringkasan

Repo ini semula adalah scaffold Next.js template dengan ±90 file & 70+ dependensi,
dari mana hanya ~15 file yang benar-benar dipakai. Perbaikan mencakup tiga lapis:
(1) pembersihan slop template & dead code, (2) pelanggaran aturan anti-slop pada
teks/UI, (3) cacat aksesibilitas, konsistensi data, dan robustness.

## Temuan & Perbaikan

### A. Slop template & dead code (C-3, C-2, antislop-code)

| # | Temuan | Perbaikan |
|---|--------|-----------|
| A1 | 44 komponen `src/components/ui` (shadcn) tak pernah diimpor | Dihapus semua |
| A2 | Hooks `use-mobile`, `use-toast`, `lib/db.ts` (Prisma), `lib/utils.ts` tak dipakai | Dihapus |
| A3 | API route `src/app/api` hanya mengembalikan "Hello, world!" | Dihapus |
| A4 | Prisma, next-auth, framer-motion, recharts, zod, zustand, react-query, dnd-kit, mdxeditor, z-ai-sdk, dll. tidak pernah diimpor | 30+ dependensi dihapus; `npm install` turun dari ±1000 ke 361 paket |
| A5 | `tailwind.config.ts` gaya v3 + `components.json` mati (proyek memakai Tailwind v4 `@theme`) | Dihapus |
| A6 | `next.config.ts`: `typescript.ignoreBuildErrors: true` (menyembunyikan error), `reactStrictMode: false` | Dihapus/diaktifkan; build kini lolos cek tipe sungguhan |
| A7 | `eslint-config-next` v14 dengan Next 16 (konflik peer eslint 9) | Diselaraskan ke v16 |
| A8 | `npm start` memakai `bun`; `dev` mencemari log via `tee` | `start` pakai node; `dev` bersih |
| A9 | Komentar & config menyesatkan (mis. "tanpa framer-motion" padahal ada di package.json) | README & package.json konsisten dengan isi repo |

### B. Aturan anti-slop pada teks & UI

| # | Aturan | Temuan | Perbaikan |
|---|--------|--------|-----------|
| B1 | R-02 (Hard Gate) | Em/en dash di 18 titik teks UI: tagline, bio, deskripsi sertifikat, attribusi quote, footer, badge hero, metadata, dsb. | Semua diganti koma/titik dua/parentheses; "11–12 Agustus" → "11-12". Sisa dash hanya di komentar kode & DESIGN.md (bukan teks UI) |
| B2 | R-17 / C-5 | Statistik hero dikode manual: "9 Sertifikat" padahal datanya 10, "4 Pengakuan" padahal 5 | Dihitung otomatis dari array via `getStats()` — tidak bisa lagi tidak sinkron |
| B3 | R-05 + ui skill | Jendela terminal palsu di hero (pola terdaftar) | **Dipertahankan sebagai motif identitas pemilik** (dicatat di DESIGN.md sesuai protokol konflik R-37); isinya fakta asli (CVE publik & apresiasi nyata), bukan kostum kosong |
| B4 | R-13 / R-12 / R-19 | Glow di chip filter, kartu, hover lift `-translate-y` + `scale-110` di hampir semua kartu & ikon; dot status `animate-ping` tanpa akhir | Glow tinggal di CTA utama + titik di nama (fokus 1–2 elemen); lift/scale ikon dihapus; ping dihapus, dot status asli tetap |
| B5 | R-14 / R-05 | Skills: 4 kartu identik; Writeups: grid 2 kolom berisi 1 artikel + 1 kartu CTA "placeholder" | Skills jadi daftar baris bergaris (komposisi berbeda); Writeup tampil full-width + baris kecil "ikuti Medium" |
| B6 | R-09 / R-31 | Badge di atas H1 memakai em dash dan efek animate-in | Teks diperbaiki ("Indonesia · open to collab", status ketersediaan nyata pemilik); animasi dihapus |
| B7 | R-04 | Ikon skills generik (Sword, ShieldPlus, Code2) | Diganti relevan: Globe (web), Network (jaringan), Radar (OSINT/recon), Wrench (tools) |
| B8 | ui skill | Overlay "Lihat Sertifikat" `bg-black/55` + teks emerald — di atas scan sertifikat putih kontras bisa jauh di bawah AA | Scrim `bg-black/70` + teks putih (≈8.5:1 pada kasus terburuk) |

### C. Aksesibilitas & robustness (R-25, R-32, R-39, R-03, C-4)

| # | Temuan (terverifikasi skrip/browser) | Perbaikan |
|---|--------------------------------------|-----------|
| C1 | Teks `muted-foreground/60` dan `/50` (index 0x0X, kontak) kontras 2.61:1 & 2.19:1 — FAIL WCAG AA | Dinaikkan ke `muted-foreground` penuh (5.05:1 PASS); seluruh pasangan lain diverifikasi skrip: body 16.02:1, muted 5.05–5.45:1, emerald 10.22:1, teks tombol ≈5.9:1 |
| C2 | Tailwind v4 mereset `button { cursor: default }` | Base layer: `cursor: pointer` untuk semua kontrol aktif, `not-allowed` saat disabled (R-39) |
| C3 | `:focus-visible` tidak dijamin terlihat | Outline 2px emerald + offset di base layer; diverifikasi via Tab di browser |
| C4 | Navbar & CTA hero memakai `<button>` untuk navigasi | Diganti `<a href="#section">` asli (keyboard-friendly, tanpa JS pun jalan) |
| C5 | Filter sertifikat memakai `role="tablist"/"tab"` tanpa tabpanel (ARIA kontradiktif) | `role="group"` + `aria-pressed`; target sentuh chip 44px |
| C6 | Tombol menu mobile tanpa `aria-controls`; item 40px | `aria-controls="menu-mobile"` + `min-h-11` (44px terverifikasi) |
| C7 | Reveal: konten `opacity: 0` sampai IntersectionObserver jalan — tanpa JS/gagal IO, seluruh bagian tengah halaman tak muncul (terlihat di screenshot pertama: halaman "hitam" di bawah hero) | Fallback tampil paksa 1,6 s + `<noscript>` menampilkan semua; terverifikasi konten penuh muncul |
| C8 | Typewriter mengabaikan `prefers-reduced-motion` | Deteksi `matchMedia`, tampil statis; progress bar, bounce, animate-in ikut berhenti di reduced-motion |
| C9 | Tombol prev/next lightbox 40px | 48px; Escape/panah tetap berfungsi |
| C10 | Tombol CTA semuanya tanpa `type="button"` | Ditambahkan pada semua `<button>` |

### D. Fakta terverifikasi (C-5)

- Quote Hall of Fame VU Amsterdam: *persis* ada di halaman resmi vu.nl (diverifikasi web, 13 Nov 2026).
- URL writeup Medium valid (punya pemilik, judul sesuai).
- Angka statistik kini diturunkan dari data, bukan diketik manual.

## Bukti klik-telusuri (R-35, build produksi `node .next/standalone/server.js`)

- Build `npm run build`: sukses, TypeScript + ESLint bersih (tanpa `ignoreBuildErrors`).
- Halaman termuat: **0 error console**, tanpa page error.
- Nav "Sertifikat"/"#writeups": halaman bergulir ke section, URL berubah `#...` → PASS.
- Filter "VDP": 4 kartu; "Sertifikasi": 2 kartu; "Semua": 10 kartu → PASS.
- Klik thumbnail: lightbox terbuka (judul + ID tampil), `→` maju 1/4 → 2/4, `Esc` menutup → PASS.
- Menu mobile (`aria-expanded` true/false): 8 item, tinggi item 44px, klik link menutup menu & bergulir → PASS.
- Mobile 390px: `scrollWidth == 390` (nol overflow horizontal), seluruh 8 segmen layar bebas tabrakan → PASS.
- Tab keyboard: outline solid 2px terlihat → PASS.
- Skala desktop 1280px full-page: semua section ter-render, ritme antar-section bervariasi → PASS.

## Delivery Gate anti-slop (versi ringkas)

**Hard Gate:** R-02 PASS (0 dash di teks UI, terverifikasi grep + rendered HTML) · R-03 PASS (nol overflow, target ≥44px) · R-17/R-18/R-36/R-38 PASS (semua angka/quote/klaim dari data asli atau terverifikasi) · R-24/R-26 PASS (semua link punya tujuan nyata; tidak ada kontrol mati) · R-25 PASS (semua pasangan lolos AA via skrip) · R-32/R-39 PASS (keyboard, focus terlihat, cursor affordance, aria-label, reduced-motion) · R-34 N/A (tema gelap tunggal, alasan brand di DESIGN.md) · R-35 PASS (klik-telusuri tercatat di atas) · R-33 PASS (tidak ada patch script) · R-27 N/A (halaman statis tanpa fetch; semua kategori filter selalu berisi) · R-28 N/A (tidak ada FAQ) · R-23 PASS (logo tetap milik pemilik; tidak ada aset baru direkayasa) · R-40 PASS (next/image + `sizes`, tanpa script pihak ketiga render-blocking; tidak ada angka performa yang di-report tanpa pengukuran).

**Purpose-Gate:** R-01/R-07 (grid hero: alasan identitas di DESIGN.md) · R-04 (ikon relevan per konten) · R-06 (mono untuk label terminal = identitas; Geist untuk kalimat) · R-08 (panah ↗ hanya di link eksternal Medium = petunjuk arah nyata) · R-09 (badge = status verifikasi nyata) · R-10 (blur hanya navbar & jendela terminal) · R-12/R-13 (glow & shadow terdosis) · R-14 (komposisi kartu kini bervariasi) · R-19 (MOTION 2: reveal sekali, tanpa loop) · R-22 N/A (tanpa ilustrasi generik).

**Liveliness:** dial dideklarasikan (ENERGY 2 / RHYTHM 2 / MOTION 2) dan konsisten dengan hasil; satu titik fokus per layar; satu aksen (emerald) terdosis; motif identitas terminal berulang; whitespace struktural.

**Quality Locks:** C-1..C-5 PASS · R-05 (ritme section bervariasi) · R-11 (radius konsisten) · R-15/R-16 (CTA spesifik: "Lihat Sertifikasi", "Baca di Medium"; tanpa buzzword) · R-20 (identitas terminal, bukan klon Linear/Vercel) · R-21 (dark = alasan brand, tercatat) · R-29 (2 inti + 1 aksen + status semantik) · R-30 PASS · R-31 (setiap keputusan punya alasan tertulis di DESIGN.md).

**Status: PASS — layak dikirim.**

---

# Pembaruan v2 — 13 November 2026

## Konten (semua berbasis sumber terverifikasi)

1. **LinkedIn di footer & kontak** — akun `linkedin.com/in/jayyidjiddanassidiq` ditambahkan sebagai entri pertama di `socials` (data), dirender di footer (baris ikon bulat baru) dan grid kontak. URL identik dengan tautan LinkedIn yang WHO cantumkan pada entri Hall of Fame milik Jayyid.
2. **WHO Hall of Fame** — entri "WHO · World Health Organization — Vulnerability Hall of Fame" ditambahkan setelah VU Amsterdam, dengan tautan langsung ke halaman *Ethical Hacker List*. Kepastian: nama "Jayyid Jiddan As Sidiq" **terverifikasi ada** di daftar resmi WHO (Reported Information Disclosure, 3 Oktober 2026) — diperiksa langsung di who.int sebelum ditulis. Statistik hero "Pengakuan Resmi" otomatis 5 → 6 via `getStats()`.
3. **Wording SBA.gov** — deskripsi kartu sertifikat, kartu Hall of Fame, dan bio diubah menjadi "berpartisipasi dalam menemukan dan melaporkan celah keamanan di SBA.gov" + catatan penemuan bersama rekan riset, sesuai permintaan.

## Toolchain: npm → Bun

- Dependensi kini terkunci di **`bun.lock`** (package-lock.json dihapus); install/build via `bun install` & `bun run build`.
- `bun run start` menjalankan server standalone dengan **runtime Bun** (`bun .next/standalone/server.js`); tersedia `bun run start:node` sebagai fallback Node.
- Script baru `bun run optimize:images` (sharp) untuk optimasi gambar sertifikat.

## Performa & Mobile

- **Gambar sertifikat** 9 file: 1600px/824KB → **960px WebP q72 / 350KB (-58%)**; tetap tajam untuk kartu (~400px) dan lightbox (~1024px).
- **next.config.ts**: `poweredByHeader: false`, `compress: true`, `optimizePackageImports: ["lucide-react"]`; HTML index 172KB → **23KB gzip**.
- **Bug menu mobile diperbaiki**: `max-h-96` (384px) memotong item bawah (7 tautan + tombol kontak ± 440px) → kini `max-h-[min(34rem,calc(100dvh-4.5rem))]` + scrollable; seluruh item sampai "$ contact_me" terjangkau di layar 390px (terverifikasi screenshot).
- **Spacing section**: `py-24` → `py-16 sm:py-24` pada 6 section agar alur mobile lebih rapat tanpa mengubah tampilan desktop.
- Metadata SEO diperbarui (WHO, SBA.gov, LinkedIn) pada description/keywords/OG/Twitter.

## Verifikasi ulang

- Build bersih (`bun run build`), server Bun merespons 200 di localhost:3000.
- HTML hasil render memuat: tautan LinkedIn (footer + kontak), kartu WHO (detail "Reported Information Disclosure · 3 Oktober 2026", link ethical-hacker-list), wording baru SBA.gov, statistik 10/1/6/15.
- Screenshot desktop (Hall of Fame + footer) & mobile 390px (menu penuh) diperiksa visual; tidak ada overflow/regresi.

---

# Pembaruan v3 — 13 November 2026 (Audit SEO)

## Hasil audit situs live (www.jayy.my.id)

**Sudah bagus:** 1 h1 + 6 h2 + 22 h3 rapi · 9/9 gambar ber-alt · lang="id" · HTTPS + redirect 308 non-www→www & http→https · HTML statis pre-render (mudah di-crawl) · title 48 karakter · mobile-friendly · cepat (gzip 23KB, gambar WebP teropt di v2).

**Gap yang ditemukan (semua diperbaiki di v3):**

| Gap | Perbaikan |
|---|---|
| `/sitemap.xml` 404 | `src/app/sitemap.ts` — sitemap XML valid berisi URL kanonik |
| `robots.txt` tanpa directive Sitemap | `public/robots.txt` diganti `src/app/robots.ts` (auto + `Sitemap:`) |
| Tidak ada canonical & metadataBase | `metadataBase: https://www.jayy.my.id` + `alternates.canonical: "/"` |
| Tidak ada og:image (share medsos polos) | `public/og-image.png` 1200×630 tema terminal (generator `bun scripts/generate-og.mjs`) + og:url, og:siteName, og:locale id_ID, twitter summary_large_image |
| Tidak ada structured data | JSON-LD `Person` (nama, jobTitle, sameAs LinkedIn/Medium, award 3 hall of fame, knowsAbout) — tervalidasi |
| `/favicon.ico` 404 | `src/app/icon.svg` (identitas terminal ">_") + `src/app/favicon.ico` 16/32/48 |
| Meta description 230 karakter (terpotong di SERP) | dipangkas ke 146 karakter, keyword tetap |

## Temuan penting: indeks Google masih situs lama

Pencarian `site:jayy.my.id` menampilkan judul lama ("Jayy (GMJayy) - Backend & CLI Developer | Golang | Rust | Python") — cache indeks sebelum portofolio ini online. **Tindakan (hanya bisa oleh pemilik situs):** daftarkan/masuk ke Google Search Console → verifikasi www.jayy.my.id → ajukan sitemap `https://www.jayy.my.id/sitemap.xml` → Request Indexing pada beranda.

## Verifikasi lokal (semua lulus)

- `/robots.txt` 200 · `/sitemap.xml` 200 (XML valid) · `/og-image.png` 200 (98KB) · `/favicon.ico` 200
- Head: canonical, og:image, og:locale, og:url, twitter:card summary_large_image, 2 link ikon, 1 blok JSON-LD valid
- OG image diperiksa visual: teks tidak terpotong, identitas tema konsisten

---

# Pembaruan v4 — 14 November 2026 (Sertifikat TryHackMe "Downtime")

- Sertifikat baru ditambahkan: **"Downtime — Certificate of Participation", TryHackMe, 27 Oktober 2026** (ID `THM-HNCH7UM1VD`) — melacak aktivitas tidak wajar pada jaringan terkompromikan: alert triage, threat hunting, forensics, incident response. Kategori Course, gambar `/certs/thm-downtime.webp`.
- PDF asli (595KB) dikonversi via `pdftoppm` 150dpi + pipeline `optimize-certs.mjs` → WebP 960px **16KB** (sama dengan sertifikat lain).
- Statistik hero otomatis 10 → **11 Sertifikat & Apresiasi** (dihitung dari `certifications.length` — tidak ada angka yang di-hardcode).
- Chip OG image diperbarui "10 sertifikat" → "11 sertifikat", og-image diregenerasi.
- Verifikasi: build bersih, HTML berisi kartu Downtime + credential ID, statistik `>11<` ter-render, `/certs/thm-downtime.webp` 200 (valid, non-blank), 10 gambar sertifikat muncul di section (srcset next/image).

# Pembaruan v5 — 14 November 2026 (Favicon dari avatar GitHub)

- Favicon baru dibuat dari avatar GitHub (`avatars.githubusercontent.com/u/181741478`, JPEG 400×400) menggantikan icon terminal SVG lama.
- File yang dihasilkan (konvensi file Next.js App Router, tidak perlu key `icons` di metadata):
  - `src/app/favicon.ico` — multi-ukuran 16/32/48 (tab browser, shortcut, bookmark) — 8,7KB
  - `src/app/icon.png` — 256×256 untuk browser modern & PWA — 100KB
  - `src/app/apple-icon.png` — 180×180 untuk iOS home screen — 55KB
  - `src/app/icon.svg` (logo lama) dihapus agar tidak bentrok dengan favicon baru.
- Resampling LANCZOS, dikonversi RGBA (transparansi terjaga untuk ico/png).
- Verifikasi build produksi: `/favicon.ico` → 200 `image/x-icon`, `/icon.png` → 200, `/apple-icon.png` → 200; HTML head berisi `<link rel="icon" sizes="48x48">`, `<link rel="icon" sizes="256x256">`, dan `<link rel="apple-touch-icon" sizes="180x180">` (di-generate otomatis Next.js).
- Catatan deploy: setelah push ke Vercel, cek `https://www.jayy.my.id/favicon.ico`. Jika tab masih menampilkan icon lama, itu cache browser — hard refresh (Ctrl+Shift+R) atau tunggu cache expired.

# Pembaruan v6 — 14 November 2026 (Optimasi SEO)

Fondasi SEO sebelumnya (canonical, OpenGraph, Twitter card, Person JSON-LD, robots.txt, sitemap) dipertahankan; versi ini menambah sinyal indexing yang lebih kuat agar profil lebih mudah ditemukan Google:

- **Direktif robots & googlebot** di metadata: `index, follow` + `max-image-preview:large`, `max-snippet:-1`, `max-video-preview:-1` — gambar & cuplikan SERP tampil maksimal.
- **JSON-LD dinaikkan ke wrapper `ProfilePage`** (dokumen Google "ProfilePage structured data") dengan `mainEntity: Person`, `inLanguage: id` — sinyal resmi halaman-profil untuk pengetahuan Google.
- **`hasCredential`**: 11 sertifikat/apresiasi dari `portfolio-data.ts` (selalu sinkron dengan UI, bukan hardcoded) diekspos ke Google sebagai `EducationalOccupationalCredential` — nama, penerbit (`awardedBy`), dan `identifier` (nomor kredensial resmi).
- **`sameAs` ditambah `https://github.com/GMJayy`** (resolve dari ID avatar 181741478 via GitHub API) — melengkapi LinkedIn & Medium untuk entity linking.
- **`image` di Person** → og-image, untuk tampilan knowledge panel.
- **Slot verifikasi mesin pencari via env Vercel** (opsional, tanpa placeholder hardcode): `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → `<meta name="google-site-verification">`, `NEXT_PUBLIC_BING_VERIFICATION` → `<meta name="msvalidate.01">`. Kosong = meta tidak dirender. Alternatif tanpa kode: verifikasi GSC via DNS TXT di pengelola domain.
- Verifikasi build produksi: `<meta name="robots" content="index, follow">`, `<meta name="googlebot" content="max-video-preview:-1, max-image-preview:large, max-snippet:-1">`, canonical `https://www.jayy.my.id`, JSON-LD valid (parse + hitung: ProfilePage → Person, 3 sameAs, 11 hasCredential), slot verifikasi kosong = tidak ada meta verifikasi ter-render.
- Sitemap & robots.txt tidak diubah (sehat: 200, XML valid, sudah ditautkan).

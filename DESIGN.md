# DESIGN.md — Arahan Visual Portofolio Jayyid Jiddan As Sidiq (@gm.jayy)

Dokumen ini adalah **sumber arah desain** (R-37 antislop): identitas, palet,
tipografi, dan alasan tiap keputusan visual. `AGENTS.md` meroute agent ke sini;
rulebook `.agents/skills/` memfilter eksekusinya.

## Identitas

Portofolio pribadi seorang **security researcher berusia 15 tahun** yang
bekerja di terminal setiap hari: riset kerentanan, pelaporan VDP, writeup.
Identitas visualnya adalah **terminal itu sendiri** — bukan "tema hacker"
sebagai kostum, melainkan lingkungan kerja nyata pemiliknya:

- Prompt `$ whoami`, `➜`, `// komentar`, dan `~`/handle sebagai logo.
- Penomoran section `01`–`06` ala daftar proses.
- Mono kecil untuk label & meta; sans (Geist) untuk kalimat agar terbaca.

> **Keputusan warisan (dicatat sesuai protokol R-37):** tema pemilik sudah
> memakai jendela terminal sebagai visual hero. Aturan antislop menandai
> "fake terminal window" sebagai pola default, tetapi di sini itu motif
> identitas yang dipilih pemilik dan isinya adalah **fakta asli** (CVE
> publik yang ia reproduksi, apresiasi VDP nyata). Keputusan: **dipertahankan**.

## Palet (R-01, R-29)

2 warna inti + 1 aksen + warna semantik status:

| Peran | Nilai | Alasan |
|---|---|---|
| Latar | oklch emerald sangat gelap (0.155) | Kertas terminal gelap, satu keluarga hue dengan aksen |
| Teks utama | oklch 0.93 | 16.0:1 di atas latar |
| **Aksen** | emerald 400/500 | Dipakai terbatas: CTA utama, teks interaktif, satu titik fokus per layar |
| Status | amber/orange/red (badge tingkat kesulitan HTB/THM) | Semantik konvensi writeup, bukan dekorasi |

Glow dosis maksimal: hover CTA utama + titik pada nama di H1. Tidak ada glow
di kartu, badge, atau latar. Blur (backdrop) hanya di navbar saat scroll dan
jendela terminal; kartu datar.

## Teknik yang disengaja (alasan tertulis, R-31)

- **Grid blueprint hanya di hero** (R-07): mengulang bahasa kertas grafik
  terminaltempat kerja riset; satu section saja, bukan tekstur full-page.
- **Badge status di atas H1** (R-09): "Indonesia · open to collab" adalah
  status ketersediaan nyata pemilik, bukan label kategori yang sudah
  terkandung di judul.
- **Badge "Resmi"/"In Progress"** di sertifikat: status verifikasi
  fungsional, bukan kapsul dekoratif.
- **Ritme section bervariasi** (R-05): hero terminal → kartu bio + kartu
  identitas → daftar baris keahlian → grid sertifikat (dengan viewer) →
  kartu featured HOF + grid → writeup full-width → CTA email. Tidak ada
  dua section berturut-turut dengan komposisi kartu identik.
- **Motion: MOTION 2** (scroll-reveal), **ENERGY 2**, **RHYTHM 2**. Reveal
  fade-up sekali per elemen; tanpa pulse tanpa akhir, tanpa float/scale
  bertumpuk; semua gerak berhenti di `prefers-reduced-motion`.
- **Dark tanpa toggle** (R-21): identitas terminal adalah alasan brand;
  kontras sudah diverifikasi (5.05:1 muted, 5.45:1 body, ≥9:1 aksen).

## Kontras (R-25) — terverifikasi dengan skrip, bukan perkiraan

Semua pasangan dihitung dengan `scripts/contrast-theme.py` (WCAG 2.x):
teks utama 16.02:1, muted 5.05–5.45:1, emerald di latar 10.22:1, teks tombol
emerald-950 di atas emerald-500 ≈ 5.9:1, overlay viewer memakai putih di
atas scrim hitam 70% agar aman di atas scan sertifikat berwarna terang.

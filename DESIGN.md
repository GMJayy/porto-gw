# DESIGN.md — Arahan Visual Portofolio Jayyid Jiddan As Sidiq (@Jayy)

Dokumen ini adalah **sumber arah desain**: identitas, palet, tipografi, dan
alasan tiap keputusan visual.

## Identitas

Portofolio pribadi seorang **security researcher berusia 15 tahun**. Identitas
visualnya adalah **cybersecurity yang tenang dan kredibel** — bukan kostum
"hacker" atau motif terminal:

- Logo perisai (shield-check) + handle sebagai penanda brand.
- Penomoran section `01`–`06` sebagai ritme daftar proses.
- Mono kecil (Geist Mono) untuk label & meta; sans (Geist) untuk kalimat.

> **Keputusan pencatatan (revisi v2.0.0):** versi sebelumnya memakai jendela
> terminal, typewriter `$ whoami`, dan kursor berkedip sebagai motif hero.
> Atas keputusan pemilik, **seluruh fitur terminal dihapus**. Kekosongan itu
> diisi kartu "Pengakuan & Apresiasi" yang berisi **fakta asli** (Hall of Fame
> VU Amsterdam & WHO, VDP SBA.gov, apresiasi pemerintah RI) — konten nyata
> menggantikan dekorasi.

## Palet

2 warna inti + 1 aksen + warna semantik status:

| Peran | Nilai | Alasan |
|---|---|---|
| Latar | oklch emerald sangat gelap (0.155) | Kertas kerja gelap, satu keluarga hue dengan aksen |
| Teks utama | oklch 0.93 | 16.0:1 di atas latar |
| **Aksen** | emerald 400/500 | Dipakai terbatas: CTA utama, teks interaktif, satu titik fokus per layar |
| Status | amber/orange/red (badge tingkat kesulitan HTB/THM) | Semantik konvensi writeup, bukan dekorasi |

Glow dosis maksimal: hover CTA utama + titik pada nama di H1. Tidak ada glow
di kartu, badge, atau latar. Blur (backdrop) hanya di navbar saat scroll dan
dialog viewer; kartu datar.

## Teknik yang disengaja (alasan tertulis)

- **Grid blueprint hanya di hero** (R-07): mengulang bahasa kertas grafik
  tempat kerja riset; satu section saja, bukan tekstur full-page.
- **Badge status di atas H1** (R-09): "Indonesia · open to collab" adalah
  status ketersediaan nyata pemilik.
- **Peran sebagai chip statis** (v2.0.0): tiga peran tampil sekaligus tanpa
  animasi — konten langsung terbaca, tanpa JS, tanpa CLS.
- **Badge "Resmi"** di sertifikat: status verifikasi fungsional, bukan kapsul
  dekoratif.
- **Ritme section bervariasi** (R-05): hero (kartu pengakuan) → kartu bio +
  kartu identitas → daftar baris keahlian → grid sertifikat (dengan viewer
  `<dialog>`) → kartu featured HOF + grid → writeup full-width → CTA email.
  Tidak ada dua section berturut-turut dengan komposisi kartu identik.
- **Motion: MOTION 2** (scroll-reveal sekali per elemen). Tanpa pulse tanpa
  akhir, tanpa float/scale bertumpuk; semua gerak berhenti di
  `prefers-reduced-motion`; tanpa JS semua konten langsung terlihat.
- **Dark tanpa toggle** (R-21): identitas brand; kontras diverifikasi
  (`scripts/contrast-theme.py` di repo lama tetap berlaku — palet tidak berubah).

## Kontras — terverifikasi dengan skrip, bukan perkiraan

Semua pasangan dihitung WCAG 2.x (oklch → sRGB): teks utama 16.02:1,
muted 5.05–5.45:1, emerald di latar 10.22:1, teks tombol emerald-950 di atas
emerald-500 ≈ 5.9:1, overlay viewer memakai putih di atas scrim hitam 85%
(`::backdrop`) agar aman di atas scan sertifikat berwarna terang.

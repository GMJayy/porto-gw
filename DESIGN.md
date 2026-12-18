# DESIGN.md: Arahan Visual Portofolio Jayyid Jiddan As Sidiq (@Jayy)

Dokumen ini adalah **sumber arah desain**: identitas, palet, tipografi, dial liveliness, dan alasan tiap keputusan visual.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identitas

Portofolio pribadi seorang **security researcher berusia 15 tahun**. Identitas visualnya adalah **cybersecurity yang tenang dan kredibel**, bukan kostum "hacker" atau motif terminal:

- Wordmark `Jayy.` (tanpa lambang perisai) dengan titik aksen azure sebagai tanda tangan brand.
- Eyebrow mono kecil (`tentang_saya`, `keahlian`, `sertifikat_apresiasi`, `hall_of_fame`, `medium_writeups`, `kontak`) sebagai ritme navigasi section.
- Geist Mono untuk label, kredensial, dan meta; Geist Sans untuk narasi dan judul.

> **Keputusan pencatatan (revisi v2.0.0+):** versi awal memakai jendela terminal, typewriter `$ whoami`, dan kursor berkedip sebagai motif hero. Atas keputusan pemilik, **seluruh fitur terminal dihapus**. Kekosongan itu diisi kartu "Pengakuan & Apresiasi" yang berisi **fakta asli** (Hall of Fame VU Amsterdam & WHO, apresiasi pemerintah RI), sehingga konten nyata menggantikan dekorasi.

## Palet

2 warna inti gelap (biru-slate) + 1 aksen azure (`hue 255`) + warna semantik status:

| Peran | Nilai | Alasan |
|---|---|---|
| Latar | `oklch(0.145 0.008 255)` | Kertas kerja gelap near-neutral biru-slate |
| Permukaan kartu | `oklch(0.185 0.01 255)` | Pemisah hierarki lembut tanpa bayangan berat |
| Teks utama | `oklch(0.93 0.004 255)` | Kontras tinggi di atas latar gelap |
| Teks sekunder | `oklch(0.66 0.014 255)` | Meta & deskripsi tetap nyaman dibaca |
| **Aksen** | `oklch(0.72 0.13 255)` (azure) | Dipakai terbatas: CTA utama, tautan interaktif, titik identitas |
| Status | emerald / amber / orange / red | Semantik tingkat kesulitan writeup HTB/THM, bukan dekorasi |

Glow dosis maksimal: satu radial halus di latar hero. Tidak ada glow di kartu, badge, atau tombol. Blur (`backdrop-filter`) hanya di navbar desktop saat scroll (dinonaktifkan di perangkat sentuh/mobile demi kelancaran scroll).

## Teknik yang Disengaja (Alasan Tertulis)

- **Grid blueprint hanya di hero** (R-07): mengulang bahasa kertas kerja riset pada satu section saja, bukan tekstur seluruh halaman.
- **Badge status di atas H1** (R-09): "Indonesia · open to collab" adalah status ketersediaan nyata pemilik.
- **Peran satu baris**: "Cybersecurity Researcher" tampil statis tanpa animasi agar konten langsung terbaca tanpa JS dan tanpa CLS.
- **Badge "Resmi"** di sertifikat: status verifikasi fungsional, bukan kapsul dekoratif.
- **Ritme section bervariasi** (R-05): hero (kartu pengakuan + statistik) -> kartu bio dengan drop-cap -> daftar baris keahlian -> grid sertifikat terfilter (ringkas 6 kartu awal pada tab Semua + lightbox dengan navigasi Prev/Next) -> kartu featured HOF + grid -> writeup full-width -> CTA email + grid sosial.
- **Aset gambar AVIF langsung di repo**: seluruh gambar sertifikat (full <=960px & thumbs <=480px, dengan crop 4:3 dari atas untuk dokumen portrait di thumbnail) disimpan langsung sebagai `.avif` agar build cepat dan transfer ke browser minimal.
- **Motion: MOTION 2** (scroll-reveal translasi sekali per elemen tanpa opacity fade). Semua transisi dan spinner berhenti pada `prefers-reduced-motion: reduce`; tanpa JS seluruh konten langsung terlihat.
- **Dark tanpa toggle** (R-21): identitas brand personal yang sengaja gelap sejak awal; seluruh teks dan kontrol mengikuti kontras WCAG AA.

# DESIGN.md

Arah: The well-kept board, seed 359480670.

Satu redraw: palet dealt greys and mint diganti menjadi kertas, abu, dan merah api karena identitas Negara Api menuntut panas dan merah.

Grid 12 kolom, gap 8px, margin 8 sampai 12px. Semua konten dalam tile persegi panjang. Satu radius konsisten 6px.

Warna: kertas #F4F1EA, abu #1B1B1B, merah api #B11226, merah gelap #6E0C1B.

Tipografi: Stack Sans Headline 300 untuk judul, Stack Sans Text 400 dan 500 untuk teks.

3D: Three.js vanilla, SSR-safe, dynamic import di onMount. Peta fiktif prosedural, partikel data, kontrol drag dan zoom, fallback SVG, reduced motion statis.

Bahasa default Indonesia. English tersedia lewat toggle. Semua data fiktif dan diberi label SIMULASI / FIKTIF.

## Pembaruan realisme

Tampilan diperkuat dengan panel berkas, ID kasus, cap klasifikasi, jam UTC, garis pindai, dan tabel rekaman yang menyerupai sistem administrasi. Semua masih diberi label fiktif dan memakai data sintetis. Realisme dipakai sebagai media literasi, bukan untuk menyesatkan.

## Struktur baru

Alur dipecah per topik dan per bagian. Setiap topik punya lima halaman: menandai target, alat dan cara kerja, animasi, dampak, dan cara mengatasinya. Topik: penyadapan, pengalihan isu, penggiringan opini, gerakan buzzer, dan shadow ban. Semua penjelasan alat bersifat konseptual dan bukan panduan operasional.

## Redesign v0.3.0

Arah visual diganti menjadi web warning dan terminal hacker: hitam, merah alert, hijau terminal, amber peringatan, font monospace, grid keras, scanline CRT, panel berkas, dan logo blok. Tidak ada lagi board kertas merah. 3D dibuat ulang dengan model prosedural yang lebih jelas: tower, perangkat, beam berpartikel, grid lantai, crosshair, ripple dampak, dan perisai heksagonal.

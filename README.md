# NEGARA API: PRD v0.1

Status: rancangan. Belum ada scaffold SvelteKit, build, deploy, atau release.

## 1. Ringkasan

Web simulasi interaktif yang menggambarkan secara fiktif dan edukatif bagaimana sebuah "Negara Api" membayangkan sistem pengawasan rakyat, pengumpulan metadata, dan rekayasa narasi publik. Semua nama, angka, perangkat, dan persona adalah data sintetis. Tidak ada data pribadi nyata, tidak ada kemampuan menyadap perangkat, dan tidak ada instruksi operasional untuk mengintai siapa pun.

Tujuannya literasi digital: membuat pengunjung memahami bentuk pengawasan, jejak data, dan manipulasi narasi agar lebih kritis terhadap informasi.

## 2. Batas

- Simulasi fiktif, bukan tuduhan terhadap pemerintah, lembaga, atau individu nyata.
- "Negara Api" alegori, bukan representasi Indonesia resmi.
- Tidak ada nomor telepon, username, akun, atau lokasi nyata.
- Tidak ada kode yang bisa menyadap WhatsApp, Instagram, Facebook, TikTok, telepon, atau akun lain.
- Tidak ada pengambilan data privat.
- Setiap tombol hanya memutar skenario fiktif dari JSON lokal.
- Label "SIMULASI / FIKTIF" wajib terlihat di header dan setiap modul sensitif.

## 3. Tujuan

- Menjelaskan kategori data yang terekspos dari perangkat sehari-hari.
- Menunjukkan bagaimana metadata dapat dikorelasikan menjadi pola kehidupan.
- Mensimulasikan pengalihan isu dan penggiringan opini publik.
- Memberikan ruang reflektif tentang privasi dan kebebasan berekspresi.

## 4. Non-tujuan

- Bukan tools OSINT operasional.
- Bukan alat pelacakan orang.
- Bukan panduan menyadap perangkat.
- Bukan situs berita atau tuduhan politik.
- Bukan dashboard administrasi sungguhan.

## 5. Persona

- Peserta umum yang ingin memahami privasi digital secara visual.
- Pelajar dan pendidik untuk literasi digital.
- Jurnalis dan peneliti sebagai kerangka konseptual, bukan bukti.
- Aktivis digital yang memahami pola pengawasan dan narasi.

## 6. Perjalanan pengguna

1. Pengunjung melihat peta 3D Negara Api.
2. Pengunjung memilih modul: Perangkat, Jejak Data, Linimasa Pengawasan, Pengalihan Isu, Penggiringan Opini, atau Suara Rakyat.
3. Setiap modul menampilkan animasi 3D dan data sintetis.
4. Pengunjung menggeser kontrol waktu untuk melihat narasi berubah.
5. Pengunjung membaca panel "Apa yang bisa kamu lakukan".
6. Penutup mengajak kembali pada literasi digital dan hak privasi.

## 7. Modul

### P0 Peta Negara Api
Peta 3D fiktif berbentuk kepulauan. Menara, simpul kota, dan jalur data. Partikel bergerak dari perangkat ke menara. Klik simpul untuk membuka modul.

### P0 Perangkat dalam simulasi
Ponsel, laptop, TV, router, mobil, smartwatch, CCTV. Setiap perangkat membuka kartu data sintetis: metadata, perkiraan lokasi, pola aktivitas, dan graph kontak. Tidak ada IP, nomor telepon, atau akun nyata.

### P0 Jejak Data
Alur: perangkat → jaringan → menara → analisis → narasi. Menampilkan jenis data yang dikumpulkan dalam simulasi dan panel "Mengapa ini penting".

### P0 Pengalihan Isu
User memilih isu fiktif: banjir, harga pangan, outage internet, atau demo damai. Simulasi menampilkan isu asli, keyword replacement, framing alternatif, penguatan narasi, dan penyebaran bot fiktif. Panel membedakan fakta, opini, dan framing.

### P0 Penggiringan Opini
Grafik 3D gelombang sentimen. Kontrol waktu: jam 0, 6, 12, 24. Narasi berubah dari perhatian publik menjadi gangguan, ancaman, lalu kembali normal. Menampilkan repetisi, whataboutism, false balance, dan dog whistling.

### P1 Pengancaman dan Tekanan
Simulasi rating tekanan terhadap narasi publik. Bukan ancaman nyata, hanya indikator fiktif. Menunjukkan perubahan bahasa institusi saat merasa terancam.

### P1 Suara Rakyat
Lapisan perlawanan naratif: klarifikasi, arsip, sumber alternatif, dan salam tiga jari sebagai motif visual. User membandingkan narasi resmi fiktif dengan catatan publik fiktif.

### P2 Mode Arsip
Timeline peristiwa fiktif yang bisa diacak untuk melihat pola berulang.

## 8. Arah visual

Arah terpilih: The well-kept board, seed 359480670.

Satu redraw warna: palet dealt greys and mint diganti menjadi abu, kertas, dan merah bata karena identitas Negara Api menuntut panas dan merah, bukan mint.

- Grid 12 kolom, gap 8px, margin 8 sampai 12px.
- Semua konten dalam tile persegi panjang.
- Satu radius konsisten, 0px atau 6px.
- Kertas #F4F1EA, abu #1B1B1B, merah api #B11226, merah gelap #6E0C1B.
- Tipografi Stack Sans Headline dan Stack Sans Text.
- Tanpa bayangan saat diam, tanpa gradien, tanpa ikon generik.

## 9. Animasi 3D

- SvelteKit 2 + Svelte 5 + Three.js vanilla. Tidak memakai Threlte. Semua inisialisasi WebGL dilakukan di onMount.
- Dynamic import Three.js hanya di browser.
- Peta fiktif dari geometri prosedural, bukan peta negara nyata.
- Partikel data bergerak dari perangkat ke menara secara loop.
- Kontrol: drag rotasi, wheel zoom, tombol reset, arrow keys.
- prefers-reduced-motion menampilkan versi statis SVG.
- WebGL gagal: fallback SVG peta dan jalur statis.
- Teks tetap tersedia di DOM, tidak hanya di canvas.

## 10. Data

Contoh:
{
  "id": "modul-pengalihan-01",
  "title": "Dari banjir ke gazebo",
  "category": "framing",
  "facts": ["data fiktif"],
  "opinions": ["narasi fiktif"],
  "devices": ["phone", "tv"],
  "timeline": ["00:00", "06:00", "12:00", "24:00"]
}

Semua file data di src/lib/data/ dengan prefix demo- atau fiktif-.

## 11. Arsitektur teknis

- SvelteKit 2, Svelte 5, adapter-static.
- TypeScript bila dipakai sejak awal.
- CSS global atau Tailwind v4, pilih satu.
- Three.js atau Threlte.
- Tanpa server, API key, atau runtime fetch pihak ketiga.
- Build dan deploy hanya lewat GitHub Actions ke GitHub Pages.
- Satu halaman utama dengan modul berbasis anchor.

## 12. Guardrail etika

- Label fiksi di setiap modul.
- Tanpa data pribadi nyata.
- Tanpa instruksi penyadapan.
- Tanpa logo platform nyata tanpa izin.
- Tanpa tuduhan kepada institusi atau orang tertentu.
- Panel "Cara membaca simulasi ini" di depan.
- Setiap modul ditutup dengan panel "Apa yang bisa dilakukan rakyat": verifikasi sumber, lindungi perangkat, gunakan 2FA, simpan bukti publik.

## 13. Aksesibilitas

- Kontrol 3D punya alternatif tombol teks.
- Kontras minimal AA.
- Fokus keyboard terlihat.
- Teks tidak hanya di canvas.
- Animasi bisa dimatikan.
- Bahasa Indonesia, istilah teknis dijelaskan singkat.

## 14. Milestone

Fase 1: repo, README PRD, workflow Pages, mock 2D board, data fiktif.
Fase 2: scene 3D Negara Api, modul Perangkat, modul Jejak Data.
Fase 3: modul Pengalihan Isu, Penggiringan Opini, kontrol waktu, grafik sentimen.
Fase 4: modul Suara Rakyat, fallback aksesibilitas, reduced motion, audit akhir.

## 15. Keputusan terbuka

- Nama final: NEGARA API atau SIMULASI NEGARA API.
- Bahasa: Indonesia saja atau Indonesia plus English.
- 3D: Threlte atau Three.js vanilla.
- Mode: board terang dengan aksen merah, atau mode gelap permanen.

## 16. Status

Belum ada kode SvelteKit. Belum ada build. Belum ada deploy. Belum ada release.

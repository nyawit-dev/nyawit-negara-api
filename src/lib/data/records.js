export const records = {
  peta: [
    { id: 'NA-PETA-041', time: '04:17:08', node: 'SIM-03', device: 'fiktif-unit-12', signal: 'handover', confidence: '0.62', record: { source: 'menara-2' }, analysis: 'Dua simpul berpindah bersamaan. Kemungkinan pola rute, bukan identitas.', narrative: 'Laporan awal menyebut pergerakan mencurigakan. Tidak ada identitas yang diverifikasi.' },
    { id: 'NA-PETA-042', time: '04:22:41', node: 'SIM-11', device: 'fiktif-unit-07', signal: 'ping', confidence: '0.31', record: { source: 'menara-4' }, analysis: 'Sinyal tunggal. Tidak cukup untuk dikorelasikan.', narrative: 'Ditulis ulang sebagai aktivitas malam hari tanpa konteks.' },
    { id: 'NA-PETA-043', time: '05:01:19', node: 'SIM-18', device: 'fiktif-unit-21', signal: 'roaming', confidence: '0.48', record: { source: 'menara-1' }, analysis: 'Perpindahan antar simpul mengikuti pola harian.', narrative: 'Framing berubah menjadi keberadaan tidak lazim.' }
  ],
  perangkat: [
    { id: 'NA-PER-108', time: '06:14:02', node: 'PONS-2', device: 'fiktif-phone-31', signal: 'app foreground', confidence: '0.71', record: { source: 'perangkat-phone' }, analysis: 'Aplikasi dibuka berulang. Pola rutinitas, bukan isi pesan.', narrative: 'Disebut sebagai pola komunikasi terencana.' },
    { id: 'NA-PER-109', time: '06:19:55', node: 'TV-4', device: 'fiktif-tv-09', signal: 'channel switch', confidence: '0.44', record: { source: 'perangkat-tv' }, analysis: 'Perpindahan kanal meningkat saat siaran berita.', narrative: 'Ditafsirkan sebagai pencarian informasi alternatif.' },
    { id: 'NA-PER-110', time: '06:26:30', node: 'ROUT-1', device: 'fiktif-router-03', signal: 'new client', confidence: '0.29', record: { source: 'perangkat-router' }, analysis: 'Perangkat baru terhubung. Bukan identitas orang.', narrative: 'Dilaporkan sebagai tamu tidak dikenal.' }
  ],
  jejak: [
    { id: 'NA-JEJ-207', time: '07:02:12', node: 'JAR-1', device: 'fiktif-unit-44', signal: 'metadata', confidence: '0.58', record: { source: 'jaringan' }, analysis: 'Metadata memberi waktu dan lokasi perkiraan, bukan isi.', narrative: 'Disebut sebagai bukti komunikasi tanpa penjelasan batasnya.' },
    { id: 'NA-JEJ-208', time: '07:08:44', node: 'MEN-2', device: 'fiktif-unit-44', signal: 'correlation', confidence: '0.37', record: { source: 'menara' }, analysis: 'Korelasi lemah karena waktu bisa bertabrakan.', narrative: 'Ditulis sebagai pola terkonfirmasi.' },
    { id: 'NA-JEJ-209', time: '07:15:03', node: 'ANA-1', device: 'fiktif-unit-44', signal: 'pattern', confidence: '0.19', record: { source: 'analisis' }, analysis: 'Kepastian rendah. Perlu konteks tambahan.', narrative: 'Label keyakinan dihapus dalam ringkasan publik.' }
  ],
  pengalihan: [
    { id: 'NA-PEN-312', time: '08:03:21', node: 'ISU-1', device: 'fiktif-topik-01', signal: 'banjir', confidence: '0.91', record: { source: 'isu asli' }, analysis: 'Topik awal berkaitan dengan drainase dan banjir.', narrative: 'Fakta: hujan dan banjir di wilayah fiktif.' },
    { id: 'NA-PEN-313', time: '08:31:09', node: 'ISU-2', device: 'fiktif-topik-02', signal: 'gazebo', confidence: '0.64', record: { source: 'framing' }, analysis: 'Kata kunci diganti. Fokus bergeser ke fasilitas kecil.', narrative: 'Narasi: gazebo, bukan drainase.' },
    { id: 'NA-PEN-314', time: '09:12:47', node: 'ISU-3', device: 'fiktif-topik-03', signal: 'perdebatan', confidence: '0.42', record: { source: 'pengulangan' }, analysis: 'Pengulangan membuat isu terasa lebih kecil.', narrative: 'Hasil: perhatian publik terpecah.' }
  ],
  opini: [
    { id: 'NA-OPN-401', time: '00:00:00', node: 'GEL-1', device: 'fiktif-aliran-01', signal: 'perhatian', confidence: '0.68', record: { source: 'jam ke-0' }, analysis: 'Topik masih dibahas secara terbuka.', narrative: 'Narasi awal: perhatian publik.' },
    { id: 'NA-OPN-402', time: '12:00:00', node: 'GEL-2', device: 'fiktif-aliran-02', signal: 'gangguan', confidence: '0.55', record: { source: 'jam ke-12' }, analysis: 'Repetisi kata gangguan meningkatkan polarisasi.', narrative: 'Narasi tengah: gangguan.' },
    { id: 'NA-OPN-403', time: '24:00:00', node: 'GEL-3', device: 'fiktif-aliran-03', signal: 'ancaman', confidence: '0.33', record: { source: 'jam ke-24' }, analysis: 'Kata ancaman dipakai sebagai pembingkaian, bukan fakta.', narrative: 'Narasi akhir: ancaman.' }
  ],
  rakyat: [
    { id: 'NA-RAK-501', time: '10:04:11', node: 'ARS-1', device: 'fiktif-arsip-01', signal: 'klarifikasi', confidence: '0.82', record: { source: 'arsip publik fiktif' }, analysis: 'Klarifikasi memberi konteks yang hilang.', narrative: 'Catatan publik menyimpan versi lengkap.' },
    { id: 'NA-RAK-502', time: '10:18:36', node: 'ARS-2', device: 'fiktif-arsip-02', signal: 'sumber alternatif', confidence: '0.77', record: { source: 'arsip publik fiktif' }, analysis: 'Sumber alternatif mengurangi efek pengulangan.', narrative: 'Publik punya ruang untuk membandingkan.' },
    { id: 'NA-RAK-503', time: '10:41:58', node: 'ARS-3', device: 'fiktif-arsip-03', signal: 'solidaritas', confidence: '0.89', record: { source: 'arsip publik fiktif' }, analysis: 'Solidaritas menjaga suara tetap terdengar.', narrative: 'Tiga jari menjadi motif pengingat.' }
  ],
  arsip: [
    { id: 'NA-ARS-601', time: '11:02:13', node: 'ARSIP', device: 'fiktif-berkas-01', signal: 'index', confidence: '0.95', record: { source: 'arsip simulasi' }, analysis: 'Seluruh entri adalah bagian dari dataset fiktif.', narrative: 'Berkas dibuka sebagai contoh, bukan bukti.' },
    { id: 'NA-ARS-602', time: '11:09:40', node: 'ARSIP', device: 'fiktif-berkas-02', signal: 'crosscheck', confidence: '0.88', record: { source: 'arsip simulasi' }, analysis: 'Penampilan rapi tidak mengubah status fiktif.', narrative: 'Pemeriksaan sumber tetap diperlukan.' },
    { id: 'NA-ARS-603', time: '11:21:07', node: 'ARSIP', device: 'fiktif-berkas-03', signal: 'close', confidence: '0.91', record: { source: 'arsip simulasi' }, analysis: 'Arsip ditutup tanpa data pribadi nyata.', narrative: 'Simulasi selesai. Kembali ke awal.' }
  ]
};

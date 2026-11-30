export const steps = {
  peta: {
    key: 'peta',
    num: '01', slug: '/', sceneMode: 'peta',
    title: { id: 'Negara Api', en: 'Ember State' },
    subtitle: { id: 'Peta fiktif pengawasan dan narasi', en: 'A fictional map of surveillance and narrative' },
    narrative: {
      id: 'Negara Api adalah alegori. Di peta ini, menara mengumpulkan jejak dari perangkat rakyat, lalu mengubahnya menjadi pola. Tidak ada data nyata di sini. Setiap titik, garis, dan angka adalah rekaan untuk membantu kita memahami risiko.',
      en: 'Ember State is an allegory. On this map, towers collect traces from people’s devices and turn them into patterns. No real data exists here. Every point, line, and number is invented to help us understand the risk.'
    },
    points: [
      { id: 'Menara bukan orang. Ia mewakili sistem.', en: 'A tower is not a person. It represents a system.' },
      { id: 'Garis adalah alur data, bukan bukti.', en: 'Lines are data flows, not evidence.' },
      { id: 'Semua peristiwa bersifat fiktif.', en: 'All events are fictional.' }
    ],
    tiles: [
      { k: { id: 'Menara', en: 'Towers' }, v: '05' },
      { k: { id: 'Simpul', en: 'Nodes' }, v: '18' },
      { k: { id: 'Data', en: 'Data' }, v: 'SINTETIS' }
    ],
    next: '/perangkat/'
  },
  perangkat: {
    key: 'perangkat',
    num: '02', slug: '/perangkat/', sceneMode: 'perangkat',
    title: { id: 'Perangkat', en: 'Devices' },
    subtitle: { id: 'Apa yang bisa terekspos', en: 'What could be exposed' },
    narrative: {
      id: 'Setiap perangkat meninggalkan jejak berbeda. Ponsel menyimpan lokasi dan pola komunikasi. Televisi menyimpan riwayat tontonan. Router menyimpan perangkat yang terhubung. Dalam simulasi ini, kita melihat kategori datanya, bukan cara mengambilnya.',
      en: 'Every device leaves a different trace. A phone holds location and communication patterns. A television holds viewing history. A router holds connected devices. This simulation shows categories of data, not methods of taking them.'
    },
    points: [
      { id: 'Ponsel: lokasi, aplikasi, kontak', en: 'Phone: location, apps, contacts' },
      { id: 'Laptop: browser, file, akun', en: 'Laptop: browser, files, accounts' },
      { id: 'TV dan router: pola rumah tangga', en: 'TV and router: household patterns' },
      { id: 'Mobil dan jam: pergerakan harian', en: 'Car and watch: daily movement' }
    ],
    tiles: [
      { k: { id: 'Jenis perangkat', en: 'Device types' }, v: '07' },
      { k: { id: 'Data asli', en: 'Real data' }, v: '0' }
    ],
    next: '/jejak/'
  },
  jejak: {
    key: 'jejak',
    num: '03', slug: '/jejak/', sceneMode: 'jejak',
    title: { id: 'Jejak Data', en: 'Data Trails' },
    subtitle: { id: 'Dari sinyal menjadi keputusan', en: 'From signal to decision' },
    narrative: {
      id: 'Satu sinyal tidak berarti apa-apa. Ratusan sinyal yang digabungkan bisa membentuk pola. Simulasi ini menunjukkan alur fiktif dari perangkat ke jaringan, ke menara, ke analisis, lalu ke keputusan. Di dunia nyata, pola bisa salah dan konteks penting.',
      en: 'One signal means little. Hundreds combined can form a pattern. This simulation shows a fictional flow from device to network, tower, analysis, and decision. In the real world, patterns can be wrong and context matters.'
    },
    points: [
      { id: 'Metadata lebih mudah dikumpulkan daripada isi pesan.', en: 'Metadata is easier to collect than message content.' },
      { id: 'Korelasi bukan pembuktian.', en: 'Correlation is not proof.' },
      { id: 'Kesalahan lokasi bisa terjadi, terutama dengan VPN.', en: 'Location errors happen, especially with VPNs.' }
    ],
    tiles: [
      { k: { id: 'Tahapan', en: 'Stages' }, v: '05' },
      { k: { id: 'Kepastian', en: 'Certainty' }, v: 'RENDAH' }
    ],
    next: '/pengalihan/'
  },
  pengalihan: {
    key: 'pengalihan',
    num: '04', slug: '/pengalihan/', sceneMode: 'pengalihan',
    title: { id: 'Pengalihan Isu', en: 'Issue Diversion' },
    subtitle: { id: 'Bagaimana topik berubah', en: 'How a topic changes' },
    narrative: {
      id: 'Sebuah isu publik bisa dialihkan dengan mengganti kata kunci, mengubah fokus, dan mengulang versi yang lebih aman bagi penguasa narasi. Simulasi ini menampilkan isu fiktif: banjir di Negara Api berubah成为 gazebo, lalu menjadi perdebatan kecil.',
      en: 'A public issue can be diverted by changing keywords, shifting focus, and repeating a safer version. This simulation shows a fictional issue: flooding in Ember State becomes a gazebo story, then a small argument.'
    },
    points: [
      { id: 'Fakta: hujan dan banjir.', en: 'Fact: rain and flooding.' },
      { id: 'Framing: gazebo, bukan drainase.', en: 'Framing: gazebo, not drainage.' },
      { id: 'Pengulangan membuat isu terasa kecil.', en: 'Repetition makes the issue feel small.' }
    ],
    tiles: [
      { k: { id: 'Isu asli', en: 'Original issue' }, v: 'BANJIR' },
      { k: { id: 'Framing', en: 'Framing' }, v: 'GAZEBO' }
    ],
    next: '/opini/'
  },
  opini: {
    key: 'opini',
    num: '05', slug: '/opini/', sceneMode: 'opini',
    title: { id: 'Penggiringan Opini', en: 'Opinion Steering' },
    subtitle: { id: 'Gelombang yang dibuat, bukan suara yang jujur', en: 'A manufactured wave, not an honest voice' },
    narrative: {
      id: 'Opini publik bisa digiring lewat repetisi, akun palsu, dan narasi yang terus berubah. Dalam simulasi ini, gelombang merah naik saat kata "ancaman" diulang. Angkanya sepenuhnya rekaan dan tidak merujuk pada survei nyata.',
      en: 'Public opinion can be steered through repetition, fake accounts, and shifting narratives. In this simulation, the red wave rises when the word “threat” is repeated. The numbers are invented and refer to no real survey.'
    },
    points: [
      { id: 'Jam 0: perhatian publik.', en: 'Hour 0: public attention.' },
      { id: 'Jam 12: narasi gangguan.', en: 'Hour 12: disruption narrative.' },
      { id: 'Jam 24: narasi ancaman.', en: 'Hour 24: threat narrative.' }
    ],
    tiles: [
      { k: { id: 'Gelombang', en: 'Wave' }, v: '03' },
      { k: { id: 'Sumber asli', en: 'Real source' }, v: '0' }
    ],
    next: '/rakyat/'
  },
  rakyat: {
    key: 'rakyat',
    num: '06', slug: '/rakyat/', sceneMode: 'rakyat',
    title: { id: 'Suara Rakyat', en: 'People’s Voice' },
    subtitle: { id: 'Literasi sebagai perlindungan', en: 'Literacy as protection' },
    narrative: {
      id: 'Simulasi ini berakhir di rakyat, bukan di menara. Klarifikasi, arsip, sumber alternatif, dan solidaritas adalah cara publik menjaga ruangnya. Tiga jari menjadi motif: bukan seragam, melainkan pengingat bahwa suara rakyat tidak boleh hilang.',
      en: 'This simulation ends with the people, not the tower. Clarification, archives, alternative sources, and solidarity are how the public protects its space. Three fingers are a motif: not a uniform, but a reminder that the people’s voice must not disappear.'
    },
    points: [
      { id: 'Periksa sumber sebelum membagikan.', en: 'Check the source before sharing.' },
      { id: 'Simpan arsip publik.', en: 'Keep public archives.' },
      { id: 'Lindungi perangkat dengan 2FA.', en: 'Protect devices with 2FA.' },
      { id: 'Bicarakan ketidakadilan dengan cara yang aman.', en: 'Speak about injustice in safer ways.' }
    ],
    tiles: [
      { k: { id: 'Motif', en: 'Motif' }, v: '3 JARI' },
      { k: { id: 'Data pribadi', en: 'Personal data' }, v: '0' }
    ],
    next: '/arsip/'
  },
  arsip: {
    key: 'arsip', num: '07', slug: '/arsip/', sceneMode: 'arsip',
    title: { id: 'Arsip Berkas', en: 'Case Archive' },
    subtitle: { id: 'Dokumen fiktif yang tampak seperti berkas nyata', en: 'Fictional documents that look like real case files' },
    narrative: {
      id: 'Arsip ini merangkum seluruh simulasi dalam bentuk berkas. Nomor berkas, waktu, dan perangkat semuanya rekaan. Formatnya sengaja dibuat menyerupai sistem administrasi agar kita melihat bagaimana data bisa terasa meyakinkan meski tidak benar. Ini pelajaran penting: penampilan rapi bukan bukti kebenaran.',
      en: 'This archive summarizes the whole simulation as case files. File numbers, times, and devices are invented. The format deliberately resembles an administrative system so we can see how data can feel convincing even when it is not true. That is the lesson: a tidy appearance is not proof.'
    },
    points: [
      { id: 'Nomor berkas tidak membuktikan keaslian.', en: 'A file number does not prove authenticity.' },
      { id: 'Confidence rendah tetap bisa tampil meyakinkan.', en: 'Low confidence can still look convincing.' },
      { id: 'Selalu cek sumber dan konteks.', en: 'Always check source and context.' }
    ],
    tiles: [
      { k: { id: 'Berkas', en: 'Files' }, v: '18' },
      { k: { id: 'Data asli', en: 'Real data' }, v: '0' }
    ],
    next: '/'
  }
};

export const order = ['peta', 'perangkat', 'jejak', 'pengalihan', 'opini', 'rakyat', 'arsip'];

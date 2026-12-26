/* =====================================================================
 * bank-soal.js — Paket Tunggal Bank Soal + Generator TIU Numerik
 * Versi : 2026.12.1
 * Aman offline & WebView APK (tanpa fetch/CORS, tanpa import/export)
 * ===================================================================== */

window.BANK_SOAL_META = {
  version: "2026.12.1",
  updatedAt: "2026-12-26",
  catatan: "Selaras KepmenPANRB 674/2026 (CPNS 2026), Permendiktisaintek 3/2026 (UTBK-SNBT 2027), dan pola seleksi Sekolah Unggulan.",
  updateUrl: "", // Isi URL GitHub/raw nanti saat fitur OTA update diaktifkan
  passingGrade: {
    cpns: {
      durasiMenit: 100,
      subtes: {
        TWK: { jumlahAsli: 30, maxAsli: 150, pgAsli: 65 },
        TIU: { jumlahAsli: 35, maxAsli: 175, pgAsli: 80 },
        TKP: { jumlahAsli: 45, maxAsli: 225, pgAsli: 166 }
      }
    },
    utbk: { durasiMenit: 195, totalSoalAsli: 160 },
    sekolah: { durasiMenit: 60 }
  }
};

window.BANK_SOAL = {
  /* ---------------- SKD CPNS 2026 ---------------- */
  cpns: [
    {
      id: "cpns-twk-001",
      subtes: "TWK",
      mode: "single",
      pertanyaan: "Di sebuah daerah perbatasan, arus informasi digital lintas negara membuat generasi muda lokal mulai jarang menggunakan Bahasa Indonesia baku dan menganggap adat lokal ketinggalan zaman, bahkan sebagian mudah terprovokasi isu perpecahan. Sebagai ASN muda di dinas setempat, tindakan yang paling mencerminkan aktualisasi Bela Negara sekaligus Empat Konsensus Kebangsaan adalah...",
      opsi: [
        { teks: "Meminta pemerintah daerah memblokir seluruh akses media sosial asing di wilayah perbatasan agar budaya luar tidak masuk.", score: 0 },
        { teks: "Mewajibkan seluruh warga mengenakan pakaian adat setiap hari kerja serta menjatuhkan sanksi administratif bagi pelanggar.", score: 0 },
        { teks: "Merancang program literasi digital berbasis konten kreatif lokal berbahasa Indonesia yang memperkuat wawasan kebangsaan sekaligus menumbuhkan kebanggaan budaya daerah.", score: 5 },
        { teks: "Fokus menyelesaikan tugas administratif kantor dan menyerahkan sepenuhnya urusan ketahanan budaya kepada aparat keamanan perbatasan.", score: 0 },
        { teks: "Mengganti seluruh istilah teknis pelayanan publik dengan bahasa daerah agar warga merasa lebih dekat dengan pemerintah.", score: 0 }
      ],
      pembahasan: "Menggabungkan ketahanan digital, penggunaan Bahasa Indonesia sebagai bahasa persatuan, dan pelestarian identitas lokal secara konstruktif serta inklusif sesuai nilai Bela Negara dan Bhinneka Tunggal Ika.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-twk-002",
      subtes: "TWK",
      mode: "single",
      pertanyaan: "Panitia pengadaan barang di sebuah instansi menemukan satu vendor memiliki penawaran termurah dengan spesifikasi sesuai syarat, tetapi direkturnya adalah teman kuliah ketua panitia sejak 10 tahun lalu. Sementara itu, vendor kedua tidak memiliki hubungan pribadi, tetapi harganya 18% lebih mahal. Tindakan paling berintegritas yang harus dilakukan ketua panitia adalah...",
      opsi: [
        { teks: "Tetap memilih vendor kedua agar terhindar dari gosip konflik kepentingan meskipun anggaran membengkak.", score: 0 },
        { teks: "Memenangkan vendor pertama secara diam-diam karena secara teknis penawarannya memang paling hemat.", score: 0 },
        { teks: "Mengungkapkan secara tertulis potensi konflik kepentingan kepada atasan/tim, mengundurkan diri dari proses evaluasi teknis vendor tersebut, dan meminta verifikasi objektif tim independen.", score: 5 },
        { teks: "Meminta vendor pertama menaikkan harga sedikit agar terlihat wajar di mata auditor.", score: 0 },
        { teks: "Membatalkan seluruh proses tender tanpa alasan tertulis untuk menghindari risiko hukum.", score: 0 }
      ],
      pembahasan: "Transparansi potensi konflik kepentingan, menarik diri dari evaluasi, dan menyerahkan penilaian ke tim independen menjaga integritas sekaligus efisiensi anggaran.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-twk-003",
      subtes: "TWK",
      mode: "single",
      pertanyaan: "Perhatikan kalimat berikut:\n\"Untuk meningkatkan efisiensi daripada pelayanan publik, maka seluruh berkas-berkas pemohon yang telah memenuhi syarat harus segera diproses oleh petugas.\"\n\nPerbaikan kalimat yang paling tepat dan efektif menurut kaidah Bahasa Indonesia baku adalah...",
      opsi: [
        { teks: "Untuk meningkatkan efisiensi dari pelayanan publik, seluruh berkas pemohon yang memenuhi syarat harus segera diproses petugas.", score: 0 },
        { teks: "Demi untuk meningkatkan efisiensi pelayanan publik, seluruh berkas pemohon harus segera diproses.", score: 0 },
        { teks: "Untuk meningkatkan efisiensi pelayanan publik, seluruh berkas pemohon yang memenuhi syarat harus segera diproses oleh petugas.", score: 5 },
        { teks: "Agar supaya meningkatkan efisiensi pelayanan publik, maka berkas-berkas pemohon wajib segera diproses.", score: 0 },
        { teks: "Guna efisiensi daripada pelayanan publik, semua berkas-berkas pemohon segera diproses petugas.", score: 0 }
      ],
      pembahasan: "Menghilangkan kata mubazir (daripada, maka) dan bentuk jamak ganda (seluruh berkas-berkas → seluruh berkas) tanpa menghilangkan unsur makna penting.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tiu-001",
      subtes: "TIU",
      mode: "single",
      pertanyaan: "Selama tiga tahun berturut-turut, tiga kabupaten pesisir yang menanam kembali hutan mangrove melaporkan penurunan laju abrasi rata-rata 40%, peningkatan hasil tangkapan kepiting bakau, dan kenaikan pendapatan nelayan tradisional. Sebaliknya, satu kabupaten pesisir tetangga yang belum menjalankan rehabilitasi mangrove mengalami peningkatan abrasi sekitar 5% per tahun. Generalisasi induktif yang paling kuat dan berpeluang benar adalah...",
      opsi: [
        { teks: "Penanaman mangrove menjamin seluruh wilayah pesisir di Indonesia bebas sepenuhnya dari banjir rob.", score: 0 },
        { teks: "Satu-satunya penyebab kemiskinan nelayan pesisir adalah hilangnya tanaman kepiting bakau.", score: 0 },
        { teks: "Rehabilitasi mangrove cenderung berkorelasi positif dengan berkurangnya abrasi dan membaiknya kondisi ekonomi pesisir.", score: 5 },
        { teks: "Kabupaten tanpa mangrove pasti akan kehilangan seluruh garis pantainya dalam waktu lima tahun.", score: 0 },
        { teks: "Semua jenis pohon pantai menghasilkan dampak ekonomi yang sama persis dengan mangrove.", score: 0 }
      ],
      pembahasan: "Penalaran induktif yang kuat menggunakan kesimpulan terukur ('cenderung berkorelasi positif'), bukan klaim absolut ('menjamin seluruh', 'satu-satunya', 'pasti').",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tiu-002",
      subtes: "TIU",
      mode: "single",
      pertanyaan: "Premis 1: Semua peserta yang lolos tahap administrasi berhak mengunduh kartu ujian SKD.\nPremis 2: Sebagian pendaftar formasi analis kebijakan tidak berhak mengunduh kartu ujian SKD.\n\nKesimpulan yang paling tepat adalah...",
      opsi: [
        { teks: "Semua pendaftar formasi analis kebijakan tidak lolos tahap administrasi.", score: 0 },
        { teks: "Sebagian peserta yang lolos tahap administrasi adalah analis kebijakan.", score: 0 },
        { teks: "Sebagian pendaftar formasi analis kebijakan tidak lolos tahap administrasi.", score: 5 },
        { teks: "Tidak ada pendaftar formasi analis kebijakan yang berhak mengikuti SKD.", score: 0 },
        { teks: "Semua yang mengunduh kartu ujian SKD berasal dari formasi analis kebijakan.", score: 0 }
      ],
      pembahasan: "Jika seluruh yang lolos administrasi berhak mengunduh kartu, maka kontraposisinya: siapa pun yang tidak berhak mengunduh kartu pasti tidak lolos administrasi. Karena berlaku pada sebagian analis kebijakan, maka sebagian tersebut tidak lolos administrasi.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tiu-003",
      subtes: "TIU",
      mode: "single",
      pertanyaan: "Diketahui tiga aktivitas kerja dengan durasi dalam satuan jam:\n• P = waktu mengetik 1.200 kata dengan kecepatan 40 kata/menit\n• Q = waktu memindai 120 lembar dokumen dengan kecepatan 4 lembar/menit\n• R = waktu perjalanan sejauh 18 km dengan kecepatan rata-rata 45 km/jam\n\nHubungan antara P, Q, dan R yang tepat adalah...",
      opsi: [
        { teks: "P < Q < R", score: 0 },
        { teks: "R < P = Q", score: 5 },
        { teks: "Q < R < P", score: 0 },
        { teks: "P = R < Q", score: 0 },
        { teks: "P = Q = R", score: 0 }
      ],
      pembahasan: "P = 1.200 / 40 = 30 menit (0,5 jam); Q = 120 / 4 = 30 menit (0,5 jam); R = 18 / 45 = 0,4 jam (24 menit). Jadi R < P = Q.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tiu-004",
      subtes: "TIU",
      mode: "single",
      pertanyaan: "Amati pola operasi antarangka pada setiap baris matriks 3×3 berikut untuk menentukan nilai '?':",
      tabel: {
        headers: ["Kolom 1", "Kolom 2", "Kolom 3"],
        rows: [
          ["2", "5", "9"],
          ["3", "4", "13"],
          ["5", "2", "?"]
        ]
      },
      opsi: [
        { teks: "14", score: 0 },
        { teks: "17", score: 0 },
        { teks: "25", score: 0 },
        { teks: "27", score: 5 },
        { teks: "29", score: 0 }
      ],
      pembahasan: "Pola baris: (Kolom 1)² + Kolom 2 = Kolom 3. Cek baris 1: 2² + 5 = 9; baris 2: 3² + 4 = 13; maka baris 3: 5² + 2 = 27.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tkp-001",
      subtes: "TKP",
      mode: "scale",
      pertanyaan: "Instansi Anda baru meluncurkan sistem persuratan berbasis cloud dan tanda tangan elektronik untuk menggantikan map fisik. Sebagian pegawai senior mengeluh bingung, takut salah klik, dan diam-diam kembali mencetak surat manual sehingga pekerjaan menjadi ganda. Sikap Anda adalah...",
      opsi: [
        { teks: "Melaporkan mereka kepada pimpinan karena dianggap menghambat transformasi digital instansi.", score: 1 },
        { teks: "Membiarkan mereka memakai cara manual sementara Anda sendiri menggunakan sistem baru agar target pribadi tetap aman.", score: 4 },
        { teks: "Membantu mengetikkan seluruh surat rekan senior tersebut setiap hari tanpa mengajarkan cara pakainya.", score: 3 },
        { teks: "Berinisiatif membuat panduan ringkas bergambar 1 halaman serta mengadakan sesi pendampingan santai 15 menit saat jam luang agar mereka terbiasa.", score: 5 },
        { teks: "Menunggu vendor aplikasi datang kembali memberikan pelatihan ulang tahun depan.", score: 2 }
      ],
      pembahasan: "Skor tertinggi (5) diberikan pada tindakan kolaboratif, solutif, dan mendorong adaptasi teknologi di tim tanpa memicu konflik. Mengambil alih pekerjaan tanpa mengajar (3) tidak menyelesaikan akar masalah.",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tkp-002",
      subtes: "TKP",
      mode: "scale",
      pertanyaan: "Saat loket pelayanan hampir tutup dalam 10 menit, datang seorang lansia dari desa terpencil membawa berkas yang ternyata kurang satu lembar fotokopi KTP. Beliau terlihat lelah dan mengaku kehabisan ongkos jika harus kembali besok. Sikap Anda adalah...",
      opsi: [
        { teks: "Menolak secara tegas karena sesuai jam kerja loket akan segera ditutup dan berkas tidak lengkap.", score: 2 },
        { teks: "Meminta beliau datang kembali besok pagi sambil membawa persyaratan lengkap.", score: 3 },
        { teks: "Menyuruhnya mencari tempat fotokopi di luar dan jika kembali sudah lewat jam tutup maka tidak dilayani.", score: 4 },
        { teks: "Melayani verifikasi awal hari ini, membantu memfotokopikan KTP di fasilitas kantor sesuai prosedur/izin atasan, dan menuntaskan permohonannya agar beliau tidak perlu pulang-balik.", score: 5 },
        { teks: "Menerima berkas tidak lengkap tanpa fotokopi KTP lalu meloloskannya begitu saja tanpa verifikasi identitas.", score: 1 }
      ],
      pembahasan: "Pelayanan publik prima (5) menyeimbangkan empati dengan kepatuhan prosedur. Meloloskan berkas tanpa verifikasi identitas melanggar SOP sehingga mendapat skor terendah (1).",
      regulasi: "KepmenPANRB-674-2026"
    },
    {
      id: "cpns-tkp-003",
      subtes: "TKP",
      mode: "scale",
      pertanyaan: "Dalam grup percakapan kerja tidak resmi, seorang rekan membagikan artikel bernada provokatif yang menyudutkan kelompok masyarakat tertentu serta mengajak anggota grup menolak kebijakan pemerintah daerah yang sudah sah. Tindakan paling tepat adalah...",
      opsi: [
        { teks: "Langsung membagikan balasan bernada emosional di grup agar rekan tersebut sadar.", score: 3 },
        { teks: "Diam saja dan keluar dari grup agar tidak ikut terseret masalah.", score: 4 },
        { teks: "Memberikan komentar singkat yang menenangkan, meluruskan fakta secara objektif tanpa menghakimi, serta mengingatkan agar ruang kerja bebas dari ujaran kebencian; bila berlanjut, melaporkan secara profesional kepada atasan/pengelola etika.", score: 5 },
        { teks: "Mengikuti ajakan rekan tersebut karena menilai hal itu bagian dari kebebasan berekspresi.", score: 1 },
        { teks: "Menyebarkan tangkapan layar chat tersebut ke media sosial publik supaya viral dan mendapat perhatian.", score: 2 }
      ],
      pembahasan: "Skor 5 mencerminkan ketegasan elegan terhadap konten provokatif tanpa memperkeruh suasana. Ikut ajakan menolak kebijakan sah (1) bertentangan dengan nilai anti-radikalisme ASN; memviralkan chat internal ke publik (2) melanggar etika komunikasi.",
      regulasi: "KepmenPANRB-674-2026"
    }
  ],

  /* ---------------- UTBK-SNBT 2027 ---------------- */
  utbk: [
    {
      id: "utbk-lip-001",
      subtes: "Literasi Ilmu Pengetahuan",
      mode: "single",
      pertanyaan: "Perhatikan hasil uji coba pertumbuhan jagung (tinggi rata-rata setelah 4 minggu) pada 4 plot tanah dengan kadar air dan penyinaran sama:",
      tabel: {
        headers: ["Plot", "Dosis Kompos (kg/plot)", "Tinggi Rata-rata (cm)"],
        rows: [
          ["1", "0", "42"],
          ["2", "2", "58"],
          ["3", "4", "69"],
          ["4", "6", "68"]
        ]
      },
      opsi: [
        { teks: "Pemberian kompos 6 kg/plot bersifat racun dan mematikan seluruh tanaman jagung.", score: 0 },
        { teks: "Semakin tinggi dosis kompos yang ditambahkan, tinggi tanaman jagung akan selalu meningkat tanpa batas.", score: 0 },
        { teks: "Penambahan kompos meningkatkan tinggi rata-rata tanaman hingga dosis 4 kg/plot, tetapi tidak menunjukkan peningkatan lagi pada dosis 6 kg/plot.", score: 5 },
        { teks: "Kelembapan tanah merupakan faktor yang lebih dominan dibanding kompos dalam percobaan ini.", score: 0 },
        { teks: "Tanpa kompos sama sekali, tanaman jagung tidak mampu tumbuh melebihi 40 cm.", score: 0 }
      ],
      pembahasan: "Dari dosis 0→2→4 kg tinggi naik (42→58→69 cm), lalu pada dosis 6 kg stagnan/sedikit turun ke 68 cm. Opsi lain membuat klaim di luar bukti tabel.",
      regulasi: "Permendiktisaintek-3-2026"
    },
    {
      id: "utbk-pm-001",
      subtes: "Penalaran Matematika",
      mode: "single",
      pertanyaan: "Sebuah usaha camilan menjual produknya seharga Rp15.000 per bungkus dengan biaya variabel (bahan & kemasan) Rp9.000 per bungkus. Biaya tetap sewa tempat dan listrik adalah Rp1.200.000 per bulan. Agar memperoleh laba bersih minimal Rp1.800.000 dalam sebulan, berapa jumlah minimal bungkus yang harus terjual?",
      opsi: [
        { teks: "300 bungkus", score: 0 },
        { teks: "400 bungkus", score: 0 },
        { teks: "450 bungkus", score: 0 },
        { teks: "500 bungkus", score: 5 },
        { teks: "600 bungkus", score: 0 }
      ],
      pembahasan: "Margin per bungkus = Rp15.000 - Rp9.000 = Rp6.000. Total target = biaya tetap + laba = Rp1.200.000 + Rp1.800.000 = Rp3.000.000. Jumlah minimal = Rp3.000.000 / Rp6.000 = 500 bungkus.",
      regulasi: "Permendiktisaintek-3-2026"
    },
    {
      id: "utbk-lbe-001",
      subtes: "Literasi Bahasa Inggris",
      mode: "single",
      pertanyaan: "Read the excerpt:\n\"Over the past five years, community-run micro-hydro plants have enabled dozens of remote villages in Indonesia to extend evening study hours and operate small refrigeration units. Yet, independent audits reveal that nearly a third of these installations face recurring downtime due to sparse spare-part supply chains and limited local technician training. Scaling the program will therefore depend less on building new turbines than on funding predictable maintenance ecosystems.\"\n\nThe author's primary point in the passage is that...",
      opsi: [
        { teks: "Micro-hydro energy has largely failed to benefit rural communities and should be replaced immediately.", score: 0 },
        { teks: "The long-term success of rural micro-hydro projects hinges more on reliable maintenance support than on constructing additional units.", score: 5 },
        { teks: "Villagers prefer gasoline generators because micro-hydro turbines cannot run refrigeration units.", score: 0 },
        { teks: "Government audits show that spare-part supply chains in Indonesia are already fully sustainable.", score: 0 },
        { teks: "Evening study hours declined after micro-hydro plants were introduced.", score: 0 }
      ],
      pembahasan: "Kalimat terakhir menegaskan bahwa perluasan program lebih bergantung pada pendanaan ekosistem perawatan ('predictable maintenance ecosystems') daripada sekadar membangun turbin baru.",
      regulasi: "Permendiktisaintek-3-2026"
    },
    {
      id: "utbk-pk-001",
      subtes: "Pengetahuan Kuantitatif",
      mode: "single",
      pertanyaan: "Jika 2x - 3y = 7 dan x + y = 6, maka nilai x - y adalah...",
      opsi: [
        { teks: "2", score: 0 },
        { teks: "3", score: 0 },
        { teks: "4", score: 5 },
        { teks: "5", score: 0 },
        { teks: "6", score: 0 }
      ],
      pembahasan: "Dari x + y = 6 diperoleh x = 6 - y. Substitusi ke 2(6 - y) - 3y = 7 → 12 - 5y = 7 → 5y = 5 → y = 1. Maka x = 6 - 1 = 5, sehingga x - y = 5 - 1 = 4.",
      regulasi: "Permendiktisaintek-3-2026"
    }
  ],

  /* ---------------- SEKOLAH UNGGULAN ---------------- */
  sekolah: [
    {
      id: "skh-mat-001",
      subtes: "Matematika",
      mode: "single",
      pertanyaan: "Di sebuah kelas berjumlah 36 siswa, tercatat 21 siswa menyukai Matematika, 18 siswa menyukai IPA, dan 5 siswa tidak menyukai keduanya. Jika satu siswa dipilih secara acak, berapakah peluang terpilihnya siswa yang menyukai tepat satu mata pelajaran (Matematika saja atau IPA saja)?",
      opsi: [
        { teks: "10/36", score: 0 },
        { teks: "13/36", score: 0 },
        { teks: "23/36", score: 5 },
        { teks: "28/36", score: 0 },
        { teks: "31/36", score: 0 }
      ],
      pembahasan: "Menyukai minimal satu = 36 - 5 = 31. Menyukai keduanya = (21 + 18) - 31 = 8. Matematika saja = 21 - 8 = 13; IPA saja = 18 - 8 = 10. Tepat satu = 13 + 10 = 23 → peluang 23/36.",
      regulasi: "HOTS-SMP-2026"
    },
    {
      id: "skh-ipa-001",
      subtes: "IPA Fisika",
      mode: "single",
      pertanyaan: "Sebuah kotak bermassa 2 kg mula-mula diam di atas permukaan lantai licin sempurna, lalu didorong dengan gaya mendatar konstan sebesar 10 N selama 4 detik. Berapakah energi kinetik kotak tepat pada akhir detik ke-4?",
      opsi: [
        { teks: "80 J", score: 0 },
        { teks: "160 J", score: 0 },
        { teks: "200 J", score: 0 },
        { teks: "400 J", score: 5 },
        { teks: "800 J", score: 0 }
      ],
      pembahasan: "Percepatan a = F / m = 10 / 2 = 5 m/s². Kecepatan akhir v = 0 + 5 × 4 = 20 m/s. Energi kinetik Ek = ½ × m × v² = ½ × 2 × 20² = 400 J.",
      regulasi: "HOTS-SMP-2026"
    },
    {
      id: "skh-bin-001",
      subtes: "Bahasa Indonesia",
      mode: "single",
      pertanyaan: "Bacalah paragraf berikut:\n\"Penggunaan kantong belanja guna ulang di pasar tradisional mulai meningkat sejak beberapa pedagang memberikan potongan harga kecil bagi pembeli yang membawa tas sendiri. Meski nominalnya sederhana, insentif ini efektif membentuk kebiasaan ramah lingkungan tanpa menunggu larangan tegas dari pemerintah.\"\n\nGagasan utama paragraf tersebut adalah...",
      opsi: [
        { teks: "Larangan pemerintah menjadi satu-satunya cara mengurangi sampah plastik.", score: 0 },
        { teks: "Insentif sederhana dari pedagang mendorong kebiasaan membawa tas belanja sendiri.", score: 5 },
        { teks: "Harga barang di pasar tradisional turun drastis setiap akhir pekan.", score: 0 },
        { teks: "Pembeli pasar tradisional menolak seluruh jenis kantong plastik sekali pakai.", score: 0 },
        { teks: "Pedagang pasar mengalami kerugian akibat pemberian potongan harga.", score: 0 }
      ],
      pembahasan: "Seluruh paragraf berpusat pada efektivitas potongan harga kecil (insentif sederhana) pedagang dalam membangun kebiasaan penggunaan tas belanja guna ulang.",
      regulasi: "HOTS-SMP-2026"
    },
    {
      id: "skh-bing-001",
      subtes: "Bahasa Inggris",
      mode: "single",
      pertanyaan: "Complete the sentence:\n\"By the time the school bell rang at 7:00 a.m., Rina ___ her laboratory report.\"",
      opsi: [
        { teks: "finishes", score: 0 },
        { teks: "is finishing", score: 0 },
        { teks: "had finished", score: 5 },
        { teks: "will finish", score: 0 },
        { teks: "has finishing", score: 0 }
      ],
      pembahasan: "Struktur 'By the time + past simple (rang)' menuntut past perfect (had + V3 → had finished) untuk menyatakan kejadian yang sudah selesai sebelum kejadian lampau lainnya.",
      regulasi: "HOTS-SMP-2026"
    }
  ]
};

/* =====================================================================
 * GENERATOR PARAMETRIK TIU NUMERIK & MATRIKS (RIBUAN VARIASI OTOMATIS)
 * ===================================================================== */
(function () {
  var seqCounter = 0;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function fmtRibuan(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function fmtWaktu(menit) {
    var jam = menit / 60;
    if (menit % 6 === 0 || menit % 15 === 0) {
      return menit + " menit (" + String(Number(jam.toFixed(2))).replace(".", ",") + " jam)";
    }
    return menit + " menit (≈ " + jam.toFixed(2).replace(".", ",") + " jam)";
  }

  function nextId(prefix) {
    seqCounter++;
    return "gen-" + prefix + "-" + Date.now().toString(36) + "-" + seqCounter;
  }

  function buildNumericOptions(correct, stepCandidates, suffix) {
    suffix = suffix || "";
    var label = function (v) { return fmtRibuan(v) + suffix; };
    var used = {};
    used[label(correct)] = true;
    var opts = [{ teks: label(correct), score: 5 }];

    var steps = shuffle(stepCandidates);
    for (var i = 0; i < steps.length && opts.length < 5; i++) {
      var cand = correct + steps[i];
      if (cand >= 0 && !used[label(cand)]) {
        used[label(cand)] = true;
        opts.push({ teks: label(cand), score: 0 });
      }
    }

    var fallback = 1;
    while (opts.length < 5) {
      var fc = correct + fallback;
      fallback++;
      if (!used[label(fc)]) {
        used[label(fc)] = true;
        opts.push({ teks: label(fc), score: 0 });
      }
    }

    return shuffle(opts);
  }

  /* Generator 1: Deret Angka (3 pola: bertingkat, dua larik, Fibonacci) */
  function genDeretAngka() {
    var tipe = randInt(0, 2);
    var seq = [];
    var ans = 0;
    var pembahasan = "";
    var tampil = "";

    if (tipe === 0) {
      var a0 = randInt(2, 16);
      var d0 = randInt(2, 6);
      var dd = randInt(1, 4);
      var diffs = [];
      seq.push(a0);
      for (var i = 0; i < 5; i++) {
        var d = d0 + i * dd;
        diffs.push(d);
        seq.push(seq[i] + d);
      }
      tampil = seq.slice(0, 5).join(", ") + ", ...";
      ans = seq[5];
      pembahasan = "Selisih antarsuku naik konstan +" + dd + " (" +
        diffs.slice(0, 4).map(function (v) { return "+" + v; }).join(", ") +
        "), sehingga selisih berikutnya +" + diffs[4] + ". Maka " +
        seq[4] + " + " + diffs[4] + " = " + ans + ".";
    } else if (tipe === 1) {
      var da = randInt(2, 8) * (Math.random() < 0.35 ? -1 : 1);
      var aStart = da < 0 ? randInt(Math.abs(da) * 4 + 4, Math.abs(da) * 4 + 18) : randInt(2, 20);
      var db = randInt(2, 8) * (Math.random() < 0.35 ? -1 : 1);
      var bStart = db < 0 ? randInt(Math.abs(db) * 3 + 4, Math.abs(db) * 3 + 18) : randInt(3, 25);
      seq = [aStart, bStart, aStart + da, bStart + db, aStart + 2 * da, bStart + 2 * db];
      tampil = seq.join(", ") + ", ...";
      ans = aStart + 3 * da;
      var sA = da >= 0 ? "+" + da : String(da);
      var sB = db >= 0 ? "+" + db : String(db);
      pembahasan = "Deret terbagi menjadi dua larik selang-seling. Posisi ganjil (" +
        aStart + ", " + (aStart + da) + ", " + (aStart + 2 * da) + ") berpola " + sA +
        "; posisi genap (" + bStart + ", " + (bStart + db) + ", " + (bStart + 2 * db) +
        ") berpola " + sB + ". Suku berikutnya berada pada posisi ganjil: " +
        (aStart + 2 * da) + " " + (da >= 0 ? "+ " + da : "- " + Math.abs(da)) + " = " + ans + ".";
    } else {
      var f0 = randInt(1, 6);
      var f1 = randInt(2, 8);
      seq = [f0, f1];
      for (var k = 2; k < 6; k++) {
        seq.push(seq[k - 1] + seq[k - 2]);
      }
      tampil = seq.slice(0, 5).join(", ") + ", ...";
      ans = seq[5];
      pembahasan = "Pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya): " +
        seq[0] + "+" + seq[1] + "=" + seq[2] + ", " +
        seq[1] + "+" + seq[2] + "=" + seq[3] + ", " +
        seq[2] + "+" + seq[3] + "=" + seq[4] + ". Suku berikutnya = " +
        seq[3] + " + " + seq[4] + " = " + ans + ".";
    }

    return {
      id: nextId("deret"),
      subtes: "TIU",
      mode: "single",
      isGenerated: true,
      pertanyaan: "Tentukan bilangan berikutnya pada deret angka berikut:\n" + tampil,
      opsi: buildNumericOptions(ans, [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6]),
      pembahasan: pembahasan,
      regulasi: "KepmenPANRB-674-2026"
    };
  }

  /* Generator 2: Perbandingan Kuantitatif 3 Data (P, Q, R) */
  function genPerbandinganKuantitatif() {
    var tP = pick([18, 20, 24, 30, 36, 40, 45]);
    var rateP = pick([30, 40, 50, 60]);
    var kataP = tP * rateP;

    var tQ = pick([18, 20, 24, 30, 36, 40, 45]);
    var rateQ = pick([3, 4, 5, 6]);
    var lembarQ = tQ * rateQ;

    var pairsR = [
      { s: 30, m: [20, 24, 30, 36, 40, 48] },
      { s: 40, m: [18, 24, 30, 36, 45] },
      { s: 45, m: [20, 24, 32, 36, 40, 48] },
      { s: 50, m: [18, 24, 30, 36, 42] },
      { s: 60, m: [15, 20, 24, 30, 36, 40, 45] }
    ];
    var pr = pick(pairsR);
    var tR = pick(pr.m);
    var speedR = pr.s;
    var jarakR = (speedR * tR) / 60;

    var kasus = [
      { teks: "P < Q < R", ok: tP < tQ && tQ < tR },
      { teks: "P < R < Q", ok: tP < tR && tR < tQ },
      { teks: "Q < P < R", ok: tQ < tP && tP < tR },
      { teks: "Q < R < P", ok: tQ < tR && tR < tP },
      { teks: "R < P < Q", ok: tR < tP && tP < tQ },
      { teks: "R < Q < P", ok: tR < tQ && tQ < tP },
      { teks: "R < P = Q", ok: tR < tP && tP === tQ },
      { teks: "P < Q = R", ok: tP < tQ && tQ === tR },
      { teks: "Q < P = R", ok: tQ < tP && tP === tR },
      { teks: "P = Q < R", ok: tP === tQ && tQ < tR },
      { teks: "P = R < Q", ok: tP === tR && tR < tQ },
      { teks: "Q = R < P", ok: tQ === tR && tR < tP },
      { teks: "P = Q = R", ok: tP === tQ && tQ === tR }
    ];

    var benar = null;
    var salah = [];
    for (var i = 0; i < kasus.length; i++) {
      if (kasus[i].ok) {
        benar = kasus[i];
      } else {
        salah.push(kasus[i]);
      }
    }

    var opsi = [{ teks: benar.teks, score: 5 }];
    var distractors = shuffle(salah).slice(0, 4);
    for (var j = 0; j < distractors.length; j++) {
      opsi.push({ teks: distractors[j].teks, score: 0 });
    }

    return {
      id: nextId("kuant"),
      subtes: "TIU",
      mode: "single",
      isGenerated: true,
      pertanyaan: "Diketahui tiga aktivitas dengan durasi dalam satuan jam:\n" +
        "• P = waktu mengetik " + fmtRibuan(kataP) + " kata dengan kecepatan " + rateP + " kata/menit\n" +
        "• Q = waktu memindai " + fmtRibuan(lembarQ) + " lembar dengan kecepatan " + rateQ + " lembar/menit\n" +
        "• R = waktu perjalanan sejauh " + jarakR + " km dengan kecepatan rata-rata " + speedR + " km/jam\n\n" +
        "Hubungan antara P, Q, dan R yang tepat adalah...",
      opsi: shuffle(opsi),
      pembahasan: "Konversi ke satuan sama:\n" +
        "• P = " + fmtRibuan(kataP) + " / " + rateP + " = " + fmtWaktu(tP) + "\n" +
        "• Q = " + fmtRibuan(lembarQ) + " / " + rateQ + " = " + fmtWaktu(tQ) + "\n" +
        "• R = (" + jarakR + " / " + speedR + ") × 60 = " + fmtWaktu(tR) + "\n" +
        "Maka hubungan yang tepat: " + benar.teks + ".",
      regulasi: "KepmenPANRB-674-2026"
    };
  }

  /* Generator 3: Penalaran Matriks 3x3 */
  function genMatriks3x3() {
    var polaIdx = randInt(0, 3);
    var poolA, bMin, bMax, k, m, calc, desc, nama;

    if (polaIdx === 0) {
      poolA = shuffle([2, 3, 4, 5, 6, 7]);
      bMin = 1; bMax = 9;
      calc = function (a, b) { return a * a + b; };
      desc = function (a, b, c) { return a + "² + " + b + " = " + c; };
      nama = "(Kolom 1)² + Kolom 2 = Kolom 3";
    } else if (polaIdx === 1) {
      k = randInt(1, 8);
      poolA = shuffle([3, 4, 5, 6, 7, 8]);
      bMin = 3; bMax = 7;
      calc = function (a, b) { return a * b - k; };
      desc = function (a, b, c) { return "(" + a + " × " + b + ") - " + k + " = " + c; };
      nama = "(Kolom 1 × Kolom 2) - " + k + " = Kolom 3";
    } else if (polaIdx === 2) {
      m = randInt(2, 5);
      poolA = shuffle([2, 3, 4, 5, 6, 7]);
      bMin = 1; bMax = 6;
      calc = function (a, b) { return (a + b) * m; };
      desc = function (a, b, c) { return "(" + a + " + " + b + ") × " + m + " = " + c; };
      nama = "(Kolom 1 + Kolom 2) × " + m + " = Kolom 3";
    } else {
      poolA = shuffle([4, 5, 6, 7, 8, 9]);
      bMin = 1; bMax = 12;
      calc = function (a, b) { return a * a - b; };
      desc = function (a, b, c) { return a + "² - " + b + " = " + c; };
      nama = "(Kolom 1)² - Kolom 2 = Kolom 3";
    }

    var rowsRaw = [];
    for (var i = 0; i < 3; i++) {
      var a = poolA[i];
      var b = randInt(bMin, bMax);
      rowsRaw.push([a, b, calc(a, b)]);
    }

    var ans = rowsRaw[2][2];
    return {
      id: nextId("matriks"),
      subtes: "TIU",
      mode: "single",
      isGenerated: true,
      pertanyaan: "Amati pola operasi antarangka pada setiap baris matriks 3×3 berikut untuk menentukan nilai '?':",
      tabel: {
        headers: ["Kolom 1", "Kolom 2", "Kolom 3"],
        rows: [
          [String(rowsRaw[0][0]), String(rowsRaw[0][1]), String(rowsRaw[0][2])],
          [String(rowsRaw[1][0]), String(rowsRaw[1][1]), String(rowsRaw[1][2])],
          [String(rowsRaw[2][0]), String(rowsRaw[2][1]), "?"]
        ]
      },
      opsi: buildNumericOptions(ans, [-8, -5, -4, -2, -1, 1, 2, 4, 5, 8]),
      pembahasan: "Pola baris: " + nama + ". Cek baris 1: " +
        desc(rowsRaw[0][0], rowsRaw[0][1], rowsRaw[0][2]) +
        "; baris 2: " + desc(rowsRaw[1][0], rowsRaw[1][1], rowsRaw[1][2]) +
        ". Maka baris 3: " + desc(rowsRaw[2][0], rowsRaw[2][1], ans) + ".",
      regulasi: "KepmenPANRB-674-2026"
    };
  }

  function generatePaket(jumlah, jenis) {
    jumlah = Math.max(1, Math.min(50, jumlah || 10));
    jenis = jenis || "all";
    var fns = {
      deret: genDeretAngka,
      kuantitatif: genPerbandinganKuantitatif,
      matriks: genMatriks3x3
    };
    var semua = [genDeretAngka, genPerbandinganKuantitatif, genMatriks3x3];
    var hasil = [];

    for (var i = 0; i < jumlah; i++) {
      if (jenis !== "all" && fns[jenis]) {
        hasil.push(fns[jenis]());
      } else {
        hasil.push(semua[i % semua.length]());
      }
    }
    return shuffle(hasil);
  }

  window.SOAL_GENERATOR = {
    deret: genDeretAngka,
    kuantitatif: genPerbandinganKuantitatif,
    matriks: genMatriks3x3,
    generatePaket: generatePaket
  };
})();
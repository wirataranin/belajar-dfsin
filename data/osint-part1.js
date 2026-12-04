window.OSINT_CURRICULUM_PART1 = [
  {
    day: 1,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "NATO OSINT Handbook & SANS SEC487 Day 1",
    title: "Apa Itu OSINT dan Bedanya dengan Pencarian Biasa?",
    estimatedMinutes: 30,
    summary: "Mengenal Open-Source Intelligence (OSINT) dari nol total, mengapa ia berbeda dari sekadar browsing atau stalking, serta 4 kategori sumber terbuka menurut doktrin resmi.",
    analogy: "Mencari sesuatu di Google secara acak itu seperti memotret barang di toko tanpa tujuan. OSINT itu seperti jurnalis investigasi atau analis intelijen: setiap informasi publik yang dikumpulkan punya pertanyaan jelas, dicatat sumber aslinya, diuji kebenarannya, lalu disusun menjadi kesimpulan yang bisa dipertanggungjawabkan.",
    sections: [
      {
        heading: "1. Definisi Resmi OSINT",
        paragraphs: [
          "Menurut NATO Open Source Intelligence Handbook dan doktrin U.S. Army ATP 2-22.9, OSINT adalah intelijen yang dihasilkan dari informasi yang tersedia untuk publik (Publicly Available Information / PAI), dikumpulkan, dievaluasi, dan dianalisis secara sistematis untuk menjawab kebutuhan informasi tertentu pada waktu yang tepat.",
          "Penting dipahami pemula: 'Open Source' di sini bukan berarti 'software gratis' (open-source software), melainkan 'sumber terbuka' yang dapat diakses secara sah tanpa membobol password, meretas server, atau menyadap komunikasi pribadi."
        ],
        bullets: [
          "Publicly Available Information (PAI): data mentah di internet, media massa, catatan resmi pemerintah, atau citra satelit komersial.",
          "OSINT: hasil pengolahan PAI tersebut setelah diverifikasi sumbernya, disaring dari hoaks, dan dihubungkan dengan pertanyaan investigasi.",
          "Jika kamu harus menebak password orang atau mengeksploitasi celah server untuk melihat datanya, itu BUKAN OSINT melainkan peretasan ilegal."
        ]
      },
      {
        heading: "2. Empat Kategori Sumber Terbuka (NATO OSINT Handbook)",
        bullets: [
          "Media tradisional & daring: surat kabar, radio, televisi, portal berita, dan jurnal daring.",
          "Internet & Grey Literature: situs web, media sosial, forum publik, makalah akademik, paten, serta dokumen teknis yang tidak dijual komersial.",
          "Sumber komersial & citra satelit: basis data perusahaan berlangganan dan citra satelit komersial.",
          "Pakar & observasi langsung: informasi dari konferensi publik, laporan pengamat lapangan, atau kesaksian terbuka."
        ]
      }
    ],
    glossary: [
      { term: "OSINT", def: "Open-Source Intelligence, kecerdasan/kesimpulan terolah yang berasal dari sumber informasi terbuka untuk publik." },
      { term: "PAI", def: "Publicly Available Information, bahan mentah yang tersedia secara sah bagi publik sebelum diverifikasi." },
      { term: "Grey Literature", def: "Dokumen teknis, laporan riset, atau manual resmi organisasi yang terbit di luar jalur penerbitan buku/jurnal komersial." }
    ],
    practice: {
      title: "Latihan Pemula Hari 1",
      steps: [
        "Pilih satu berita publik atau profil situs resmi kampus/perusahaan di sekitarmu.",
        "Bedakan mana yang termasuk data mentah (PAI), misalnya satu postingan media sosial, dan apa pertanyaan investigasi yang mengubahnya menjadi produk OSINT (misal: apakah lokasi di foto cocok dengan tanggal rilis resmi?)."
      ]
    },
    checklist: [
      "Saya paham bahwa OSINT hanya memakai sumber terbuka yang sah, bukan meretas akun.",
      "Saya tahu perbedaan PAI (data mentah) dengan OSINT (hasil analisis terverifikasi).",
      "Saya mengenal 4 kategori sumber terbuka dari NATO OSINT Handbook."
    ],
    quiz: [
      {
        question: "Manakah tindakan yang BUKAN termasuk OSINT?",
        options: [
          "Mencari catatan pendaftaran perusahaan di situs resmi pemerintah",
          "Membobol kata sandi email seseorang untuk membaca kotak masuk pribadinya",
          "Membandingkan foto bangunan di berita dengan peta satelit publik"
        ],
        answerIndex: 1,
        explanation: "OSINT hanya menggunakan informasi terbuka yang sah; mengakses akun pribadi tanpa izin adalah pelanggaran akses ilegal."
      },
      {
        question: "Apa perbedaan utama antara PAI (Publicly Available Information) dan OSINT?",
        options: [
          "PAI adalah data mentah yang tersedia untuk umum, sedangkan OSINT adalah hasil penyaringan, verifikasi, dan analisis PAI untuk menjawab kebutuhan tertentu",
          "PAI hanya ada di koran cetak, sedangkan OSINT hanya di media sosial",
          "Tidak ada perbedaan sama sekali"
        ],
        answerIndex: 0,
        explanation: "Doktrin ATP 2-22.9 membedakan informasi mentah (PAI) dari produk intelijen yang sudah diolah dan diuji kebenarannya (OSINT)."
      },
      {
        question: "Laporan teknis internal yang dipublikasikan secara terbuka oleh lembaga riset di luar penerbit komersial termasuk kategori:",
        options: [
          "Grey Literature",
          "Dark Web",
          "Write Blocker"
        ],
        answerIndex: 0,
        explanation: "Makalah putih, laporan lembaga, dan manual publik termasuk Grey Literature."
      }
    ],
    sources: [
      "NATO Open Source Intelligence Handbook (2001) & NATO OSINT Reader",
      "U.S. Army ATP 2-22.9: Open-Source Intelligence",
      "SANS SEC487: Open-Source Intelligence Gathering and Analysis (Day 1: Foundations)"
    ]
  },
  {
    day: 2,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "ATP 2-22.9 & NATO OSINT Cycle",
    title: "Siklus Intelijen OSINT & Matriks Penilaian Sumber (A-F / 1-6)",
    estimatedMinutes: 35,
    summary: "Belajar 5 langkah disiplin kerja analis OSINT dari perencanaan sampai pelaporan, serta cara memberi nilai kepercayaan pada informasi agar tidak tertipu hoaks.",
    analogy: "Saat mendengar kabar burung tentang banjir di kota lain, kamu tidak langsung percaya 100%. Kamu bertanya dua hal terpisah: 'Seberapa sering orang yang bercerita ini jujur?' (Keandalan Sumber) dan 'Apakah ada bukti foto/laporan lain yang menguatkan ceritanya?' (Kredibilitas Informasi). Militer dan analis OSINT memakai tabel nilai A sampai F dan angka 1 sampai 6 untuk menilai dua hal itu secara disiplin.",
    sections: [
      {
        heading: "1. Lima Tahap Siklus OSINT (ATP 2-22.9 & NATO)",
        bullets: [
          "1. Planning & Direction: merumuskan pertanyaan spesifik (Priority Intelligence Requirements / PIR) sebelum membuka browser agar tidak tersesat mencari hal tak relevan.",
          "2. Collection: mengumpulkan bahan terbuka dari sumber yang relevan sambil menjaga kerahasiaan penelusuran (OPSEC).",
          "3. Processing & Exploitation: menerjemahkan bahasa asing, merapikan data, mengonversi format, dan memberi nilai keandalan sumber.",
          "4. Analysis & Production: membandingkan silang beberapa sumber, menyingkirkan disinformasi, dan menyusun kesimpulan.",
          "5. Dissemination: menyampaikan hasil analisis dalam format yang mudah dipahami pengambil keputusan."
        ]
      },
      {
        heading: "2. Sistem Evaluasi Sumber (A-F) & Informasi (1-6)",
        paragraphs: [
          "Dalam doktrin NATO dan ATP 2-22.9, keandalan pembawa berita (A-F) dinilai terpisah dari kebenaran isi beritanya (1-6):"
        ],
        bullets: [
          "Keandalan Sumber: A (Sepenuhnya Andal), B (Biasanya Andal), C (Cukup Andal), D (Biasanya Tidak Andal), E (Tidak Andal), F (Keandalan Tidak Dapat Dinilai / sumber baru).",
          "Kredibilitas Informasi: 1 (Terkonfirmasi oleh sumber independen lain), 2 (Kemungkinan besar benar), 3 (Mungkin benar), 4 (Meragukan), 5 (Tidak masuk akal), 6 (Kebenaran Tidak Dapat Dinilai)."
        ]
      }
    ],
    glossary: [
      { term: "PIR", def: "Priority Intelligence Requirement, pertanyaan utama yang menjadi kompas seluruh proses pencarian OSINT." },
      { term: "Source Reliability (A-F)", def: "Penilaian rekam jejak pihak atau situs yang menyebarkan informasi." },
      { term: "Information Credibility (1-6)", def: "Penilaian isi klaim berdasarkan logika dan kecocokan dengan sumber independen lain." }
    ],
    practice: {
      title: "Latihan Pemula Hari 2",
      steps: [
        "Bayangkan ada akun anonim baru dibuat kemarin (belum punya rekam jejak) mengunggah video kejadian alam, tetapi dua media berita lokal resmi dan data BMKG juga mengonfirmasi kejadian yang sama.",
        "Nilai akun tersebut dengan kode A-F dan 1-6! (Jawabannya: sumbernya F karena baru dan belum teruji, tetapi isi informasinya bernilai 1 karena terkonfirmasi sumber independen)."
      ]
    },
    checklist: [
      "Saya hafal 5 tahap siklus OSINT: Planning, Collection, Processing, Analysis, Dissemination.",
      "Saya mengerti mengapa nilai sumber (A-F) dan nilai isi informasi (1-6) dipisahkan."
    ],
    quiz: [
      {
        question: "Apa langkah PERTAMA dalam siklus OSINT sebelum mulai mengetik kata kunci di mesin pencari?",
        options: [
          "Planning and Direction (menentukan ruang lingkup dan pertanyaan utama investigasi)",
          "Dissemination (langsung membagikan hasil)",
          "Membuat puluhan akun media sosial"
        ],
        answerIndex: 0,
        explanation: "Tanpa pertanyaan dan batasan jelas di tahap Planning, analis mudah tenggelam dalam lautan informasi publik."
      },
      {
        question: "Jika sebuah akun media sosial anonim yang baru pertama kali ditemukan membagikan klaim, dan BELUM ada sumber lain yang mengonfirmasi, kode evaluasi yang tepat adalah:",
        options: [
          "A1 (Sumber sepenuhnya andal & terkonfirmasi)",
          "F6 (Keandalan sumber & kebenaran informasi belum dapat dinilai)",
          "E1 (Sumber tidak andal tapi pasti benar)"
        ],
        answerIndex: 1,
        explanation: "Sumber baru tanpa rekam jejak dinilai F, dan klaim tanpa bukti pembanding dinilai 6 sampai diverifikasi."
      },
      {
        question: "Di tahap mana penerjemahan dokumen asing dan penyaringan data mentah dilakukan sebelum analisis mendalam?",
        options: [
          "Processing and Exploitation",
          "Planning and Direction",
          "Dissemination"
        ],
        answerIndex: 0,
        explanation: "Tahap Processing mengubah bahan mentah menjadi format siap analisis dan menyaring noise."
      }
    ],
    sources: [
      "U.S. Army ATP 2-22.9: Open-Source Intelligence (Intelligence Cycle & Evaluation Matrix)",
      "NATO Open Source Intelligence Handbook"
    ]
  },
  {
    day: 3,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "UN OHCHR & UC Berkeley Protocol (Chapter 1)",
    title: "Etika, Hukum & 5 Prinsip Berkeley Protocol untuk Investigasi Terbuka",
    estimatedMinutes: 35,
    summary: "Mengenal standar resmi PBB (OHCHR) dan UC Berkeley agar investigasi sumber terbuka kita aman, legal, menghormati privasi, dan sah secara hukum.",
    analogy: "Memiliki kemampuan mencari informasi orang di internet itu seperti memiliki senter super terang di malam hari. Kamu boleh memakainya untuk menemukan jalan atau membantu mencari orang hilang, bukan untuk mengintip jendela rumah tetangga. Berkeley Protocol adalah aturan lalu lintas resmi agar peneliti tidak menyakiti orang lain ataupun dirinya sendiri.",
    sections: [
      {
        heading: "1. Lima Prinsip Utama Berkeley Protocol (OHCHR & UC Berkeley)",
        bullets: [
          "1. Do No Harm & Safety First: keselamatan fisik, digital, dan psikologis diri sendiri, saksi, maupun korban adalah prioritas tertinggi.",
          "2. Professionalism & Impartiality: bersikap objektif, tidak memihak, dan tidak memanipulasi temuan agar cocok dengan asumsi pribadi.",
          "3. Legality & Lawfulness: mematuhi hukum setempat dan aturan privasi/perlindungan data. Jangan menyamar secara ilegal atau meretas.",
          "4. Transparency & Accountability: mencatat cara kerja, alat, dan tanggal pengumpulan agar hasilnya dapat diuji ulang di pengadilan.",
          "5. Data Minimization & Security by Design: hanya kumpulkan data yang benar-benar relevan, jangan menimbun data sensitif tanpa pengamanan."
        ]
      },
      {
        heading: "2. Mewaspadai 'Mosaic Effect'",
        paragraphs: [
          "Satu potongan informasi publik (misalnya foto taman) mungkin tidak berbahaya. Namun jika seorang analis menggabungkannya dengan jadwal bus, pantulan gedung, dan nama akun, identitas pribadi seseorang yang rentan bisa terbongkar (doxxing). Itulah Mosaic Effect: kumpulan data publik yang tidak berbahaya bisa berubah menjadi risiko keselamatan saat disatukan sembarangan."
        ]
      }
    ],
    glossary: [
      { term: "Berkeley Protocol", def: "Standar internasional terbitan PBB (OHCHR) dan UC Berkeley Law untuk investigasi bukti terbuka yang dapat diterima pengadilan." },
      { term: "Mosaic Effect", def: "Risiko privasi ketika beberapa potongan data publik yang tampak sepele digabungkan hingga mengungkap identitas sensitif." },
      { term: "Data Minimization", def: "Prinsip hanya mengumpulkan dan menyimpan data secukupnya sesuai tujuan investigasi yang sah." }
    ],
    practice: {
      title: "Latihan Pemula Hari 3",
      steps: [
        "Tulis di catatanmu 3 batasan etika pribadi sebelum belajar teknik OSINT lebih jauh.",
        "Contoh: tidak memublikasikan alamat rumah pribadi warga sipil, selalu menyimpan sumber asli beserta hash, dan memakai skenario latihan legal (seperti CTF atau bisnis sendiri)."
      ]
    },
    checklist: [
      "Saya hafal 5 prinsip utama Berkeley Protocol.",
      "Saya paham bahaya Mosaic Effect dan alasan prinsip Data Minimization."
    ],
    quiz: [
      {
        question: "Apa arti prinsip 'Do No Harm' dalam Berkeley Protocol?",
        options: [
          "Memastikan proses investigasi tidak membahayakan keselamatan peneliti, saksi, maupun pihak yang rentan",
          "Tidak boleh memakai komputer saat malam hari",
          "Menghapus seluruh bukti setelah penelitian selesai"
        ],
        answerIndex: 0,
        explanation: "Keselamatan manusia (fisik, digital, psikologis) selalu lebih utama daripada perolehan informasi."
      },
      {
        question: "Fenomena ketika beberapa potongan data publik biasa digabungkan menjadi satu hingga tanpa sengaja membongkar identitas sensitif disebut:",
        options: [
          "Mosaic Effect",
          "Write Blocking",
          "Avalanche Effect"
        ],
        answerIndex: 0,
        explanation: "Berkeley Protocol menyoroti Mosaic Effect sebagai alasan pentingnya Data Minimization."
      },
      {
        question: "Dua lembaga yang menerbitkan Berkeley Protocol on Digital Open Source Investigations adalah:",
        options: [
          "UN OHCHR (PBB) dan Human Rights Center UC Berkeley",
          "EC-Council dan Microsoft",
          "Wireshark dan Shodan"
        ],
        answerIndex: 0,
        explanation: "Berkeley Protocol disusun bersama oleh Kantor Komisaris Tinggi PBB untuk HAM (OHCHR) dan UC Berkeley School of Law."
      }
    ],
    sources: [
      "OHCHR & UC Berkeley Human Rights Center: Berkeley Protocol on Digital Open Source Investigations (Chapter 1)"
    ]
  },
  {
    day: 4,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "SANS SEC487 Day 1 & Berkeley Protocol Chapter 2",
    title: "OPSEC & Menyiapkan Ruang Riset OSINT yang Aman",
    estimatedMinutes: 35,
    summary: "Belajar Operational Security (OPSEC) agar aktivitas risetmu tidak mencampur data pribadi dengan investigasi dan tidak meninggalkan jejak ke target.",
    analogy: "Jika seorang penyidik pergi menyelidiki kasus ke lapangan, ia tidak memakai jaket bertuliskan alamat rumah pribadinya dan tidak meninggalkan kartu nama aslinya di lokasi. Di dunia maya, mencari informasi memakai browser pribadi yang sedang login ke akun Google/Instagram aslimu sama seperti menjatuhkan KTP di lokasi riset!",
    sections: [
      {
        heading: "1. Risiko Tanpa OPSEC (Retro-Targeting & Jejak Digital)",
        bullets: [
          "Notifikasi kunjungan: beberapa platform (seperti LinkedIn atau fitur Story) memberi tahu target siapa yang melihat profilnya jika kamu login memakai akun pribadi.",
          "Kebocoran IP & Browser Fingerprint: mengunjungi situs milik aktor ancaman langsung dari Wi-Fi rumah tanpa isolasi dapat membocorkan alamat IP dan jenis perangkatmu.",
          "Pencampuran riwayat (Cross-contamination): algoritma iklan dan rekomendasi teman di akun pribadimu langsung terhubung dengan target riset!"
        ]
      },
      {
        heading: "2. Langkah Dasar Ruang Riset Aman untuk Pemula",
        bullets: [
          "Gunakan Browser Terpisah atau Virtual Machine (VM): misalnya Firefox Portable atau profil browser khusus riset yang bersih dari akun pribadi.",
          "Prioritaskan Riset Pasif: sebisa mungkin baca konten publik tanpa login atau tanpa berinteraksi langsung (jangan like, comment, atau follow target).",
          "Catat Aturan Akun Riset (Sock Puppet): jika pelatihan/investigasi resmi memerlukan akun riset terpisah, akun tersebut tidak boleh pernah terhubung dengan nomor HP, email, atau perangkat pribadimu, dan wajib mematuhi hukum serta ketentuan berlaku."
        ]
      }
    ],
    glossary: [
      { term: "OPSEC", def: "Operational Security, kebiasaan dan perlindungan teknis untuk menjaga identitas serta aktivitas analis tetap aman dan tidak bocor." },
      { term: "Retro-Targeting", def: "Situasi ketika target menyadari sedang diteliti lalu melacak balik atau menyerang analis." },
      { term: "Browser Profile Isolation", def: "Memisahkan browser/profil khusus riset dari browser sehari-hari agar cookie, login, dan cache tidak tercampur." }
    ],
    practice: {
      title: "Latihan Pemula Hari 4",
      steps: [
        "Buat satu profil browser terpisah khusus belajar OSINT di Chrome atau Firefox milikmu, beri nama 'Lab OSINT' (jangan login akun Google/sosmed pribadimu di profil ini).",
        "Biasakan selalu membuka situs latihan OSINT hanya dari profil khusus tersebut."
      ]
    },
    checklist: [
      "Saya paham bahaya memakai akun media sosial pribadi saat riset.",
      "Saya mengerti konsep isolasi browser/VM dan prinsip riset pasif.",
      "Saya sudah membuat profil browser khusus belajar yang terpisah."
    ],
    quiz: [
      {
        question: "Mengapa kamu dilarang mengunjungi situs mencurigakan atau profil target riset sambil login ke akun media sosial pribadimu?",
        options: [
          "Karena bisa memicu notifikasi kunjungan, rekomendasi algoritma terhubung, dan membocorkan identitas pribadimu",
          "Karena browser akan otomatis menghapus bookmark",
          "Karena koneksi internet menjadi lebih lambat"
        ],
        answerIndex: 0,
        explanation: "Login pribadi membocorkan identitas, cookie pelacakan, serta berisiko memicu fitur 'who viewed your profile'."
      },
      {
        question: "Istilah dalam doktrin OSINT untuk situasi ketika pihak yang diteliti menyadari sedang diawasi lalu melacak balik si analis adalah:",
        options: [
          "Retro-targeting",
          "Google Dorking",
          "Geolocation"
        ],
        answerIndex: 0,
        explanation: "ATP 2-22.9 dan pelatihan OPSEC memperingatkan risiko retro-targeting jika jejak analis bocor."
      },
      {
        question: "Langkah paling praktis dan aman bagi pemula untuk memisahkan cookie dan login riset dari aktivitas harian adalah:",
        options: [
          "Memakai profil browser terpisah atau Virtual Machine khusus riset",
          "Memakai akun email kantor untuk semua pendaftaran",
          "Menonaktifkan antivirus"
        ],
        answerIndex: 0,
        explanation: "Isolasi profil browser atau VM mencegah pencampuran cookie, riwayat, dan kredensial pribadi."
      }
    ],
    sources: [
      "SANS SEC487 Day 1: Setting Up a Secure OSINT Research Platform & OpSec",
      "Berkeley Protocol Chapter 2: Security and Preparation",
      "U.S. Army ATP 2-22.9: OPSEC & Attribution Management"
    ]
  },
  {
    day: 5,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "Berkeley Protocol Chapter 3 & SANS SEC487 Day 1",
    title: "Menangkap & Melestarikan Bukti Web (Archiving & Hashing)",
    estimatedMinutes: 35,
    summary: "Kenapa screenshot biasa saja tidak cukup di dunia OSINT: cara mengarsipkan halaman web yang mudah dihapus pelaku dan memverifikasinya dengan SHA-256.",
    analogy: "Bukti di internet itu seperti tulisan di papan tulis pantai: lima menit lagi bisa dihapus pemilik akun atau tersapu ombak. Jika kamu hanya memotret sebagian tulisan dengan HP tanpa mencatat jam, URL lengkap, dan menyalin utuh halamannya, orang lain bisa menuduh foto itu hasil editan.",
    sections: [
      {
        heading: "1. Standar Pelestarian Bukti Terbuka (Berkeley Protocol)",
        paragraphs: [
          "Pelaku bisa menghapus postingan, mengganti teks halaman web, atau menutup akun beberapa jam setelah ketahuan. Karena itu setiap temuan penting harus segera diamankan dalam bentuk arsip lengkap beserta verifikasi integritas."
        ],
        bullets: [
          "Simpan halaman penuh (Full-page Screenshot + PDF/HTML/WARC): pastikan URL lengkap, tanggal, dan jam (UTC) terlihat jelas.",
          "Gunakan Arsip Publik Pihak Ketiga: Wayback Machine (web.archive.org) atau Archive.today mencatat salinan halaman dengan stempel waktu dari server independen.",
          "Hitung Hash SHA-256 langsung setelah menyimpan file screenshot atau video! (Menghubungkan ilmu Digital Forensik Hari 3 dengan OSINT!)."
        ]
      },
      {
        heading: "2. Alat Gratis untuk Pemula",
        bullets: [
          "Hunchly (berbayar profesional) atau SingleFile / Fireshot (ekstensi browser gratis) untuk menyimpan halaman web utuh menjadi 1 file HTML/PDF.",
          "Wayback Machine 'Save Page Now' untuk mengarsipkan URL berita atau blog secara permanen."
        ]
      }
    ],
    glossary: [
      { term: "Web Archiving", def: "Proses menyimpan salinan halaman web lengkap (teks, gambar, kode HTML) beserta waktu pengambilannya." },
      { term: "Wayback Machine", def: "Layanan arsip internet nirlaba (Internet Archive) yang menyimpan rekaman historis jutaan situs web dari waktu ke waktu." },
      { term: "WARC", def: "Web ARChive, format standar internasional (ISO 28500) untuk menyimpan arsip web secara utuh untuk bukti." }
    ],
    practice: {
      title: "Latihan Pemula Hari 5",
      steps: [
        "Buka satu halaman artikel berita resmi di profil browser belajarmu.",
        "Coba lihat apakah halaman tersebut sudah ada di Wayback Machine (web.archive.org), lalu praktikkan menyimpan halaman sebagai PDF dan mengecek nilai SHA-256-nya."
      ]
    },
    checklist: [
      "Saya paham mengapa informasi web wajib segera diarsipkan sebelum terhapus.",
      "Saya tahu peran Wayback Machine dan pentingnya menghitung SHA-256 pada file bukti OSINT."
    ],
    quiz: [
      {
        question: "Mengapa screenshot potongan layar tanpa URL dan tanpa hash SHA-256 dianggap lemah sebagai bukti OSINT?",
        options: [
          "Karena gambar potongan mudah dipertanyakan keasliannya serta tidak membuktikan kapan dan dari alamat URL mana ia diambil",
          "Karena file PNG tidak bisa dibuka di Windows",
          "Karena screenshot menghapus postingan aslinya"
        ],
        answerIndex: 0,
        explanation: "Berkeley Protocol mensyaratkan dokumentasi sumber, waktu UTC, arsip penuh, dan hash kriptografis untuk menjaga integritas."
      },
      {
        question: "Format arsip web standar internasional yang menyimpan kode HTML, aset gambar, dan header respon server secara utuh adalah:",
        options: [
          "WARC",
          "MP3",
          "USBSTOR"
        ],
        answerIndex: 0,
        explanation: "WARC (Web ARChive) merekam seluruh transaksi HTTP dan isi halaman."
      },
      {
        question: "Fungsi fitur 'Save Page Now' pada Wayback Machine dalam investigasi OSINT adalah:",
        options: [
          "Membuat salinan halaman web berstempel waktu di server pihak ketiga yang independen sebelum halaman dihapus pemiliknya",
          "Mengubah isi situs web target",
          "Menghapus riwayat DNS"
        ],
        answerIndex: 0,
        explanation: "Arsip pihak ketiga menjadi saksi independen bahwa konten tersebut benar ada pada tanggal tertentu."
      }
    ],
    sources: [
      "Berkeley Protocol Chapter 3: Collection and Preservation",
      "SANS SEC487 Day 1: Managing & Preserving Findings"
    ]
  },
  {
    day: 6,
    phase: "Fase 1: Fondasi OSINT & OPSEC",
    chfiModule: "Review Fase 1: Investigation Plan & Risk Matrix",
    title: "Review Fase 1: Menyusun Rencana Investigasi & Penilaian Risiko",
    estimatedMinutes: 30,
    summary: "Menggabungkan NATO OSINT Cycle, Berkeley Protocol, dan OPSEC menjadi satu lembar rencana kerja sebelum mulai mencari data.",
    analogy: "Sama seperti pendaki gunung yang menyiapkan peta rute, daftar perlengkapan, dan rencana darurat sebelum melangkah dari basecamp, analis OSINT profesional selalu menulis Investigation Plan singkat agar pencarian terarah, legal, dan aman.",
    sections: [
      {
        heading: "Template Rencana Investigasi Pemula (Berkeley Protocol Annexes)",
        bullets: [
          "1. Tujuan & Pertanyaan Utama (PIR): Apa tepatnya yang ingin dibuktikan atau dijawab?",
          "2. Daftar Sumber Awal: Di mana informasi publik itu kemungkinan berada (situs resmi, DNS, media sosial, peta)?",
          "3. Penilaian Risiko & OPSEC: Apakah ada risiko retro-targeting atau bahaya bagi pihak lain? Alat isolasi apa yang dipakai?",
          "4. Rencana Pelestarian: Di folder mana screenshot/WARC disimpan dan bagaimana penamaan file bukti serta catatan hash SHA-256-nya?"
        ]
      }
    ],
    glossary: [
      { term: "Investigation Plan", def: "Dokumen perencanaan sebelum pengumpulan data yang memuat tujuan, batasan hukum, daftar sumber, dan mitigasi risiko." }
    ],
    practice: {
      title: "Latihan Review Fase 1",
      steps: [
        "Bayangkan kamu diminta atasan mengecek apakah sebuah toko online baru (contoh fiktif: 'toko-elektronik-murah.example') adalah penipuan atau bisnis terdaftar resmi.",
        "Tulis di kotak catatan di bawah: 3 pertanyaan awal (PIR) yang akan kamu cari dari sumber terbuka tanpa pernah mengontak atau membeli dari toko tersebut!"
      ]
    },
    checklist: [
      "Saya sudah paham alur lengkap Fase 1 (Definisi, Siklus, Etika Berkeley, OPSEC, Arsip).",
      "Saya siap mempelajari teknik pencarian efektif dan analisis situs di Fase 2."
    ],
    quiz: [
      {
        question: "Manakah komponen yang WAJIB ada di dalam Rencana Investigasi (Investigation Plan) sebelum pencarian dilakukan?",
        options: [
          "Pertanyaan utama (PIR), penilaian risiko OPSEC, dan standar penyimpanan bukti",
          "Kata sandi pribadi target",
          "Kesimpulan akhir sebelum data dikumpulkan"
        ],
        answerIndex: 0,
        explanation: "Menentukan kesimpulan di awal adalah bias konfirmasi; rencana harus berisi pertanyaan, sumber, OPSEC, dan prosedur pelestarian."
      },
      {
        question: "Mengapa kita harus menghindari bias konfirmasi (hanya mencari bukti yang mendukung tebakan awal kita)?",
        options: [
          "Karena melanggar prinsip objektivitas dan ketidakberpihakan (Impartiality) dalam Berkeley Protocol",
          "Karena membuat mesin pencari error",
          "Karena memakan kapasitas hard disk"
        ],
        answerIndex: 0,
        explanation: "Analis wajib mencari baik bukti yang mendukung maupun yang membantah hipotesis."
      },
      {
        question: "Gabungan ilmu Digital Forensik (CHFI) dan OSINT pada tahap pelestarian bukti web terlihat pada penggunaan:",
        options: [
          "Penghitungan nilai hash SHA-256 dan pencatatan waktu UTC pada arsip halaman web",
          "Format disk dengan cepat",
          "Mematikan monitor"
        ],
        answerIndex: 0,
        explanation: "Hashing SHA-256 dan audit trail waktu menjaga integritas bukti digital baik dari disk maupun dari web."
      }
    ],
    sources: [
      "Berkeley Protocol Annexes: Sample Investigation Plan & Risk Assessment",
      "SANS SEC487 Day 1 & NATO OSINT Handbook Synthesis"
    ]
  },
  {
    day: 7,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "SANS SEC487 Day 3: Advanced Search Operators",
    title: "Google Dorking: Operator Pencarian Lanjut untuk Menemukan Jarum di Jerami",
    estimatedMinutes: 35,
    summary: "Menguasai operator pencarian presisi (site:, filetype:, inurl:, intitle:, tanda kutip) untuk menyaring jutaan hasil Google menjadi belasan hasil akurat, plus Lab Pembangun Dork.",
    analogy: "Mengetik kata biasa di Google itu seperti berteriak di perpustakaan raksasa 'Saya cari buku tentang pajak!'. Memakai Google Dork itu seperti berbicara langsung ke sistem katalog: 'Tampilkan HANYA rak resmi pemerintah (.go.id), HANYA file PDF, yang di judulnya ada kata Laporan Keuangan tahun 2025, dan kecualikan kata iklan.'",
    sections: [
      {
        heading: "1. Enam Operator Pencarian Paling Berguna",
        bullets: [
          "\"frasa persis\" : mencari kata yang berurutan persis sama seperti di dalam tanda kutip.",
          "site:namadomain.com : membatasi hasil HANYA dari situs atau akhiran domain tertentu (misal site:.go.id atau site:linkedin.com/in).",
          "filetype:pdf (atau xlsx, docx) : mencari dokumen format tertentu yang terindeks publik.",
          "inurl:kata : kata tersebut wajib muncul di alamat URL halaman.",
          "intitle:\"kata\" : kata wajib muncul di judul halaman web.",
          "-kata : mengecualikan kata tertentu agar hasil tidak penuh iklan atau topik yang salah."
        ]
      },
      {
        heading: "2. Etika Penting Saat Memakai Google Dorking",
        paragraphs: [
          "Google Dorking hanya mencari halaman yang memang sudah diindeks secara publik oleh mesin pencari. Jika tidak sengaja menemukan file sensitif yang terbuka karena salah konfigurasi pemilik situs, JANGAN mengunduh data pribadi secara massal atau mengeksploitasi; catat temuan secara etis sesuai aturan."
        ]
      }
    ],
    interactiveLab: "osint-dork",
    glossary: [
      { term: "Search Operator / Dork", def: "Perintah kata kunci khusus pada mesin pencari untuk menyaring domain, tipe file, judul, atau URL." },
      { term: "Indexing", def: "Proses robot perayap (crawler) mesin pencari membaca dan mencatat halaman web publik ke dalam basis datanya." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 7",
      steps: [
        "Gunakan Lab Pembangun Google Dork di halaman ini untuk merangkai pencarian dokumen PDF resmi dari situs pemerintah/kampus.",
        "Coba uji kueri yang kamu susun di profil browser belajarmu untuk melihat seberapa bersih hasil pencariannya dibanding pencarian biasa!"
      ]
    },
    checklist: [
      "Saya hafal fungsi operator site:, filetype:, intitle:, inurl:, tanda kutip, dan tanda minus (-).",
      "Saya sudah mencoba merangkai kueri di Lab Pembangun Dork."
    ],
    quiz: [
      {
        question: "Kueri pencarian mana yang paling tepat untuk mencari file Excel (.xlsx) yang memuat kata 'anggaran' HANYA di dalam situs example.go.id?",
        options: [
          "site:example.go.id filetype:xlsx \"anggaran\"",
          "url:xlsx anggaran example",
          "grep -r anggaran example.go.id"
        ],
        answerIndex: 0,
        explanation: "Kombinasi site:, filetype:, dan tanda kutip menyaring domain, tipe file Excel, serta kata persis."
      },
      {
        question: "Apa fungsi operator tanda minus (contoh: python -ular) di mesin pencari?",
        options: [
          "Menghilangkan hasil yang mengandung kata 'ular' sehingga lebih fokus ke pemrograman Python",
          "Mengurangi ukuran file hasil unduhan",
          "Menghapus halaman dari internet"
        ],
        answerIndex: 0,
        explanation: "Tanda minus (-) mengecualikan istilah tertentu dari hasil pencarian."
      },
      {
        question: "Operator mana yang memfilter agar sebuah kata wajib muncul di alamat tautan (address bar) halaman?",
        options: [
          "inurl:",
          "filetype:",
          "cache:"
        ],
        answerIndex: 0,
        explanation: "inurl: memeriksa kecocokan kata di dalam string URL."
      }
    ],
    sources: [
      "SANS SEC487 Day 3: Search Engine Options & Advanced Search Operators",
      "Google Search Help: Refine Web Searches"
    ]
  },
  {
    day: 8,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "SANS SEC487 Day 2 & 3: Multiple Search Engines & Web Archives",
    title: "Jangan Bergantung Satu Mesin Pencari: Alternatif & Mesin Waktu Web",
    estimatedMinutes: 30,
    summary: "Mengapa analis OSINT selalu menguji lebih dari satu mesin pencari (Bing, DuckDuckGo, Yandex) serta cara melihat versi lama situs web yang sudah dihapus.",
    analogy: "Setiap mesin pencari punya 'kacamata' berbeda. Google sangat pintar menebak maksudmu tetapi sering menyaring atau mempersonalisasi hasil. Yandex terkenal unggul untuk pencarian gambar wajah/bangunan lintas wilayah, sedangkan Wayback Machine adalah mesin waktu yang menyimpan foto lama sebuah toko jauh sebelum papan namanya diganti!",
    sections: [
      {
        heading: "1. Mengapa Satu Mesin Pencari Tidak Pernah Cukup",
        bullets: [
          "Algoritma dan cakupan perayapan berbeda: halaman yang tidak muncul di Google sering kali masih terindeks di Bing, DuckDuckGo, atau Yandex.",
          "Bahasa & wilayah: saat meneliti sumber di Eropa Timur atau Asia Tengah, Yandex sering lebih akurat; untuk China, Baidu memiliki indeks lokal lebih luas.",
          "Personalization Bubble: pastikan mematikan riwayat pencarian / memakai profil bersih agar hasil tidak dipengaruhi pencarianmu sebelumnya."
        ]
      },
      {
        heading: "2. Menggali Sejarah Situs dengan Wayback Machine",
        paragraphs: [
          "Di web.archive.org, kita bisa melihat tampilan sebuah situs 3 tahun lalu. Sering kali perusahaan pernah mencantumkan nama pendiri, nomor telepon lama, atau alamat kantor lama sebelum halaman 'Tentang Kami' disunting ulang."
        ]
      }
    ],
    glossary: [
      { term: "Search Bubble", def: "Bias hasil pencarian akibat riwayat, lokasi geografis, atau profil akun pengguna." },
      { term: "CDX / Snapshot", def: "Rekaman tanggal-tanggal tertentu ketika Wayback Machine mengarsipkan sebuah URL." }
    ],
    practice: {
      title: "Latihan Pemula Hari 8",
      steps: [
        "Masukkan alamat situs berita atau organisasi besar (misal wikipedia.org atau situs kampusmu) ke web.archive.org.",
        "Lihat kalender arsipnya dan buka salah satu snapshot dari 5 atau 10 tahun lalu untuk membandingkan perubahannya."
      ]
    },
    checklist: [
      "Saya tahu bahwa mesin pencari berbeda mengindeks hasil yang berbeda pula.",
      "Saya pernah membuka rekaman masa lalu sebuah situs di Wayback Machine."
    ],
    quiz: [
      {
        question: "Mengapa analis OSINT sering membandingkan hasil pencarian di Google, Bing, dan Yandex?",
        options: [
          "Karena setiap mesin pencari punya indeks perayapan, aturan penyaringan, dan kekuatan wilayah/gambar yang berbeda",
          "Karena Google hanya bekerja di hari kerja",
          "Karena Bing bisa meretas situs target"
        ],
        answerIndex: 0,
        explanation: "Tidak ada satu mesin pencari pun yang mengindeks 100% seluruh web terbuka secara identik."
      },
      {
        question: "Jika sebuah perusahaan baru saja menghapus nama direktur lamanya dari halaman 'About Us' minggu lalu, di mana jejak halaman versi lamanya masih mungkin ditemukan?",
        options: [
          "Di arsip Wayback Machine atau Archive.today",
          "Di file Prefetch laptopmu",
          "Di kabel jaringan LAN"
        ],
        answerIndex: 0,
        explanation: "Arsip web menyimpan snapshot halaman publik dari masa lalu meski halaman aslinya telah diubah."
      },
      {
        question: "Apa efek negatif jika kamu riset di mesin pencari menggunakan akun Google pribadi tanpa profil bersih?",
        options: [
          "Hasil pencarian bisa terdistorsi oleh personalisasi (Search Bubble) dan tersimpan di riwayat akun pribadimu",
          "Monitor berubah menjadi hitam putih",
          "Situs target langsung terhapus"
        ],
        answerIndex: 0,
        explanation: "Personalisasi dan pelacakan akun mencemari objektivitas hasil serta OPSEC analis."
      }
    ],
    sources: [
      "SANS SEC487 Day 2-3: Leveraging Multiple Search Engines & Web Archives"
    ]
  },
  {
    day: 9,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "SANS SEC487 Day 2: Harvesting Data from Websites",
    title: "Membaca Petunjuk di Balik Layar Situs: robots.txt, sitemap & Kode Analytics",
    estimatedMinutes: 35,
    summary: "Memahami petunjuk gratis yang diletakkan pemilik situs sendiri di balik halaman web: daftar folder tersembunyi di robots.txt hingga ID pelacakan Google Analytics.",
    analogy: "Pengunjung biasa hanya melihat ruang tamu sebuah situs web. Padahal di belakang pintu ada peta gedung (sitemap.xml), papan bertuliskan 'Robot dilarang masuk ruang admin' (robots.txt), serta stempel nomor seri kasir yang sama di dua toko berbeda (Google Analytics ID) yang membuktikan kedua toko dikelola pemilik yang sama!",
    sections: [
      {
        heading: "1. File Standar Situs Web yang Penuh Petunjuk",
        bullets: [
          "namasitus.com/robots.txt: file teks yang memberi tahu robot Google folder mana yang tidak ingin diindeks. Ironisnya, daftar 'Disallow:' sering memperlihatkan nama folder menarik seperti /portal-mitra/ atau /arsip-lama/!",
          "namasitus.com/sitemap.xml: daftar peta hampir seluruh halaman dan artikel yang ada di situs itu.",
          "security.txt (/.well-known/security.txt): informasi kontak keamanan resmi pemilik situs."
        ]
      },
      {
        heading: "2. Kode Pelacakan (Google Analytics / Tag Manager ID) sebagai Pivot",
        paragraphs: [
          "Jika seorang pelaku membuat 5 situs penipuan atau blog dengan tampilan berbeda, ia sering lupa bahwa ia menempelkan ID Google Analytics (misal G-XXXX atau UA-XXXX) atau Google AdSense yang sama di kode sumber HTML kelima situs tersebut. Menggunakan layanan pencari kode sumber seperti PublicWWW atau SpyOnWeb (secara pasif), analis bisa menemukan seluruh jaringan situs milik pengelola yang sama!"
        ]
      }
    ],
    glossary: [
      { term: "robots.txt", def: "File publik di root situs web berisi aturan bagian mana yang boleh atau tidak boleh dirayapi mesin pencari." },
      { term: "sitemap.xml", def: "Daftar XML seluruh URL halaman web untuk membantu perayap menemukan konten." },
      { term: "Tracking ID Pivot", def: "Menghubungkan beberapa domain berbeda milik satu pengelola melalui kesamaan ID Google Analytics, Tag Manager, atau AdSense di HTML." }
    ],
    practice: {
      title: "Latihan Pemula Hari 9",
      steps: [
        "Buka situs berita besar atau Wikipedia dengan menambahkan /robots.txt di belakang alamatnya (contoh: https://id.wikipedia.org/robots.txt).",
        "Klik kanan pada sembarang halaman web berita -> pilih 'View Page Source', lalu tekan Ctrl+F dan cari kata 'gtag' atau 'GTM-' untuk melihat langsung cara kode pelacakan tertulis di HTML."
      ]
    },
    checklist: [
      "Saya tahu fungsi robots.txt dan sitemap.xml dalam pengumpulan data situs.",
      "Saya paham bagaimana kesamaan kode Google Analytics ID menghubungkan dua situs berbeda."
    ],
    quiz: [
      {
        question: "File standar di root sebuah website yang sering membocorkan daftar direktori yang tidak ingin ditampilkan di Google adalah:",
        options: [
          "robots.txt",
          "favicon.ico",
          "NTUSER.DAT"
        ],
        answerIndex: 0,
        explanation: "Baris Disallow pada robots.txt dapat dibaca siapa saja secara publik."
      },
      {
        question: "Mengapa analis di kursus SANS SEC487 memeriksa ID Google Analytics atau AdSense di kode sumber HTML sebuah situs?",
        options: [
          "Untuk menemukan situs web lain yang dikelola orang/entitas yang sama jika ID pelacakannya identik",
          "Untuk mencuri saldo rekening Google pemilik situs",
          "Untuk memblokir iklan di router"
        ],
        answerIndex: 0,
        explanation: "Tracking ID yang sama di beberapa domain adalah titik pivot kuat untuk memetakan jaringan situs terkait."
      },
      {
        question: "Menu browser apa yang menampilkan kode HTML asli tempat ID pelacakan dan komentar pengembang biasa ditemukan?",
        options: [
          "View Page Source (Lihat Sumber Halaman)",
          "Print Preview",
          "Bookmark Manager"
        ],
        answerIndex: 0,
        explanation: "View Page Source menampilkan HTML mentah yang diterima browser."
      }
    ],
    sources: [
      "SANS SEC487 Day 2: Harvesting Data from Websites & Analyzing Analytics IDs",
      "IETF RFC 9309: Robots Exclusion Protocol"
    ]
  },
  {
    day: 10,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "SANS SEC487 Day 2 & 4: SSL/TLS Certificates & CT Logs",
    title: "Sertifikat SSL/TLS & Certificate Transparency untuk Mencari Subdomain",
    estimatedMinutes: 35,
    summary: "Bagaimana catatan publik sertifikat gembok HTTPS membantu kita menemukan subdomain internal perusahaan tanpa memindai server mereka secara agresif.",
    analogy: "Setiap kali pemilik situs memasang gembok hijau HTTPS (sertifikat SSL/TLS) untuk portal baru seperti 'dev-ujian.kampus.ac.id', penerbit sertifikat wajib mencatat akta kelahirannya ke buku registrasi umum sedunia bernama Certificate Transparency (CT) Log. Kamu cukup membaca buku akta umum itu (lewat crt.sh) tanpa perlu mengetuk pintu server kampus sama sekali!",
    sections: [
      {
        heading: "1. Apa Itu Certificate Transparency (CT) Logs?",
        paragraphs: [
          "Untuk mencegah penerbitan sertifikat palsu secara diam-diam, browser modern mewajibkan hampir semua sertifikat SSL/TLS publik dicatat ke log terbuka Certificate Transparency.",
          "Catatan ini berisi nama domain utama, daftar subdomain (Subject Alternative Name / SAN), nama organisasi (pada sertifikat berbayar tipe OV/EV), serta tanggal terbit."
        ]
      },
      {
        heading: "2. Keunggulan OSINT Pasif Lewat crt.sh",
        bullets: [
          "100% pasif: kita bertanya ke basis data publik crt.sh, tidak mengirim satu paket pun ke server target (nol risiko mengganggu sistem target).",
          "Sering mengungkap subdomain lama atau lingkungan uji coba (seperti staging.contoh.com atau vpn.contoh.com) yang tidak terhubung dari halaman depan situs."
        ]
      }
    ],
    glossary: [
      { term: "SSL/TLS Certificate", def: "Sertifikat digital yang mengaktifkan enkripsi HTTPS dan memverifikasi identitas domain." },
      { term: "Certificate Transparency (CT)", def: "Sistem log publik terbuka tempat setiap sertifikat TLS yang diterbitkan wajib didaftarkan." },
      { term: "Subdomain", def: "Bagian cabang di depan domain utama (misal mail.contoh.com atau portal.contoh.com)." }
    ],
    practice: {
      title: "Latihan Pemula Hari 10",
      steps: [
        "Klik ikon gembok/informasi situs di sebelah alamat URL browser saat membuka situs resmi bank atau kampus, lalu lihat detail sertifikatnya (Issued To, Issued By, Valid From).",
        "Di profil browser belajarmu, kunjungi https://crt.sh dan coba cari domain besar publik seperti 'bmkg.go.id' untuk melihat daftar sertifikat dan subdomain resminya secara pasif."
      ]
    },
    checklist: [
      "Saya paham bahwa sertifikat HTTPS wajib dicatat di log publik Certificate Transparency.",
      "Saya mengerti mengapa mencari subdomain lewat crt.sh disebut teknik pasif yang aman."
    ],
    quiz: [
      {
        question: "Mengapa melihat daftar subdomain lewat Certificate Transparency Log (seperti crt.sh) jauh lebih aman secara hukum dibanding menembak ribuan tebakan subdomain langsung ke server target?",
        options: [
          "Karena crt.sh adalah arsip log publik pihak ketiga, sehingga tidak mengirim lalu lintas pemindaian agresif ke server target",
          "Karena crt.sh otomatis mengenkripsi hard disk",
          "Karena server target tidak punya IP"
        ],
        answerIndex: 0,
        explanation: "Menggunakan CT log adalah pengumpulan pasif murni dari catatan publik."
      },
      {
        question: "Bidang di dalam sertifikat SSL/TLS yang mencantumkan daftar beberapa subdomain berbeda dalam satu sertifikat disebut:",
        options: [
          "Subject Alternative Name (SAN)",
          "Slack Space",
          "USBSTOR"
        ],
        answerIndex: 0,
        explanation: "SAN memuat daftar domain dan subdomain yang dilindungi oleh sertifikat tersebut."
      },
      {
        question: "Selain nama subdomain, sertifikat SSL/TLS jenis OV/EV juga dapat menampilkan informasi apa?",
        options: [
          "Nama badan hukum organisasi pemilik dan lokasi terdaftarnya",
          "Password admin server",
          "Isi database pelanggan"
        ],
        answerIndex: 0,
        explanation: "Sertifikat Organization/Extended Validation menyertakan nama organisasi terverifikasi."
      }
    ],
    sources: [
      "SANS SEC487 Day 2: Analyzing SSL/TLS Certificates",
      "IETF RFC 6962 / RFC 9162: Certificate Transparency"
    ]
  },
  {
    day: 11,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "SANS SEC487 Day 2: Pivoting & Baseline Data Validation",
    title: "Seni Pivoting: Menghubungkan Email, Username, Nomor HP & Domain",
    estimatedMinutes: 35,
    summary: "Memahami teknik inti paling penting di OSINT: menjadikan satu petunjuk kecil (selector) sebagai batu loncatan menuju petunjuk lain.",
    analogy: "Pivoting itu seperti bermain tarik benang rajut. Kamu hanya memegang satu ujung benang bertuliskan nama pengguna 'budi_karya99'. Dari nama itu kamu menemukan sebuah portofolio blog; di halaman kontak blog itu tertulis alamat email pribadi; dari email itu kamu menemukan domain situs usaha; dari situs usaha kamu menemukan alamat kantor di catatan resmi!",
    sections: [
      {
        heading: "1. Apa Itu Selector dan Pivot Point?",
        paragraphs: [
          "Selector adalah atribut unik yang mengidentifikasi entitas (orang, organisasi, atau infrastruktur): misalnya alamat email, nomor telepon, nama pengguna (username), nama domain, alamat IP, atau nomor registrasi perusahaan."
        ],
        bullets: [
          "Mulai dari yang paling unik: 'andi' terlalu umum (jutaan orang), tetapi 'andi.prakoso.1994@domain.com' sangat spesifik.",
          "Setiap kali menemukan selector baru, catat asal sumbernya dan pastikan tervalidasi (jangan langsung menganggap dua orang bernama sama adalah orang yang sama!)."
        ]
      },
      {
        heading: "2. Jebakan Klasik Pemula: Salah Sambung (False Positive)",
        paragraphs: [
          "Dua orang berbeda bisa kebetulan memakai username yang mirip di Instagram dan GitHub. Sebelum menyimpulkan keduanya orang yang sama, cari minimal 2 bukti penguat independen (misal: foto profil identik, gaya bio sama, tautan ke situs yang sama, atau kota/pekerjaan yang konsisten)."
        ]
      }
    ],
    glossary: [
      { term: "Pivot Point / Selector", def: "Potongan data pengenal unik (email, domain, nomor telepon, ID akun) yang dipakai untuk mencari keterkaitan baru." },
      { term: "False Positive", def: "Kesimpulan keliru yang menganggap dua entitas berbeda sebagai entitas yang sama karena kebetulan mirip." },
      { term: "Link Analysis", def: "Pemetaan visual hubungan antar orang, akun, domain, dan organisasi." }
    ],
    practice: {
      title: "Latihan Pemula Hari 11",
      steps: [
        "Lakukan 'Self-OSINT' (audit jejak dirimu sendiri secara aman): ketik alamat email utama atau username yang sering kamu pakai di dalam tanda kutip di Google.",
        "Lihat informasi apa saja tentang dirimu yang sebenarnya terbuka untuk publik, lalu catat pelajaran OPSEC apa yang bisa kamu perbaiki."
      ]
    },
    checklist: [
      "Saya paham konsep Selector dan cara melakukan Pivoting antar bukti.",
      "Saya selalu mencari minimal 2 bukti penguat untuk menghindari False Positive."
    ],
    quiz: [
      {
        question: "Di antara pilihan berikut, manakah yang merupakan Selector / Pivot Point paling kuat dan spesifik?",
        options: [
          "Alamat email lengkap dan nama domain unik yang dimiliki target",
          "Nama depan saja seperti 'Agus'",
          "Nama kota besar seperti 'Jakarta'"
        ],
        answerIndex: 0,
        explanation: "Email dan domain bersifat jauh lebih unik sehingga risiko tertukar dengan orang lain sangat kecil."
      },
      {
        question: "Jika kamu menemukan username 'elang_biru' di Twitter dan 'elang_biru' di forum game, apa syarat sebelum menyimpulkan pemiliknya orang yang sama?",
        options: [
          "Mencari bukti penguat tambahan (tautan silang, foto yang sama, informasi bio atau gaya penulisan yang konsisten)",
          "Langsung yakin 100% karena tidak mungkin ada dua orang memakai nama sama",
          "Mengubah password salah satu akun"
        ],
        answerIndex: 0,
        explanation: "Username populer sering dipakai orang berbeda di platform lain; butuh bukti penguat independen."
      },
      {
        question: "Kebiasaan mengecek jejak publik diri sendiri untuk mengetahui data apa yang terbuka di internet disebut:",
        options: [
          "Self-OSINT / Personal Digital Footprint Audit",
          "Timestomping",
          "SQL Injection"
        ],
        answerIndex: 0,
        explanation: "Self-OSINT adalah cara paling etis bagi pemula untuk melihat bagaimana data publik mereka terlihat oleh orang lain."
      }
    ],
    sources: [
      "SANS SEC487 Day 2: Baseline Data & Investigative Pivot Points"
    ]
  },
  {
    day: 12,
    phase: "Fase 2: Mesin Pencari, Situs Web & Pivot",
    chfiModule: "Review Fase 2: Audit Situs & Pivot Terstruktur",
    title: "Review Fase 2: Alur Lengkap Membedah Sebuah Situs Web dari Nol",
    estimatedMinutes: 30,
    summary: "Menggabungkan Google Dork, Wayback Machine, robots.txt, HTML Source, CT Logs, dan Pivoting dalam satu daftar periksa analisis situs web.",
    analogy: "Sekarang setiap kali melihat sebuah alamat situs web, kamu tidak lagi hanya melihat halaman depannya. Kamu punya 6 lensa pemeriksaan pasif yang berurutan.",
    sections: [
      {
        heading: "Daftar Periksa 6 Langkah Analisis Situs Web Secara Pasif",
        bullets: [
          "1. Pencarian Dork: site:target.com filetype:pdf untuk melihat dokumen terindeks publik.",
          "2. Sejarah Web: cek snapshot masa lalu di web.archive.org.",
          "3. Struktur Situs: buka /robots.txt dan /sitemap.xml.",
          "4. Kode Sumber HTML: periksa komentar pengembang, email kontak tersembunyi, dan ID Google Analytics/Tag Manager.",
          "5. Certificate Transparency: cek crt.sh untuk menemukan daftar subdomain yang pernah memakai sertifikat HTTPS.",
          "6. Catat Pivot Point: kumpulkan nama perusahaan, email, nomor telepon, dan ID sosial media ke buku catatan."
        ]
      }
    ],
    glossary: [
      { term: "Passive Web Enumeration", def: "Mengumpulkan informasi struktur dan aset situs web melalui arsip dan log publik tanpa memindai server secara agresif." }
    ],
    practice: {
      title: "Latihan Review Fase 2",
      steps: [
        "Pilih satu situs resmi lembaga publik atau universitas (bukan situs pribadi), lalu jalankan minimal 3 langkah dari checklist di atas (misal: site: dork, robots.txt, dan crt.sh).",
        "Catat minimal 3 temuan faktual di kotak catatan harianmu."
      ]
    },
    checklist: [
      "Saya menguasai daftar periksa 6 langkah analisis situs web secara pasif.",
      "Saya siap masuk ke Fase 3 untuk mempelajari infrastruktur internet (WHOIS, DNS, IP, ASN, dan catatan perusahaan)."
    ],
    quiz: [
      {
        question: "Dari keenam langkah analisis situs di atas, teknik mana yang paling efektif menemukan subdomain lama yang tidak lagi ditautkan di menu utama?",
        options: [
          "Mengecek Certificate Transparency Logs (crt.sh) dan Wayback Machine",
          "Mengubah ukuran jendela browser",
          "Menghapus cache browser"
        ],
        answerIndex: 0,
        explanation: "CT logs mencatat semua sertifikat subdomain yang pernah terbit, dan Wayback Machine menyimpan tautan masa lalu."
      },
      {
        question: "Jika di halaman 'Kontak' sebuah situs saat ini hanya ada formulir tanpa alamat kantor, ke mana kamu mengecek apakah alamat kantor pernah ditampilkan tahun lalu?",
        options: [
          "Wayback Machine (web.archive.org)",
          "Windows Registry USBSTOR",
          "ExifTool"
        ],
        answerIndex: 0,
        explanation: "Snapshot historis Wayback Machine sering masih menyimpan teks halaman kontak versi lama."
      },
      {
        question: "Mengapa kita selalu mengecek robots.txt setelah meninjau halaman utama sebuah situs?",
        options: [
          "Untuk melihat apakah pengelola mencantumkan jalur folder tertentu yang dikecualikan dari mesin pencari",
          "Untuk mendapatkan password root server",
          "Untuk mempercepat koneksi internet"
        ],
        answerIndex: 0,
        explanation: "robots.txt adalah file terbuka yang kerap mengungkap struktur direktori admin, staging, atau arsip."
      }
    ],
    sources: [
      "SANS SEC487 Day 2-3 Synthesis"
    ]
  },
  {
    day: 13,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "SANS SEC487 Day 4: WHOIS, RDAP & Historical Records",
    title: "WHOIS, RDAP & Catatan Sejarah Kepemilikan Domain",
    estimatedMinutes: 35,
    summary: "Mengenal cara melacak kapan sebuah domain didaftarkan, lewat registrar mana, dan kenapa informasi pemilik sering disembunyikan saat ini.",
    analogy: "Membeli nama domain seperti mendaftarkan plat nomor kendaraan atau akta tanah. Buku registrasinya disebut WHOIS (dan versi modernnya RDAP). Dulu nama pemilik, email, dan nomor teleponnya tertulis terbuka di buku itu. Setelah aturan privasi modern (GDPR), banyak data pribadi disensor, tetapi catatan arsip masa lalu sebelum disensor kadang masih tersimpan di database WHOIS historis!",
    sections: [
      {
        heading: "1. Apa yang Masih Terlihat di WHOIS / RDAP Modern?",
        bullets: [
          "Tanggal Pendaftaran (Creation Date): sangat penting! Situs yang mengaku 'Bank Resmi berdiri sejak 1995' tetapi domain-nya baru didaftarkan 3 hari yang lalu hampir pasti penipuan phishing!",
          "Registrar: perusahaan tempat domain dibeli (Namecheap, GoDaddy, PANDI untuk .id, dll).",
          "Name Servers (NS): menunjuk ke penyedia DNS mana (misal Cloudflare, AWS Route53).",
          "Status Domain: informasi apakah domain terkunci atau mendekati kedaluwarsa."
        ]
      },
      {
        heading: "2. Mengatasi Privasi GDPR dengan Historical WHOIS",
        paragraphs: [
          "Karena regulasi GDPR (2018) dan layanan Privacy Protection, nama pendaftar sekarang sering bertuliskan 'REDACTED FOR PRIVACY'. Analis OSINT menggunakan layanan Historical WHOIS (seperti DomainTools, SecurityTrails, atau ViewDNS.info) untuk melihat siapa pemilik lama sebelum privasi diaktifkan atau mencari domain lain yang pernah memakai Name Server yang sama."
        ]
      }
    ],
    glossary: [
      { term: "WHOIS / RDAP", def: "Protokol dan basis data registrasi untuk mengecek tanggal daftar, registrar, dan name server suatu domain atau IP." },
      { term: "Creation Date", def: "Tanggal pertama kali nama domain didaftarkan, indikator kuat untuk mendeteksi domain phishing baru." },
      { term: "Historical WHOIS", def: "Arsip rekaman WHOIS masa lalu sebelum pemilik mengaktifkan penyembunyian privasi." }
    ],
    practice: {
      title: "Latihan Pemula Hari 13",
      steps: [
        "Gunakan layanan RDAP/WHOIS web resmi (seperti lookup.icann.org atau whois.pandi.id untuk domain .id).",
        "Periksa Creation Date dan Name Server dari satu domain organisasi resmi (misal kominfo.go.id atau ui.ac.id)."
      ]
    },
    checklist: [
      "Saya mengerti arti Creation Date, Registrar, dan Name Server pada hasil WHOIS/RDAP.",
      "Saya tahu cara cepat mendeteksi situs tiruan lewat tanggal pembuatan domain yang terlalu baru."
    ],
    quiz: [
      {
        question: "Sebuah situs mengaku sebagai layanan resmi pelanggan maskapai penerbangan nasional sejak tahun 2005, tetapi hasil WHOIS menunjukkan Creation Date-nya 2 hari yang lalu. Apa indikasi utamanya?",
        options: [
          "Indikasi kuat domain palsu / phishing yang baru saja dibuat",
          "Maskapai memang selalu mengganti domain setiap dua hari",
          "Jam server ICANN rusak"
        ],
        answerIndex: 0,
        explanation: "Domain berumur beberapa hari yang meniru institusi lama adalah ciri klasik kampanye phishing atau penipuan."
      },
      {
        question: "Protokol modern pengganti WHOIS berbasis JSON yang terstruktur dan dikembangkan IETF adalah:",
        options: [
          "RDAP (Registration Data Access Protocol)",
          "SMTP",
          "Prefetch"
        ],
        answerIndex: 0,
        explanation: "ICANN dan registrar modern menggunakan RDAP sebagai penerus standar WHOIS."
      },
      {
        question: "Jika data nama pemilik domain saat ini bertuliskan 'REDACTED FOR PRIVACY', informasi mana pada WHOIS/RDAP saat ini yang TETAP sangat berguna untuk analisis?",
        options: [
          "Creation Date, Registrar, Name Servers, dan Historical WHOIS jika tersedia",
          "Password admin registrar",
          "Isi email pribadi pemilik"
        ],
        answerIndex: 0,
        explanation: "Tanggal daftar, registrar, dan name server selalu terbuka dan tetap memberi petunjuk kuat."
      }
    ],
    sources: [
      "SANS SEC487 Day 4: WHOIS & Historical Lookups",
      "ICANN RDAP Technical Implementation Guide"
    ]
  },
  {
    day: 14,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "SANS SEC487 Day 4: DNS Records Analysis",
    title: "Rekaman DNS untuk OSINT: Membongkar Layanan Cloud & Email Target",
    estimatedMinutes: 35,
    summary: "Memahami jenis catatan DNS (A, AAAA, MX, TXT, CNAME, NS) untuk mengetahui di mana situs di-host dan layanan pihak ketiga apa saja yang dipakai perusahaan, plus Lab DNS.",
    analogy: "DNS adalah papan petunjuk kantor resmi yang dipasang terbuka di jalan raya internet agar semua orang bisa menghubungi perusahaan itu. Papan 'A' menunjukkan alamat gedung server web-nya; papan 'MX' menunjukkan kantor pos penyedia emailnya (apakah memakai Google Workspace atau Microsoft 365); papan 'TXT' sering memuat daftar layanan SaaS resmi perusahaan itu!",
    sections: [
      {
        heading: "1. Lima Rekaman DNS Paling Bernilai di OSINT",
        bullets: [
          "A / AAAA: menunjuk ke alamat IPv4 / IPv6 server web target.",
          "MX (Mail Exchange): memberi tahu server apa yang menangani email perusahaan (misal aspmx.l.google.com berarti memakai Google Workspace; *.mail.protection.outlook.com berarti Microsoft 365).",
          "NS (Name Server): penyedia pengelola DNS domain tersebut.",
          "TXT: sering berisi aturan keamanan email (SPF: v=spf1 ...) dan token verifikasi kepemilikan layanan pihak ketiga (seperti google-site-verification, zoom, slack, atau atlassian)!",
          "CNAME: nama alias yang sering mengarah ke layanan cloud (misal shop.contoh.com -> shops.myshopify.com)."
        ]
      }
    ],
    interactiveLab: "osint-dns",
    glossary: [
      { term: "MX Record", def: "Catatan DNS yang menentukan server penerima email untuk sebuah domain." },
      { term: "TXT / SPF Record", def: "Catatan teks DNS yang sering mengungkap daftar IP server pengirim sah dan layanan SaaS yang terhubung dengan domain." },
      { term: "CNAME", def: "Canonical Name, penunjuk alias dari satu nama domain ke nama domain layanan lain." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 14",
      steps: [
        "Selesaikan Lab Inspektor DNS & Pivot Infrastruktur di bawah ini untuk membaca rekaman DNS sebuah domain contoh.",
        "Opsional di komputermu sendiri: jalankan perintah di bawah di terminal untuk melihat rekaman DNS domain publik."
      ],
      command: "nslookup -type=mx wikipedia.org   atau   nslookup -type=txt wikipedia.org"
    },
    checklist: [
      "Saya hafal fungsi dasar catatan DNS A, MX, NS, TXT, dan CNAME.",
      "Saya tahu kenapa TXT record (SPF & verifikasi) membongkar layanan pihak ketiga yang dipakai target.",
      "Saya sudah menyelesaikan Lab Inspektor DNS."
    ],
    quiz: [
      {
        question: "Catatan DNS mana yang harus dicek jika kamu ingin tahu apakah sebuah perusahaan memakai Google Workspace atau Microsoft 365 untuk emailnya?",
        options: [
          "MX (Mail Exchange) Record",
          "AAAA Record",
          "PTR Record"
        ],
        answerIndex: 0,
        explanation: "MX record secara langsung mengarahkan pengiriman email masuk ke server Google, Microsoft, atau server mandiri."
      },
      {
        question: "Mengapa baris 'v=spf1 include:...' di dalam TXT Record menarik bagi analis OSINT?",
        options: [
          "Karena mendaftar seluruh IP server atau layanan email pihak ketiga (seperti Mailchimp, Zendesk, SendGrid) yang resmi diizinkan mengirim atas nama domain tersebut",
          "Karena berisi password database SQL",
          "Karena menyembunyikan alamat IP"
        ],
        answerIndex: 0,
        explanation: "SPF record memetakan vendor dan infrastruktur pengiriman email resmi sebuah organisasi."
      },
      {
        question: "Jika sebuah domain memakai Cloudflare untuk menyembunyikan IP server web aslinya di rekaman A, teknik apa yang kadang masih bisa membongkar IP asli server?",
        options: [
          "Mengecek catatan DNS historis (Historical DNS) sebelum memakai Cloudflare atau memeriksa IP pengirim pada MX/SPF",
          "Mengklik kanan logo Cloudflare",
          "Mengganti ekstensi file menjadi .txt"
        ],
        answerIndex: 0,
        explanation: "Historical DNS atau record email yang terhubung ke server lama sering memperlihatkan IP origin sebelum diaktifkan proteksi CDN."
      }
    ],
    sources: [
      "SANS SEC487 Day 4: IP Addresses, Domain Names, and DNS Records",
      "IETF RFC 1035 & RFC 7208 (DNS & SPF)"
    ]
  },
  {
    day: 15,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "SANS SEC487 Day 4: IP, ASN, Shodan & Censys",
    title: "IP, ASN & Mesin Pencari Infrastruktur Internet (Shodan / Censys)",
    estimatedMinutes: 35,
    summary: "Mengenal apa itu ASN (pemilik blok alamat IP) dan bagaimana Shodan/Censys mengindeks server serta port terbuka publik sehingga kita tak perlu memindai langsung.",
    analogy: "Jika alamat IP adalah alamat rumah individu, ASN (Autonomous System Number) adalah pengembang kompleks perumahan atau perusahaan penyedia jalannya (misal Telkom, AWS, atau DigitalOcean). Sedangkan Shodan adalah katalog foto yang sudah memotret pintu dan jendela setiap gedung di internet, jadi kita cukup melihat katalog Shodan tanpa pernah mengetuk pintu rumah target!",
    sections: [
      {
        heading: "1. Memahami IP & ASN dalam OSINT",
        bullets: [
          "Satu perusahaan besar atau provider internet (ISP) memiliki kode ASN unik (misal AS15169 milik Google, AS16509 milik Amazon AWS).",
          "Dengan melihat ASN dari sebuah IP target (lewat bgp.he.net atau ipinfo.io), kita tahu apakah target menyewa VPS murah atau mengoperasikan pusat data sendiri."
        ]
      },
      {
        heading: "2. Shodan & Censys (Pasif vs Aktif)",
        paragraphs: [
          "Shodan dan Censys secara berkala memindai port dan banner layanan publik di seluruh internet lalu menyimpannya di basis data mereka. Analis OSINT cukup mencari IP atau nama organisasi di Shodan untuk melihat port apa yang terbuka, versi server web apa yang tampak di banner, atau apakah ada panel login yang dibiarkan terbuka."
        ]
      }
    ],
    glossary: [
      { term: "ASN", def: "Autonomous System Number, nomor identitas unik untuk jaringan besar (ISP, cloud, universitas) yang mengelola blok alamat IP." },
      { term: "Shodan / Censys", def: "Mesin pencari infrastruktur internet yang mengindeks perangkat, port terbuka, banner layanan, dan sertifikat." },
      { term: "Service Banner", def: "Teks sambutan awal dari suatu layanan server (misal versi Apache/SSH) yang tercatat saat koneksi dibuat." }
    ],
    practice: {
      title: "Latihan Pemula Hari 15",
      steps: [
        "Buka bgp.he.net di profil browser belajarmu dan ketik nama institusi publik besar atau provider internetmu untuk melihat bagaimana blok IP dikelompokkan di bawah sebuah ASN.",
        "Catat perbedaan antara mengecek IP di Shodan (pasif terhadap target) vs menjalankan pemindai port Nmap langsung ke IP milik orang lain tanpa izin (aktif, tidak boleh tanpa otorisasi!)."
      ]
    },
    checklist: [
      "Saya paham apa itu ASN dan hubungannya dengan blok alamat IP.",
      "Saya mengerti peran Shodan dan Censys sebagai mesin pencari infrastruktur pasif."
    ],
    quiz: [
      {
        question: "Apa manfaat utama mengecek nomor ASN dari sebuah alamat IP mencurigakan dalam investigasi OSINT?",
        options: [
          "Mengetahui organisasi, ISP, atau penyedia cloud mana yang mengelola blok alamat IP tersebut",
          "Mengubah alamat IP penyerang dari jarak jauh",
          "Membaca email pribadi pemilik IP"
        ],
        answerIndex: 0,
        explanation: "ASN mengidentifikasi jaringan pemilik blok IP (seperti ISP lokal, AWS, DigitalOcean, atau organisasi khusus)."
      },
      {
        question: "Mengapa analis OSINT dianjurkan mencari informasi port dan banner server target di Shodan/Censys daripada langsung menjalankan pemindaian aktif (Nmap) tanpa izin?",
        options: [
          "Karena memeriksa basis data Shodan bersifat pasif sehingga tidak menyentuh sistem target dan tidak melanggar batas pemindaian tanpa izin",
          "Karena Nmap hanya bekerja di Windows 95",
          "Karena Shodan selalu menampilkan password user"
        ],
        answerIndex: 0,
        explanation: "OSINT mengutamakan pengumpulan pasif dari indeks publik, bukan pemindaian jaringan langsung tanpa otorisasi."
      },
      {
        question: "Kombinasi layanan berikut yang merupakan mesin pencari perangkat/infrastruktur internet dan sertifikat adalah:",
        options: [
          "Shodan dan Censys",
          "Photoshop dan Excel",
          "Audacity dan VLC"
        ],
        answerIndex: 0,
        explanation: "Shodan dan Censys mengindeks host internet, banner layanan, dan sertifikat TLS."
      }
    ],
    sources: [
      "SANS SEC487 Day 4: IP Addresses, Networks, and Infrastructure OSINT",
      "Shodan & Censys Official Documentation"
    ]
  }
];

window.DFIR_CURRICULUM_PART1 = [
  {
    day: 1,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "CHFI Mod 01: Computer Forensics in Today's World",
    title: "Apa Itu Digital Forensik dan Peran Investigator (CHFI)?",
    estimatedMinutes: 30,
    summary: "Mengenal digital forensik dari nol total, perbedaannya dengan keamanan siber harian, dan kenapa jejak digital hampir selalu tertinggal.",
    analogy: "Bayangkan sebuah ruangan kantor yang dimasuki pencuri. Tim keamanan biasa bertugas mengganti gembok dan memasang kamera baru agar pencuri tidak masuk lagi. Investigator digital forensik bertugas seperti tim TKP: tidak langsung merapikan ruangan, melainkan memotret jejak sepatu, memeriksa debu sidik jari, dan menyusun kronologi apa yang disentuh pencuri sehingga bisa dibuktikan secara sah.",
    sections: [
      {
        heading: "1. Pengertian Sederhana Digital Forensik",
        paragraphs: [
          "Digital forensik adalah ilmu mencari, mengamankan, memeriksa, dan menjelaskan bukti yang tersimpan di perangkat elektronik (laptop, ponsel, server, flashdisk, atau jaringan) dengan cara yang dapat dipertanggungjawabkan secara hukum maupun internal organisasi.",
          "Dalam sertifikasi CHFI (Computer Hacking Forensic Investigator), fokus utamanya adalah investigasi insiden peretasan, kebocoran data, penyalahgunaan akses, dan kejahatan komputer."
        ],
        bullets: [
          "Cybersecurity / Blue Team: mencegah serangan dan menghentikan gangguan secepat mungkin.",
          "Digital Forensics (DFIR): mencari tahu siapa, kapan, bagaimana, dan lewat celah mana serangan terjadi tanpa merusak keaslian bukti.",
          "Prinsip Locard (Edmund Locard): setiap kontak meninggalkan jejak. Di komputer, membuka file, mencolok USB, atau mengunjungi situs hampir selalu mencatat perubahan kecil di sistem."
        ]
      },
      {
        heading: "2. Jenis Kasus yang Ditangani CHFI",
        paragraphs: [
          "Kamu tidak harus bekerja di kepolisian untuk memakai ilmu ini. Perusahaan swasta, bank, dan tim respons insiden (CSIRT) memakainya setiap minggu."
        ],
        bullets: [
          "Kasus internal perusahaan: karyawan diduga menyalin daftar pelanggan ke flashdisk sebelum mengundurkan diri.",
          "Insiden ransomware atau malware: mencari tahu file mana yang pertama kali dijalankan korban.",
          "Penipuan email bisnis (BEC) dan phishing: melacak apakah email tagihan palsu benar-benar berasal dari server mitra."
        ]
      }
    ],
    glossary: [
      { term: "CHFI", def: "Computer Hacking Forensic Investigator, kurikulum investigasi forensik digital milik EC-Council." },
      { term: "DFIR", def: "Digital Forensics and Incident Response, gabungan investigasi bukti dan penanganan cepat insiden." },
      { term: "Digital Evidence", def: "Data elektronik apa pun yang bernilai pembuktian, mulai dari file log hingga dokumen yang terhapus." }
    ],
    practice: {
      title: "Latihan Pemula Hari 1 (Tanpa Aplikasi Tambahan)",
      steps: [
        "Ambil buku catatan atau gunakan kotak catatan di bawah. Tulis 3 perangkat di sekitarmu (misal: laptop, ponsel, router Wi-Fi rumah).",
        "Untuk tiap perangkat, tebak 2 jenis catatan aktivitas yang otomatis tersimpan di dalamnya (contoh: riwayat Wi-Fi, waktu file terakhir dibuka).",
        "Catat perbedaan antara 'memperbaiki laptop yang kena virus dengan install ulang' vs 'mengamankan bukti sebelum install ulang'."
      ]
    },
    checklist: [
      "Saya paham beda tugas tim pencegahan (security) dan tim investigasi (forensik).",
      "Saya mengerti mengapa bukti digital tidak boleh langsung diubah sebelum diamankan.",
      "Saya tahu apa kepanjangan dan fokus utama CHFI."
    ],
    quiz: [
      {
        question: "Apa tujuan utama seorang investigator digital forensik saat menemukan komputer yang diduga diretas?",
        options: [
          "Langsung memformat hard disk agar virus hilang secepatnya",
          "Mengamankan dan menganalisis bukti secara utuh tanpa mengubah data asli",
          "Menghapus seluruh riwayat browser supaya pengguna tidak malu"
        ],
        answerIndex: 1,
        explanation: "Jika langsung diformat atau diubah, jejak serangan hilang dan bukti tidak lagi sah."
      },
      {
        question: "Prinsip Locard dalam dunia forensik berarti:",
        options: [
          "Setiap interaksi di sistem cenderung meninggalkan jejak",
          "Semua file yang dihapus pasti hilang selamanya dalam 1 detik",
          "Hanya polisi yang boleh membuka file komputer"
        ],
        answerIndex: 0,
        explanation: "Prinsip pertukaran Locard menyatakan setiap kontak meninggalkan jejak, termasuk aktivitas di komputer."
      },
      {
        question: "Manakah yang BUKAN termasuk bukti digital?",
        options: [
          "Catatan login di server (log)",
          "Email phishing beserta header pengirimnya",
          "Kunci pintu besi ruang server yang bengkok"
        ],
        answerIndex: 2,
        explanation: "Kunci pintu besi adalah bukti fisik, sedangkan log dan email adalah bukti digital."
      }
    ],
    sources: [
      "EC-Council CHFI Module 01: Computer Forensics in Today's World",
      "NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response (Section 2)"
    ]
  },
  {
    day: 2,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "CHFI Mod 01-02: Digital Evidence & ACPO Principles",
    title: "Mengenal Bukti Digital & 4 Prinsip Emas ACPO",
    estimatedMinutes: 35,
    summary: "Memahami aturan paling mendasar sebelum menyentuh barang bukti: kenapa satu klik sembarangan bisa menggugurkan bukti di pengadilan.",
    analogy: "Jika ada surat ancaman di atas meja TKP, detektif tidak membacanya dengan tangan telanjang lalu melipatnya masuk saku. Ia memakai sarung tangan, memotret posisi surat, dan memasukkannya ke plastik bukti bersegel. Di komputer, mengklik ganda file atau menyalakan laptop barang bukti secara normal sama seperti memegang surat itu tanpa sarung tangan: tanggal 'Last Accessed' dan file sementara langsung berubah!",
    sections: [
      {
        heading: "1. Mengapa Bukti Digital Sangat Rapuh?",
        paragraphs: [
          "Di sistem operasi modern (Windows, macOS, Linux), bahkan sekadar menyalakan komputer atau membuka folder sudah menulis ratusan file baru (log boot, cache thumbnail, file sementara).",
          "Karena itu investigator hampir selalu bekerja pada salinan (kloning/image), bukan pada disk asli milik korban atau tersangka."
        ]
      },
      {
        heading: "2. Empat Prinsip ACPO (Standar Internasional)",
        paragraphs: [
          "ACPO (Association of Chief Police Officers, Inggris) merumuskan 4 prinsip yang diadopsi luas di kurikulum CHFI dan laboratorium forensik seluruh dunia:"
        ],
        bullets: [
          "Prinsip 1: Tidak ada tindakan apa pun oleh investigator yang boleh mengubah data pada perangkat asli yang kelak dijadikan bukti.",
          "Prinsip 2: Jika terpaksa mengakses data asli (misalnya server hidup yang tidak boleh dimatikan), orang yang melakukannya harus kompeten dan mampu menjelaskan dampak tindakannya di pengadilan.",
          "Prinsip 3: Seluruh proses harus dicatat rapi (audit trail) sehingga investigator independen lain dapat mengulang langkah yang sama dan mendapat hasil yang sama.",
          "Prinsip 4: Orang yang memimpin investigasi bertanggung jawab memastikan hukum dan ketiga prinsip di atas dipatuhi."
        ]
      }
    ],
    glossary: [
      { term: "ACPO Principles", def: "Empat aturan dasar penanganan bukti digital agar integritasnya tetap diterima secara hukum." },
      { term: "Audit Trail", def: "Catatan kronologis setiap langkah, alat, dan waktu saat memeriksa barang bukti." },
      { term: "Evidence Integrity", def: "Jaminan bahwa isi bukti tidak berkurang, tidak bertambah, dan tidak dimodifikasi sejak disita." }
    ],
    practice: {
      title: "Latihan Pemula Hari 2",
      steps: [
        "Buka salah satu folder dokumen di komputermu (file biasa milikmu sendiri), lalu klik kanan -> Properties.",
        "Perhatikan ada 3 tanggal berbeda: Created (dibuat), Modified (isi diubah), dan Accessed (terakhir dibuka).",
        "Bayangkan jika laptop itu milik tersangka dan kamu langsung membuka 10 file di dalamnya tanpa penyalinan: tanggal Accessed berubah semua, dan pengacara lawan bisa menuduh kamulah yang mengutak-atik bukti."
      ]
    },
    checklist: [
      "Saya hafal inti dari 4 Prinsip ACPO dengan bahasa saya sendiri.",
      "Saya paham kenapa kita harus menganalisis salinan bukti, bukan perangkat asli.",
      "Saya tahu bedanya tanggal Created, Modified, dan Accessed pada file."
    ],
    quiz: [
      {
        question: "Prinsip ke-1 ACPO melarang tindakan yang...",
        options: [
          "Mengubah data pada perangkat penyimpanan atau bukti asli",
          "Membuat catatan tertulis saat investigasi",
          "Menggunakan komputer lain saat bekerja"
        ],
        answerIndex: 0,
        explanation: "Prinsip 1 ACPO menegaskan data asli tidak boleh diubah oleh tindakan investigator."
      },
      {
        question: "Apa tujuan Prinsip ke-3 ACPO (audit trail dan catatan lengkap)?",
        options: [
          "Agar laporan terlihat tebal dan mahal",
          "Agar pihak ketiga yang kompeten bisa mengulang proses dan memperoleh hasil yang sama",
          "Agar pelaku tidak tahu siapa investigatornya"
        ],
        answerIndex: 1,
        explanation: "Reproducibility (dapat diulang dengan hasil identik) adalah syarat ilmiah dan hukum bukti forensik."
      },
      {
        question: "Kapan Prinsip ke-2 ACPO (akses ke data asli oleh orang kompeten) biasanya terpaksa diterapkan?",
        options: [
          "Saat memeriksa flashdisk yang sudah dicabut dan mati",
          "Saat mengambil data dari sistem yang sedang menyala (live system) karena tidak bisa langsung dimatikan",
          "Saat menulis laporan akhir di kantor"
        ],
        answerIndex: 1,
        explanation: "Pada sistem hidup (live system), mengambil RAM atau koneksi aktif pasti menyentuh sistem berjalan, sehingga butuh operator yang paham dampaknya."
      }
    ],
    sources: [
      "ACPO Good Practice Guide for Digital Evidence (Principles 1-4)",
      "EC-Council CHFI Module 02: Computer Forensics Investigation Process"
    ]
  },
  {
    day: 3,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "CHFI Mod 04: Validation & Hashing",
    title: "Sidik Jari File: Mengenal Hash (MD5, SHA-1, SHA-256)",
    estimatedMinutes: 35,
    summary: "Cara membuktikan secara matematis bahwa file salinan 100% identik dengan file asli menggunakan fungsi hash, plus Lab Hash langsung di browser.",
    analogy: "Hash ibarat mesin pembuat sidik jari unik. Masukkan satu buku tebal ke mesin itu, keluarlah kode pendek sepanjang 64 karakter. Jika kamu mengubah satu titik saja menjadi koma di halaman 300, kode 64 karakter itu berubah drastis seluruhnya! Dengan membandingkan kode sebelum dan sesudah disalin, hakim bisa yakin salinan tidak disentuh sama sekali.",
    sections: [
      {
        heading: "1. Apa Itu Cryptographic Hash?",
        paragraphs: [
          "Hash adalah algoritma matematika satu arah yang mengubah ukuran file apa pun (1 KB atau 1 TB) menjadi deretan karakter dengan panjang tetap.",
          "Satu arah artinya dari nilai hash kamu TIDAK bisa mengembalikan file aslinya."
        ],
        bullets: [
          "MD5 (128-bit, 32 karakter hex): sangat cepat dan masih sering dipakai sebagai pembanding cepat, tetapi secara teori sudah rentan tabrakan (collision).",
          "SHA-1 (160-bit, 40 karakter hex): lebih kuat dari MD5 namun mulai ditinggalkan untuk keamanan tinggi.",
          "SHA-256 (256-bit, 64 karakter hex): standar emas forensik modern saat ini karena peluang dua file berbeda menghasilkan hash sama nyaris nol."
        ]
      },
      {
        heading: "2. Tiga Kegunaan Hash di Digital Forensik",
        bullets: [
          "Verifikasi keutuhan bukti: hash disk asli sebelum disalin harus sama persis dengan hash hasil salinan (image).",
          "Mencari file berbahaya (Malware IoC): mencocokkan hash file mencurigakan dengan database virus global tanpa perlu mengeksekusi file tersebut.",
          "Menyaring file sistem normal (Known Good / NSRL): ribuan file bawaan Windows tidak perlu diperiksa manual karena hash-nya sudah dikenal aman."
        ]
      }
    ],
    interactiveLab: "hash",
    glossary: [
      { term: "Hash Digest", def: "Nilai kode pendek hasil perhitungan fungsi hash terhadap suatu file atau teks." },
      { term: "Avalanche Effect", def: "Perubahan 1 bit saja pada data masukan membuat hasil hash berubah total sekitar 50% atau lebih." },
      { term: "Collision", def: "Kondisi langka ketika dua data berbeda menghasilkan nilai hash yang sama." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 3",
      steps: [
        "Gunakan Simulator Hash SHA-256 di halaman ini. Coba ketik kalimat bukti, lalu ubah hanya 1 huruf kapital menjadi huruf kecil.",
        "Amati bagaimana seluruh deretan 64 karakter SHA-256 langsung berubah total (Avalanche Effect).",
        "Opsional di Windows PowerShell: jalankan perintah di bawah untuk melihat hash file sungguhan di komputermu."
      ],
      command: "Get-FileHash C:\\Windows\\notepad.exe -Algorithm SHA256"
    },
    checklist: [
      "Saya mengerti bahwa hash bukan enkripsi karena tidak bisa di-decode balik.",
      "Saya sudah mencoba langsung mengubah 1 karakter di Lab SHA-256 dan melihat efeknya.",
      "Saya paham kenapa SHA-256 lebih direkomendasikan daripada MD5 di kasus hukum."
    ],
    quiz: [
      {
        question: "Jika kamu mengganti 1 spasi di dalam dokumen berkapasitas 50 MB lalu menghitung ulang SHA-256-nya, apa yang terjadi?",
        options: [
          "Hanya 1 huruf di ujung nilai hash yang berubah",
          "Seluruh nilai hash berubah drastis dan tampak sama sekali berbeda",
          "Nilai hash tetap sama karena ukuran file hampir tidak berubah"
        ],
        answerIndex: 1,
        explanation: "Sifat Avalanche Effect membuat perubahan sekecil 1 bit mengacak seluruh output hash."
      },
      {
        question: "Manakah pernyataan yang BENAR mengenai fungsi hash forensik?",
        options: [
          "Dari nilai SHA-256 kita bisa membongkar isi dokumen aslinya",
          "Hash digunakan untuk memverifikasi integritas bahwa salinan identik dengan asli",
          "File yang lebih besar menghasilkan string SHA-256 yang lebih panjang"
        ],
        answerIndex: 1,
        explanation: "SHA-256 selalu menghasilkan panjang tetap 256 bit (64 karakter hex) dan bersifat satu arah."
      },
      {
        question: "Algoritma hash mana yang menjadi standar kuat saat ini untuk pembuktian forensik modern?",
        options: [
          "SHA-256",
          "ROT13",
          "Base64"
        ],
        answerIndex: 0,
        explanation: "Base64 adalah encoding (bukan hash) dan ROT13 adalah cipher sederhana; SHA-256 adalah standar hash kriptografis."
      }
    ],
    sources: [
      "NIST FIPS 180-4: Secure Hash Standard (SHS)",
      "EC-Council CHFI Module 04: Data Acquisition Validation"
    ]
  },
  {
    day: 4,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "CHFI Mod 02: Investigation Process & Chain of Custody",
    title: "Alur Investigasi NIST & Formulir Chain of Custody",
    estimatedMinutes: 35,
    summary: "Memahami 4 tahap proses forensik menurut NIST SP 800-86 dan cara mengisi rantai penyimpanan bukti (Chain of Custody) yang sah.",
    analogy: "Bayangkan paket barang berharga dikirim lewat kurir ke pengadilan. Di setiap pergantian tangan (dari satpam kantor ke kurir, lalu ke petugas gudang, lalu ke hakim), harus ada tanda tangan, jam serah terima, dan nomor segel. Jika ada 2 jam tanpa catatan siapa yang memegang paket itu, pengadilan bisa meragukan keaslian isinya. Itulah Chain of Custody.",
    sections: [
      {
        heading: "1. Empat Fase Proses Forensik (NIST SP 800-86)",
        bullets: [
          "Collection (Pengumpulan): mengidentifikasi sumber bukti potensial, menyita atau mengakuisisi salinan data, dan mencatat Chain of Custody.",
          "Examination (Pemeriksaan): menyaring dan mengekstrak data dari media mentah (misal memulihkan file terhapus, mengurai log) dengan metode terukur.",
          "Analysis (Analisis): menghubungkan potongan fakta untuk menjawab pertanyaan investigasi (siapa melakukan apa dan kapan).",
          "Reporting (Pelaporan): menyusun temuan secara objektif dalam bahasa yang jelas disertai bukti pendukung."
        ]
      },
      {
        heading: "2. Komponen Wajib Chain of Custody (CoC)",
        paragraphs: [
          "Setiap kali barang bukti fisik atau salinan disk berpindah tangan atau disimpan ke lemari besi, formulir CoC wajib mencatat informasi berikut:"
        ],
        bullets: [
          "Nomor Kasus & ID Barang Bukti unik (contoh: EVD-2026-001).",
          "Deskripsi fisik perangkat (merek, model, nomor seri, kapasitas).",
          "Nilai Hash (SHA-256) saat pertama kali diakuisisi.",
          "Nama & tanda tangan pihak yang menyerahkan dan yang menerima, tanggal, jam (lengkap dengan zona waktu!), serta tujuan perpindahan."
        ]
      }
    ],
    interactiveLab: "coc",
    glossary: [
      { term: "Chain of Custody", def: "Dokumen kronologis yang mencatat siapa saja yang memegang, memindahkan, dan mengakses barang bukti sejak ditemukan hingga sidang." },
      { term: "NIST SP 800-86", def: "Panduan resmi National Institute of Standards and Technology AS untuk teknik forensik dalam respons insiden." },
      { term: "Timezone Consistency", def: "Mencatat zona waktu (misal UTC+7 atau UTC) agar kejadian di berbagai log tidak salah urutan." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 4",
      steps: [
        "Gunakan Simulator Formulir Chain of Custody di bawah ini.",
        "Isi skenario penyitaan laptop kantor dan uji apakah elemen wajib forensik sudah lengkap tanpa celah waktu."
      ]
    },
    checklist: [
      "Saya hafal urutan 4 fase NIST SP 800-86: Collection, Examination, Analysis, Reporting.",
      "Saya paham mengapa zona waktu (UTC / WIB) krusial dalam catatan bukti.",
      "Saya sudah mencoba mengisi dan memvalidasi formulir Chain of Custody."
    ],
    quiz: [
      {
        question: "Urutan proses forensik menurut panduan NIST SP 800-86 yang tepat adalah:",
        options: [
          "Reporting -> Collection -> Analysis -> Examination",
          "Collection -> Examination -> Analysis -> Reporting",
          "Analysis -> Reporting -> Collection -> Examination"
        ],
        answerIndex: 1,
        explanation: "Dimulai dari mengumpulkan data (Collection), menyaring/mengekstrak (Examination), menyimpulkan hubungan fakta (Analysis), lalu melaporkan (Reporting)."
      },
      {
        question: "Mengapa seorang petugas IT yang menyerahkan laptop bukti kepada tim forensik harus mencatat jam serah terima?",
        options: [
          "Untuk menghitung uang lembur petugas",
          "Untuk memastikan tidak ada celah waktu tak bertuan dalam Chain of Custody",
          "Karena sistem operasi tidak punya jam internal"
        ],
        answerIndex: 1,
        explanation: "Celah waktu tanpa catatan pemilik tanggung jawab melemahkan keabsahan bukti."
      },
      {
        question: "Di tahap mana investigator menghubungkan potongan log login dan file yang dikirim untuk menjawab 'siapa pelaku'?",
        options: [
          "Collection",
          "Analysis",
          "Reporting"
        ],
        answerIndex: 1,
        explanation: "Tahap Analysis berfokus pada korelasi temuan untuk menjawab pertanyaan siapa, apa, kapan, di mana, dan bagaimana."
      }
    ],
    sources: [
      "NIST SP 800-86: Section 3 - Forensic Process",
      "EC-Council CHFI Module 02: Seizure and Chain of Custody"
    ]
  },
  {
    day: 5,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "CHFI Mod 04: Order of Volatility (RFC 3227)",
    title: "Order of Volatility: Mana Bukti yang Paling Cepat Hilang?",
    estimatedMinutes: 30,
    summary: "Belajar menentukan prioritas pengambilan bukti dari yang paling cepat lenyap saat listrik mati (RAM) hingga yang paling awet (hard disk/backup).",
    analogy: "Bayangkan dapur sedang mengalami kebocoran dan banjir kecil: asap dan bau masakan di udara akan hilang dalam hitungan detik jika jendela dibuka, genangan air di meja cepat mengering, sedangkan noda di buku resep tetap ada sampai besok. Di komputer, isi RAM dan koneksi jaringan aktif langsung lenyap begitu kamu mencabut kabel listrik!",
    sections: [
      {
        heading: "1. Apa Itu Volatility (Sifat Mudah Lenyap)?",
        paragraphs: [
          "Data volatile adalah data yang butuh listrik atau sistem berjalan untuk bertahan; begitu komputer dimatikan (power off), datanya hilang seketika.",
          "Data non-volatile (persisten) tetap tersimpan meski listrik dicabut, seperti SSD, hard disk, flashdisk, dan pita cadangan (backup)."
        ]
      },
      {
        heading: "2. Urutan Prioritas Pengambilan Bukti (RFC 3227)",
        paragraphs: [
          "Standar IETF RFC 3227 mengurutkan prioritas pengumpulan dari yang paling cepat hilang ke yang paling stabil:"
        ],
        bullets: [
          "1. Register & Cache CPU (nanodetik, berubah terus-menerus).",
          "2. Tabel routing, ARP cache, tabel proses, dan seluruh isi RAM (memori utama).",
          "3. File sistem sementara (temporary files / swap).",
          "4. Hard disk / SSD (media penyimpanan tetap).",
          "5. Log jarak jauh (remote logging / SIEM) dan konfigurasi jaringan.",
          "6. Media fisik arsip / backup tape (paling tahan lama)."
        ]
      },
      {
        heading: "3. Dilema Pemula: Cabut Listrik atau Biarkan Hidup?",
        paragraphs: [
          "Dulu orang sering diajarkan langsung mencabut colokan listrik. Sekarang di era malware tanpa file (fileless malware) dan enkripsi disk penuh (BitLocker), mencabut listrik justru menghilangkan RAM dan kunci enkripsi selamanya! Maka keputusan cabut kabel vs ambil RAM dulu bergantung pada konteks insiden."
        ]
      }
    ],
    glossary: [
      { term: "Volatile Data", def: "Data sementara yang hilang saat daya listrik diputus (contoh: RAM, koneksi jaringan aktif)." },
      { term: "Non-Volatile Data", def: "Data persisten yang bertahan walau komputer mati (contoh: SSD, HDD, DVD)." },
      { term: "RFC 3227", def: "Dokumen standar internet berisi panduan pengumpulan dan pengarsipan bukti insiden keamanan." }
    ],
    practice: {
      title: "Latihan Pemula Hari 5",
      steps: [
        "Buat daftar 5 barang di komputermu dan urutkan mana yang harus diamankan lebih dulu jika komputer sedang berjalan saat insiden terjadi: (A) Flashdisk di meja, (B) Isi RAM, (C) Hard disk internal, (D) Koneksi jaringan yang sedang tersambung, (E) Backup mingguan di lemari.",
        "Bandingkan jawabanmu dengan urutan RFC 3227 di atas."
      ]
    },
    checklist: [
      "Saya bisa membedakan data volatile dan non-volatile.",
      "Saya hafal logika urutan RFC 3227: ambil yang paling cepat hilang lebih dulu.",
      "Saya tahu alasan kenapa mencabut listrik langsung bisa merugikan jika disk terenkripsi BitLocker."
    ],
    quiz: [
      {
        question: "Manakah di antara berikut ini yang memiliki tingkat volatility paling TINGGI (paling cepat hilang)?",
        options: [
          "Data di dalam hard disk eksternal",
          "Isi memori RAM dan daftar proses aktif",
          "Arsip backup bulan lalu di lemari"
        ],
        answerIndex: 1,
        explanation: "RAM dan proses aktif langsung hilang ketika daya listrik terputus."
      },
      {
        question: "Jika sebuah laptop tersangka sedang menyala, layar terbuka, dan menggunakan enkripsi disk penuh, apa bahaya langsung mencabut baterai/listriknya?",
        options: [
          "Kunci enkripsi di RAM dan proses aktif langsung hilang, sehingga disk terkunci rapat",
          "Hash SHA-256 pada hard disk akan berubah warna",
          "File sistem EXT4 berubah menjadi NTFS"
        ],
        answerIndex: 0,
        explanation: "Pada disk terenkripsi (BitLocker/FileVault), kunci dekripsi sering berada di RAM selama sistem menyala."
      },
      {
        question: "Dokumen standar yang menjadi acuan klasik Order of Volatility di CHFI adalah:",
        options: [
          "RFC 3227",
          "HTML 5",
          "MP3 Standard"
        ],
        answerIndex: 0,
        explanation: "RFC 3227 (Guidelines for Evidence Collection and Archiving) mendefinisikan urutan volatilitas bukti."
      }
    ],
    sources: [
      "IETF RFC 3227: Guidelines for Evidence Collection and Archiving",
      "EC-Council CHFI Module 04: Order of Volatility"
    ]
  },
  {
    day: 6,
    phase: "Fase 1: Fondasi & Bukti Digital",
    chfiModule: "Review Fase 1 & Studi Kasus Insiden",
    title: "Review Fase 1: 15 Menit Pertama Saat Laptop Diduga Diretas",
    estimatedMinutes: 35,
    summary: "Menggabungkan semua pelajaran Hari 1 sampai 5 ke dalam skenario nyata langkah awal seorang pemula saat dipanggil menangani kasus.",
    analogy: "Seperti latihan pertolongan pertama (P3K) sebelum turun ke lapangan: kamu belum membedah pasien (analisis disk mendalam), tetapi kamu memastikan pasien tidak makin terluka, mencatat kondisi awal, dan menyerahkan bukti secara sah.",
    sections: [
      {
        heading: "Skenario Kasus Mini",
        paragraphs: [
          "Pukul 09.15 WIB, staf keuangan melapor: 'Laptop saya barusan muncul jendela aneh lalu ada file kontrak yang hilang, sekarang laptopnya masih menyala!' Kamu diminta membantu."
        ],
        bullets: [
          "Langkah 1 (Jangan Panik & Jangan Klik Sembarangan): Minta staf melepaskan tangan dari mouse/keyboard. Catat jam laporan dalam WIB/UTC+7.",
          "Langkah 2 (Foto & Isolasi Jaringan): Foto layar apa adanya dengan kamera/ponsel kerja. Jika malware masih menyebar lewat jaringan, cabut kabel LAN atau matikan Wi-Fi (jangan matikan laptop!).",
          "Langkah 3 (Pikirkan Volatility - Hari 5): Karena laptop menyala, amankan data volatile dulu (isi RAM, koneksi jaringan aktif) jika sudah dibekali alat live acquisition yang aman.",
          "Langkah 4 (Identifikasi & CoC - Hari 4): Catat serial number laptop, isi formulir Chain of Custody sebelum memindahkan perangkat.",
          "Langkah 5 (Hashing & Salinan - Hari 2 & 3): Semua pemeriksaan lanjutan dilakukan di salinan bukti dengan verifikasi SHA-256."
        ]
      }
    ],
    glossary: [
      { term: "First Responder", def: "Orang pertama di lokasi insiden yang bertugas mengamankan kondisi awal dan mencegah kerusakan bukti." },
      { term: "Network Isolation", def: "Memutus sambungan internet/LAN perangkat terinfeksi agar serangan berhenti menyebar sambil tetap menjaga RAM hidup." }
    ],
    practice: {
      title: "Latihan Refleksi Fase 1",
      steps: [
        "Tutup materi di atas sebentar, lalu tulis ulang di Catatan Pribadi di bawah: 5 langkah yang akan kamu lakukan jika teman sekantor bilang laptopnya diretas dan masih menyala.",
        "Pastikan kamu menyebut minimal 3 istilah ini dalam catatanmu: ACPO, Order of Volatility, dan SHA-256."
      ]
    },
    checklist: [
      "Saya siap menjelaskan alur penanganan awal insiden ke orang awam dengan jelas.",
      "Saya menyelesaikan seluruh kuis Fase 1 dengan pemahaman penuh."
    ],
    quiz: [
      {
        question: "Saat tiba di meja komputer korban ransomware yang masih menyala dan terhubung ke jaringan kantor, tindakan isolasi terbaik yang menjaga isi RAM adalah:",
        options: [
          "Menekan tombol power 10 detik agar komputer mati mendadak",
          "Memutus koneksi jaringan (cabut kabel LAN/matikan Wi-Fi) sambil membiarkan mesin menyala untuk akuisisi memori",
          "Menjalankan pembersih antivirus bawaan dan menghapus file temp"
        ],
        answerIndex: 1,
        explanation: "Memutus jaringan menghentikan penyebaran/kontrol penyerang tanpa menghancurkan bukti volatile di RAM."
      },
      {
        question: "Mengapa foto layar awal dengan kamera eksternal berguna sebelum menyentuh keyboard?",
        options: [
          "Sebagai dokumentasi visual kondisi sistem sebelum tindakan apa pun dilakukan",
          "Untuk menggantikan fungsi hash SHA-256",
          "Supaya tidak perlu mengisi Chain of Custody"
        ],
        answerIndex: 0,
        explanation: "Foto kondisi awal mendukung catatan audit trail (ACPO Prinsip 3) dan merekam jendela error/pesan tebusan."
      },
      {
        question: "Gabungan 4 langkah utama NIST SP 800-86 berakhir pada fase:",
        options: [
          "Collection",
          "Reporting",
          "Hashing"
        ],
        answerIndex: 1,
        explanation: "Tahap akhir dari investigasi adalah menyusun laporan yang jelas dan objektif (Reporting)."
      }
    ],
    sources: [
      "NIST SP 800-86 & EC-Council CHFI Module 01-04 Synthesis",
      "SANS Incident Handler's Handbook"
    ]
  },
  {
    day: 7,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "CHFI Mod 03: Understanding Hard Disks",
    title: "Membedah Hard Disk & SSD dari Nol: Bit, Sector, Cluster, Slack Space",
    estimatedMinutes: 40,
    summary: "Memahami bagaimana data sebenarnya disimpan sebagai angka 0 dan 1 di dalam media penyimpanan, dan di mana 'sisa file lama' bersembunyi.",
    analogy: "Bayangkan hard disk seperti hotel besar yang punya ribuan kamar berukuran tetap (misal tiap kamar hanya boleh diisi satu penyewa, disebut Cluster). Kalau seorang tamu hanya membawa 1 koper kecil (file 1 KB) ke dalam kamar berkapasitas 4 KB, sisa ruang 3 KB di kamar itu kosong tidak terpakai oleh tamu lain. Kadang catatan tamu sebelumnya masih tertinggal di laci ruang sisa itu! Di forensik, ruang sisa itu disebut Slack Space.",
    sections: [
      {
        heading: "1. Hierarki Penyimpanan Data Paling Dasar",
        bullets: [
          "Bit: unit terkecil, nilainya cuma 0 atau 1.",
          "Byte: 8 bit (cukup untuk mewakili 1 huruf seperti 'A').",
          "Sector: unit fisik terkecil pada disk, umumnya berukuran 512 byte atau 4096 byte (4 KB).",
          "Cluster: gabungan beberapa sector (misalnya 8 sector = 4096 byte) yang menjadi unit alokasi terkecil sistem file."
        ]
      },
      {
        heading: "2. Tempat Rahasia Favorit Investigator Forensik",
        bullets: [
          "File Slack (Slack Space): ruang sisa di ujung cluster terakhir sebuah file karena ukuran file jarang pas kelipatan 4096 byte.",
          "Unallocated Space: area disk yang ditandai 'kosong' oleh sistem operasi (bisa karena belum dipakai atau berisi bekas file yang baru dihapus).",
          "Catatan Penting SSD: pada SSD modern terdapat fitur TRIM yang otomatis membersihkan block kosong lebih cepat dibanding HDD lama, sehingga kecepatan akuisisi sangat menentukan."
        ]
      }
    ],
    glossary: [
      { term: "Sector", def: "Satuan blok fisik terkecil di media penyimpanan (biasanya 512 byte atau 4 KB)." },
      { term: "Cluster", def: "Kelompok sector yang dikelola oleh file system untuk menyimpan file." },
      { term: "Slack Space", def: "Sisa ruang tidak terpakai pada cluster terakhir sebuah file yang berpotensi menyimpan sisa data lama." },
      { term: "Unallocated Space", def: "Ruang kosong yang tidak dialokasikan ke file aktif mana pun, tempat file terhapus sering ditemukan." }
    ],
    practice: {
      title: "Latihan Pemula Hari 7",
      steps: [
        "Buat sebuah file teks kecil di Desktop berisi kata 'Halo' saja (4 byte), lalu klik kanan -> Properties.",
        "Bandingkan angka 'Size' (4 bytes) dengan 'Size on disk' (biasanya 4.096 bytes / 4 KB).",
        "Selisih 4.092 bytes itulah contoh nyata ukuran Cluster dan Slack Space di komputermu sendiri!"
      ]
    },
    checklist: [
      "Saya paham beda Bit, Byte, Sector, dan Cluster.",
      "Saya bisa menjelaskan perbedaan 'Size' dan 'Size on disk' dengan contoh file 4 byte.",
      "Saya mengerti apa itu Unallocated Space dan Slack Space."
    ],
    quiz: [
      {
        question: "Jika satu Cluster berukuran 4.096 byte dan kamu menyimpan file berukuran 1.000 byte, berapa ukuran sisa Slack Space dalam cluster tersebut?",
        options: [
          "3.096 byte",
          "1.000 byte",
          "0 byte"
        ],
        answerIndex: 0,
        explanation: "4.096 - 1.000 = 3.096 byte sisa ruang yang tidak bisa dipakai file lain."
      },
      {
        question: "Di area mana investigator biasanya menemukan potongan file yang baru saja dihapus oleh user?",
        options: [
          "Di BIOS ROM",
          "Di Unallocated Space",
          "Di kabel SATA"
        ],
        answerIndex: 1,
        explanation: "Saat file dihapus, ruang cluster-nya ditandai sebagai Unallocated Space sebelum tertimpa data baru."
      },
      {
        question: "Mengapa pemulihan file terhapus di SSD modern lebih menantang dibanding hard disk mekanis (HDD) lama?",
        options: [
          "Karena fitur TRIM pada SSD membersihkan blok yang ditandai kosong secara berkala",
          "Karena SSD tidak menggunakan bit 0 dan 1",
          "Karena SSD tidak punya kapasitas tetap"
        ],
        answerIndex: 0,
        explanation: "Perintah TRIM mengosongkan sel flash yang tidak terpakai agar performa tulis SSD tetap cepat, sehingga data bekas terhapus cepat hilang."
      }
    ],
    sources: [
      "Brian Carrier: File System Forensic Analysis (Chapter 2-3)",
      "EC-Council CHFI Module 03: Understanding Hard Disks and File Systems"
    ]
  },
  {
    day: 8,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "CHFI Mod 03: Partitioning (MBR vs GPT)",
    title: "MBR vs GPT & Partisi Disk: Peta Awal Sebuah Penyimpanan",
    estimatedMinutes: 30,
    summary: "Mengenal cara disk dibagi menjadi partisi (seperti drive C: dan D:) menggunakan tabel partisi MBR dan GPT.",
    analogy: "Jika hard disk adalah sebidang tanah luas, Partisi adalah kavling rumah (Kavling C untuk sistem Windows, Kavling D untuk data). Supaya komputer tahu di mana batas Kavling C dan Kavling D saat baru dinyalakan, di bagian paling depan tanah itu dipasang papan peta bernama Tabel Partisi (MBR atau GPT).",
    sections: [
      {
        heading: "1. Mengapa Investigator Memeriksa Tabel Partisi?",
        paragraphs: [
          "Kadang pelaku sengaja menghapus entri partisi atau menyembunyikan partisi rahasia agar tidak terlihat di Windows Explorer (tampak kosong), padahal datanya utuh di dalam disk."
        ]
      },
      {
        heading: "2. Perbandingan MBR vs GPT",
        bullets: [
          "MBR (Master Boot Record): standar lama sejak 1983. Maksimal mendukung disk 2 TB dan maksimal 4 partisi primer. Disimpan di sector pertama (LBA 0).",
          "GPT (GUID Partition Table): standar modern bersama UEFI. Mendukung disk sangat besar (>2 TB, hingga zettabyte), hingga 128 partisi secara default di Windows, serta menyimpan salinan cadangan tabel partisi di akhir disk."
        ]
      }
    ],
    glossary: [
      { term: "Partition", def: "Pembagian logis pada satu disk fisik agar terlihat sebagai volume terpisah (misal C: dan D:)." },
      { term: "MBR", def: "Master Boot Record, skema tabel partisi lama dengan batas maksimal 2 TB dan 4 partisi primer." },
      { term: "GPT", def: "GUID Partition Table, skema partisi modern yang mendukung disk >2 TB dan memiliki backup header di ujung disk." }
    ],
    practice: {
      title: "Latihan Pemula Hari 8",
      steps: [
        "Di Windows, tekan tombol Start dan ketik 'Create and format hard disk partitions' (Disk Management) atau di Linux jalankan 'lsblk' di terminal.",
        "Lihat berapa partisi yang sebenarnya ada di laptopmu. Kamu mungkin kaget melihat ada partisi EFI dan Recovery tersembunyi selain C: dan D:!"
      ]
    },
    checklist: [
      "Saya paham perbedaan fungsi partisi dengan tabel partisi (peta).",
      "Saya tahu batas utama MBR (2 TB, 4 partisi primer) dibanding GPT."
    ],
    quiz: [
      {
        question: "Apa batas kapasitas maksimal disk yang dapat ditangani oleh skema partisi MBR standar?",
        options: [
          "2 TB",
          "500 GB",
          "100 TB"
        ],
        answerIndex: 0,
        explanation: "MBR memakai pengalamatan 32-bit untuk sector 512-byte sehingga batasnya 2 TB."
      },
      {
        question: "Keunggulan forensik dari GPT dibanding MBR jika bagian awal disk rusak adalah:",
        options: [
          "GPT otomatis mengirim email ke polisi",
          "GPT menyimpan salinan cadangan tabel partisi di bagian akhir disk",
          "GPT tidak butuh file system"
        ],
        answerIndex: 1,
        explanation: "Backup GPT header di akhir disk sering menyelamatkan struktur partisi saat header awal rusak."
      },
      {
        question: "Jika pelaku menghapus partisi dari tabel partisi tanpa menimpa isinya, apakah data file di dalamnya otomatis musnah?",
        options: [
          "Ya, seluruh file langsung menjadi nol semua dalam sekejap",
          "Tidak, hanya petunjuk petanya yang hilang sedangkan isi data masih bisa dipulihkan",
          "Tergantung ukuran monitor komputer"
        ],
        answerIndex: 1,
        explanation: "Menghapus entri partisi ibarat merobek daftar isi buku; halaman isinya masih ada sampai tertimpa."
      }
    ],
    sources: [
      "EC-Council CHFI Module 03: Boot Process, MBR & GPT",
      "UEFI Specification: GUID Partition Table (GPT)"
    ]
  },
  {
    day: 9,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "CHFI Mod 03: File Systems (FAT32, NTFS, EXT4, APFS)",
    title: "Mengenal File System & Rahasia Kenapa File Terhapus Bisa Kembali",
    estimatedMinutes: 40,
    summary: "Memahami daftar isi raksasa di balik folder komputermu (MFT di NTFS, Inode di Linux) dan bagaimana penghapusan file bekerja sebenarnya.",
    analogy: "Bayangkan perpustakaan dengan 10.000 buku. Saat pustakawan ingin 'menghapus' satu buku agar raknya bisa dipakai buku baru, ia tidak membakar buku itu detik itu juga. Ia cukup mencoret nama buku itu dari Buku Katalog Induk (MFT atau Inode) dan menandai raknya 'tersedia'. Selama belum ada buku baru yang ditaruh di rak itu, buku lama masih bisa dibaca utuh!",
    sections: [
      {
        heading: "1. File System Populer yang Wajib Dikenal Pemula",
        bullets: [
          "FAT32 / exFAT: sangat sederhana, sering ada di flashdisk dan kartu memori kamera. Tidak punya fitur keamanan permission yang rumit.",
          "NTFS (New Technology File System): standar sistem Windows modern. Punya buku induk bernama $MFT (Master File Table) yang mencatat nama file, ukuran, waktu ($STANDARD_INFORMATION dan $FILE_NAME), serta lokasi cluster.",
          "EXT4: standar umum sistem Linux. Memakai struktur bernama Inode untuk menyimpan metadata dan pointer lokasi blok data.",
          "APFS: sistem file modern untuk Mac (macOS) dan iPhone/iPad (iOS) yang mendukung enkripsi dan snapshot bawaan."
        ]
      },
      {
        heading: "2. Apa yang Terjadi Saat Kamu Tekan Shift+Delete?",
        paragraphs: [
          "Meskipun kamu mengosongkan Recycle Bin, sistem operasi hanya mengubah satu penanda status di $MFT (dari 'in-use' menjadi 'deleted') dan menandai cluster-nya siap dipakai ulang. Isi file masih diam di disk sampai tertimpa (overwritten) file baru!"
        ]
      }
    ],
    glossary: [
      { term: "File System", def: "Sistem aturan yang mengatur bagaimana file diberi nama, disimpan, dan ditemukan di partisi disk." },
      { term: "$MFT (Master File Table)", def: "Basis data inti di NTFS yang menyimpan catatan untuk setiap file dan folder." },
      { term: "Inode", def: "Struktur metadata pada file system Unix/Linux (seperti EXT4) yang mencatat atribut dan lokasi blok file." }
    ],
    practice: {
      title: "Latihan Pemula Hari 9",
      steps: [
        "Cek format file system drive utama komputermu (di Windows: klik kanan Drive C: -> Properties -> lihat baris 'File system').",
        "Colokkan satu flashdisk kosong milikmu dan cek format file system-nya (biasanya FAT32 atau exFAT).",
        "Catat di kotak catatan kenapa file yang baru terhapus dari flashdisk sering masih bisa diselamatkan memakai tool forensik seperti Autopsy atau PhotoRec."
      ]
    },
    checklist: [
      "Saya paham fungsi file system (FAT32, NTFS, EXT4, APFS).",
      "Saya tahu apa itu $MFT di Windows dan Inode di Linux.",
      "Saya bisa menjelaskan ke teman kenapa Shift+Delete tidak langsung menghapus isi data secara fisik."
    ],
    quiz: [
      {
        question: "Komponen inti di file system NTFS yang berfungsi seperti buku katalog induk seluruh file adalah:",
        options: [
          "Master File Table ($MFT)",
          "MBR",
          "DHCP"
        ],
        answerIndex: 0,
        explanation: "$MFT menyimpan catatan setiap file dan folder pada volume NTFS."
      },
      {
        question: "Di sistem Linux (EXT4), struktur yang menyimpan metadata dan penunjuk blok file disebut:",
        options: [
          "Inode",
          "Registry",
          "Cluster Slack"
        ],
        answerIndex: 0,
        explanation: "Linux menggunakan Inode (Index Node) untuk menyimpan metadata file selain namanya."
      },
      {
        question: "Kapan file yang sudah dihapus permanen (Shift+Delete) benar-benar sulit atau mustahil dipulihkan?",
        options: [
          "Tepat 1 detik setelah Shift+Delete ditekan",
          "Setelah blok/cluster tempat file itu berada tertimpa (overwritten) oleh data baru atau terkena TRIM",
          "Setelah komputer di-restart satu kali"
        ],
        answerIndex: 1,
        explanation: "Penghapusan biasa hanya melepas penunjuk; isi asli hilang ketika tertimpa data baru atau dibersihkan TRIM."
      }
    ],
    sources: [
      "EC-Council CHFI Module 03: File Systems Architecture",
      "The Sleuth Kit Documentation: NTFS & EXT4 Analysis"
    ]
  },
  {
    day: 10,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "CHFI Mod 04: Data Acquisition & Duplication",
    title: "Akuisisi Data: Write Blocker, Live vs Dead, dan Format E01 vs DD",
    estimatedMinutes: 35,
    summary: "Bagaimana cara menyalin seluruh isi hard disk barang bukti bit demi bit tanpa mengubah 1 bit pun di perangkat aslinya.",
    analogy: "Menyalin file dengan 'Copy-Paste' biasa itu seperti menyalin hanya buku yang terlihat di rak perpustakaan, tidak ikut memfotokopi buku yang terselip di kolong meja (file terhapus) dan malah mengubah cap tanggal akses. Akuisisi forensik (bit-stream image) itu seperti memindai seluruh isi ruangan dengan mesin fotokopi 3D sambil memasang kaca pelindung satu arah (Write Blocker) agar tanganmu tidak bisa menyentuh apa pun di dalam.",
    sections: [
      {
        heading: "1. Peran Write Blocker",
        paragraphs: [
          "Write blocker (perangkat keras maupun perangkat lunak) mengizinkan sinyal READ (baca) masuk ke disk bukti, tetapi memblokir semua sinyal WRITE (tulis/ubah). Ini memastikan nilai hash disk asli sebelum dan sesudah akuisisi tetap 100% sama."
        ]
      },
      {
        heading: "2. Dead Acquisition vs Live Acquisition",
        bullets: [
          "Dead (Static) Acquisition: komputer dalam keadaan mati, disk dilepas, dipasang ke write blocker, lalu disalin seluruh bit-nya (bit-stream image).",
          "Live Acquisition: dilakukan saat sistem masih menyala (untuk mengambil RAM, proses berjalan, atau disk yang terenkripsi aktif)."
        ]
      },
      {
        heading: "3. Format File Forensic Image Populer",
        bullets: [
          "RAW / DD (.dd, .img, .raw): salinan murni bit demi bit tanpa kompresi dan tanpa metadata tambahan. Didukung hampir semua tool open-source.",
          "E01 (Expert Witness Format / EnCase): format standar populer yang mendukung kompresi hemat ruang, penyimpanan metadata kasus, dan hash verifikasi tertanam di dalam file."
        ]
      }
    ],
    glossary: [
      { term: "Bit-stream Image", def: "Salinan identik seluruh sector media penyimpanan termasuk area kosong dan file terhapus." },
      { term: "Write Blocker", def: "Alat/driver yang mencegah sistem operasi menulis data apa pun ke disk barang bukti." },
      { term: "E01 / RAW (dd)", def: "Format file wadah untuk menyimpan hasil duplikasi disk forensik." }
    ],
    practice: {
      title: "Latihan Pemula Hari 10",
      steps: [
        "Bandingkan dalam catatanmu: jika kamu menyalin flashdisk 32 GB berisi hanya 2 GB dokumen aktif menggunakan 'Copy-Paste' biasa vs 'Bit-stream Image (FTK Imager / dd)', apa bedanya?",
        "Tuliskan kenapa 'Copy-Paste' biasa gagal mengambil bukti file yang sudah dihapus."
      ]
    },
    checklist: [
      "Saya tahu fungsi hardware/software Write Blocker.",
      "Saya bisa membedakan Live Acquisition dan Dead Acquisition.",
      "Saya mengerti bedanya format RAW (.dd) dengan E01."
    ],
    quiz: [
      {
        question: "Apa fungsi utama Write Blocker saat menyalin hard disk barang bukti?",
        options: [
          "Mempercepat koneksi internet laptop forensik",
          "Mengizinkan pembacaan data sambil memblokir segala perintah penulisan ke disk asli",
          "Menghapus password Windows secara otomatis"
        ],
        answerIndex: 1,
        explanation: "Write blocker menjamin tidak ada 1 bit pun yang tertulis atau berubah pada media asli."
      },
      {
        question: "Format forensic image yang mendukung kompresi serta menyimpan metadata kasus dan hash di dalamnya adalah:",
        options: [
          "E01 (Expert Witness Format)",
          "JPEG",
          "MP4"
        ],
        answerIndex: 0,
        explanation: "Format E01 mendukung kompresi, metadata investigator, dan verifikasi integritas bawaan."
      },
      {
        question: "Mengapa teknik Copy-Paste biasa tidak diterima sebagai akuisisi forensik lengkap?",
        options: [
          "Karena Copy-Paste hanya menyalin file aktif yang terlihat dan melewatkan unallocated/slack space serta bisa mengubah metadata",
          "Karena Copy-Paste tidak bisa menyalin folder",
          "Karena Copy-Paste membutuhkan akses internet"
        ],
        answerIndex: 0,
        explanation: "Copy-Paste melewatkan file terhapus, slack space, dan file sistem terkunci."
      }
    ],
    sources: [
      "SWGDE Best Practices for Computer Forensic Acquisitions",
      "EC-Council CHFI Module 04: Data Acquisition and Duplication"
    ]
  },
  {
    day: 11,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "CHFI Mod 03 & 05: File Signatures & Carving",
    title: "Magic Bytes (File Signature) & Seni Memulihkan File Tanpa Nama",
    estimatedMinutes: 35,
    summary: "Mengenal tanda pengenal asli di dalam isi file (hex header) agar kita tidak tertipu oleh file yang ekstensinya diganti, plus Lab Inspektor Magic Bytes.",
    analogy: "Seseorang bisa saja menempelkan label 'GULA PASIR' di luar toples berisi garam. Kalau kamu hanya membaca labelnya (ekstensi .txt atau .jpg), kamu akan tertipu! Investigator forensik mencicipi butir pertama di dalam toplesnya (byte awal file, disebut Magic Bytes). Meski namanya diganti menjadi rahasia.txt, jika byte pertamanya berbunyi FF D8 FF, isinya tetap gambar JPEG!",
    sections: [
      {
        heading: "1. Apa Itu Magic Bytes (File Signature)?",
        paragraphs: [
          "Ekstensi file (.jpg, .pdf, .exe) hanyalah teks di akhir nama file yang bisa diganti siapa saja dalam 2 detik. Sistem atau program forensik memeriksa beberapa byte pertama (Header) dan terkadang byte terakhir (Footer/Trailer) dalam format Heksadesimal (Hex)."
        ],
        bullets: [
          "JPEG (.jpg): diawali FF D8 FF dan diakhiri FF D9.",
          "PNG (.png): diawali 89 50 4E 47 0D 0A 1A 0A (ada tulisan 'PNG' di ASCII!).",
          "PDF (.pdf): diawali 25 50 44 46 (artinya '%PDF').",
          "ZIP / DOCX / XLSX (.zip/.docx): diawali 50 4B 03 04 ('PK', inisial pencipta PKZIP).",
          "Windows Executable (.exe/.dll): diawali 4D 5A ('MZ', inisial Mark Zbikowski)."
        ]
      },
      {
        heading: "2. Hubungannya dengan File Carving",
        paragraphs: [
          "Ketika informasi nama file di $MFT sudah hilang total, software forensik (seperti Scalpel, Foremost, atau Autopsy) tetap bisa memotong dan menyelamatkan file dari ruang kosong dengan cara mencari pasangan Header hingga Footer-nya. Teknik inilah yang disebut File Carving."
        ]
      }
    ],
    interactiveLab: "magic",
    glossary: [
      { term: "Magic Bytes / File Signature", def: "Deretan byte khas di awal (header) atau akhir (footer) file yang menandai format asli file tersebut." },
      { term: "Extension Spoofing", def: "Trik mengganti ekstensi nama file (misal .exe diubah jadi .pdf) untuk mengelabui korban." },
      { term: "File Carving", def: "Teknik memulihkan file dari disk mentah berdasarkan pola header dan footer tanpa bergantung pada file system." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 11",
      steps: [
        "Gunakan Lab Inspektor Magic Bytes di bawah ini.",
        "Uji beberapa sampel file mencurigakan yang namanya disamarkan, atau pilih file kecil apa pun dari komputermu (diproses 100% lokal di browser) untuk melihat header hex aslinya!"
      ]
    },
    checklist: [
      "Saya hafal minimal 3 signature terkenal: JPEG (FF D8 FF), PDF (%PDF / 25 50 44 46), dan EXE (MZ / 4D 5A).",
      "Saya sudah mencoba Lab Inspektor Magic Bytes.",
      "Saya paham bagaimana File Carving bekerja saat nama file sudah hilang."
    ],
    quiz: [
      {
        question: "Kamu menemukan file bernama 'catatan_belanja.txt', tetapi saat dicek byte pertamanya adalah 4D 5A (MZ). File apa itu sebenarnya?",
        options: [
          "File gambar PNG",
          "File program eksekusi Windows (.exe atau .dll) yang ekstensinya disamarkan",
          "File teks biasa dari Notepad"
        ],
        answerIndex: 1,
        explanation: "4D 5A ('MZ') adalah file signature standar untuk file PE/Executable Windows."
      },
      {
        question: "Teknik memulihkan gambar dari ruang kosong (unallocated space) hanya dengan mencocokkan byte awal FF D8 FF hingga byte akhir FF D9 disebut:",
        options: [
          "File Carving",
          "Network Sniffing",
          "Write Blocking"
        ],
        answerIndex: 0,
        explanation: "File Carving mengekstrak file berdasarkan signature header dan footer tanpa bantuan tabel file system."
      },
      {
        question: "Mengapa file dokumen Word (.docx) memiliki magic bytes awal 50 4B 03 04 sama seperti file .zip?",
        options: [
          "Karena secara struktur format .docx modern adalah arsip terkompresi berbasis ZIP",
          "Karena Word selalu terkena virus",
          "Karena semua file Office tidak punya header"
        ],
        answerIndex: 0,
        explanation: "Format Office Open XML (.docx, .xlsx, .pptx) memang dikemas sebagai kontainer ZIP."
      }
    ],
    sources: [
      "EC-Council CHFI Module 03 & 05: File Signatures & Carving",
      "Gary Kessler's File Signatures Table"
    ]
  },
  {
    day: 12,
    phase: "Fase 2: Disk, File System & Akuisisi",
    chfiModule: "Review Fase 2 & Eksperimen Praktis Aman",
    title: "Review Fase 2: Menyambung Struktur Disk, File System, dan Magic Bytes",
    estimatedMinutes: 35,
    summary: "Mengikat pemahaman disk fisik, partisi, file system, forensic image, dan signature file dalam satu gambar besar yang utuh.",
    analogy: "Sekarang kamu sudah bisa membaca 'anatomi' tempat penyimpanan data dari lapisan paling luar ke paling dalam: Disk Fisik -> Tabel Partisi (MBR/GPT) -> File System ($MFT/Inode) -> Cluster & Slack Space -> Magic Bytes di awal setiap file.",
    sections: [
      {
        heading: "Peta Lapisan Penyimpanan (Dari Luar ke Dalam)",
        bullets: [
          "Lapisan 1 (Media Fisik): HDD/SSD yang terdiri dari jutaan sector. Diamankan memakai Write Blocker dan disalin menjadi .dd atau .E01 lalu diverifikasi SHA-256.",
          "Lapisan 2 (Partisi): MBR atau GPT membagi disk menjadi volume logis seperti C: dan D:.",
          "Lapisan 3 (File System): NTFS ($MFT) atau EXT4 (Inode) mencatat nama, waktu, dan lokasi cluster.",
          "Lapisan 4 (Konten Mentah): Byte di dalam cluster, termasuk slack space dan file carving berbasis Magic Bytes."
        ]
      },
      {
        heading: "Eksperimen Aman di Rumah",
        paragraphs: [
          "Jika nanti kamu ingin melihat isi disk image latihan secara visual tanpa biaya, tool gratis yang paling populer dipakai di kelas DFIR dan CHFI pemula adalah Autopsy (berbasis The Sleuth Kit) dan FTK Imager."
        ]
      }
    ],
    glossary: [
      { term: "The Sleuth Kit (TSK)", def: "Kumpulan pustaka dan perintah open-source karya Brian Carrier untuk memeriksa disk image secara forensik." },
      { term: "Autopsy", def: "Aplikasi forensik digital gratis dengan tampilan grafis di atas The Sleuth Kit, sangat ramah untuk pemula." }
    ],
    practice: {
      title: "Latihan Review Fase 2",
      steps: [
        "Tanpa melihat tabel di atas, tulis di catatanmu urutan 4 lapisan penyimpanan dari paling luar hingga konten file.",
        "Uji dirimu: apa yang harus dilakukan jika kamu menemukan file .jpg yang tidak mau dibuka oleh viewer foto?",
        "Jawabannya: cek Magic Bytes-nya untuk memastikan apakah itu file korup atau justru file berformat lain yang diganti ekstensinya."
      ]
    },
    checklist: [
      "Saya paham hubungan antara disk fisik, MBR/GPT, NTFS/EXT4, cluster, dan magic bytes.",
      "Saya tahu tool pemula seperti FTK Imager dan Autopsy untuk praktik lanjutan nanti."
    ],
    quiz: [
      {
        question: "Jika kamu ingin membuat salinan bit-stream image dari sebuah flashdisk untuk latihan di rumah secara gratis, tool yang umum dipakai adalah:",
        options: [
          "FTK Imager atau perintah dd di Linux",
          "Microsoft Paint",
          "WinRAR biasa"
        ],
        answerIndex: 0,
        explanation: "FTK Imager (Windows) dan dd/dc3dd (Linux) membuat forensic image beserta verifikasi hash."
      },
      {
        question: "Lapisan mana yang berfungsi memetakan nomor sector menjadi folder dan nama file yang bisa kita klik?",
        options: [
          "File System (seperti NTFS atau EXT4)",
          "Kabel daya komputer",
          "Write Blocker"
        ],
        answerIndex: 0,
        explanation: "File system mengatur struktur direktori, nama, metadata, dan peta cluster."
      },
      {
        question: "Jika struktur $MFT di partisi NTFS rusak parah, teknik apa yang masih bisa menyelamatkan file foto dari raw image?",
        options: [
          "File Carving berdasarkan Magic Bytes header/footer",
          "Mengganti wallpaper desktop",
          "Menjalankan defragmentasi disk"
        ],
        answerIndex: 0,
        explanation: "Defragmentasi justru merusak bukti; File Carving membaca byte mentah untuk mencari pola header dan footer."
      }
    ],
    sources: [
      "EC-Council CHFI Module 03-04 Review",
      "Autopsy Digital Forensics Documentation"
    ]
  },
  {
    day: 13,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "CHFI Mod 06: Windows Forensics (Registry)",
    title: "Windows Forensics Bagian 1: Membaca 'Buku Rahasia' Windows Registry",
    estimatedMinutes: 40,
    summary: "Memahami apa itu Windows Registry dan jejak berharga di dalamnya: riwayat flashdisk USB yang pernah dicolok, program yang dijalankan, dan akun user.",
    analogy: "Jika Windows adalah sebuah gedung perkantoran besar, Windows Registry adalah buku log resepsionis raksasa di lobi. Setiap kali seseorang mencolok flashdisk merek tertentu, menghubungkan Wi-Fi baru, atau memasang program, resepsionis diam-diam mencatat merek, nomor seri, dan jamnya di buku ini.",
    sections: [
      {
        heading: "1. Mengenal 5 Hive Utama di Windows Registry",
        paragraphs: [
          "Registry disimpan bukan sebagai satu file raksasa, melainkan beberapa file database bernama 'Registry Hives' (biasanya di C:\\Windows\\System32\\config\\ dan NTUSER.DAT di folder profil tiap user)."
        ],
        bullets: [
          "SAM: menyimpan daftar akun user lokal dan hash kata sandi.",
          "SYSTEM: pengaturan perangkat keras, zona waktu komputer, dan riwayat perangkat USB (USBSTOR).",
          "SOFTWARE: daftar aplikasi terpasang dan versi Windows.",
          "SECURITY: kebijakan keamanan dan audit sistem.",
          "NTUSER.DAT (tiap user): dokumen yang baru dibuka (RecentDocs), kata kunci yang pernah diketik di kotak pencarian/Run (RunMRU)."
        ]
      },
      {
        heading: "2. Jejak USB di Registry (Kasus Pencurian Data)",
        paragraphs: [
          "Di jalur SYSTEM\\CurrentControlSet\\Enum\\USBSTOR, Windows mencatat nama vendor, tipe flashdisk, dan nomor seri unik USB yang pernah dicolokkan! Berguna sekali untuk membuktikan apakah sebuah flashdisk tertentu pernah tersambung ke laptop kantor."
        ]
      }
    ],
    glossary: [
      { term: "Windows Registry", def: "Basis data hierarkis di Windows untuk menyimpan konfigurasi sistem, hardware, aplikasi, dan preferensi user." },
      { term: "Registry Hive", def: "File biner penyimpan bagian Registry di disk (SAM, SYSTEM, SOFTWARE, SECURITY, NTUSER.DAT)." },
      { term: "USBSTOR", def: "Kunci Registry di hive SYSTEM yang mencatat perangkat penyimpanan USB yang pernah tersambung." }
    ],
    practice: {
      title: "Latihan Pemula Hari 13 (Hanya Baca di Laptop Sendiri)",
      steps: [
        "Jika memakai Windows, buka Registry Editor (tekan Win+R, ketik regedit) HANYA untuk melihat, JANGAN ubah nilai apa pun!",
        "Navigasikan ke HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR.",
        "Lihat daftar nama flashdisk atau hard disk eksternal yang pernah kamu colokkan ke laptopmu sendiri."
      ]
    },
    checklist: [
      "Saya hafal fungsi dasar hive SAM, SYSTEM, SOFTWARE, dan NTUSER.DAT.",
      "Saya tahu di mana Windows mencatat riwayat perangkat USB yang pernah dicolok.",
      "Saya paham kenapa NTUSER.DAT berbeda untuk setiap akun pengguna di satu komputer."
    ],
    quiz: [
      {
        question: "Di hive Registry mana informasi zona waktu sistem dan riwayat flashdisk (USBSTOR) tersimpan?",
        options: [
          "SYSTEM",
          "NTUSER.DAT",
          "Recycle Bin"
        ],
        answerIndex: 0,
        explanation: "Hive SYSTEM menyimpan konfigurasi perangkat keras, layanan, zona waktu, dan USBSTOR."
      },
      {
        question: "Jika di satu laptop ada 2 akun pengguna (Budi dan Ani), file hive apa yang terpisah antara folder Budi dan folder Ani?",
        options: [
          "SAM",
          "NTUSER.DAT",
          "SYSTEM"
        ],
        answerIndex: 1,
        explanation: "Setiap profil pengguna memiliki file NTUSER.DAT sendiri di C:\\Users\\<NamaUser>\\."
      },
      {
        question: "Untuk apa investigator memeriksa key SAM di Windows Registry?",
        options: [
          "Melihat daftar user lokal yang ada di sistem dan waktu login terakhirnya",
          "Mempercepat kecepatan Wi-Fi",
          "Mengubah ukuran resolusi layar"
        ],
        answerIndex: 0,
        explanation: "SAM (Security Account Manager) menyimpan informasi akun lokal, grup, dan atribut login user."
      }
    ],
    sources: [
      "EC-Council CHFI Module 06: Windows Forensics",
      "SANS Windows Forensic Analysis Poster: Registry Artifacts"
    ]
  },
  {
    day: 14,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "CHFI Mod 06: Prefetch, LNK, ShellBags & Event Logs",
    title: "Windows Forensics Bagian 2: Bukti Program Dijalankan & Event Logs",
    estimatedMinutes: 40,
    summary: "Bagaimana membuktikan seseorang benar-benar menjalankan program tertentu atau membuka folder rahasia lewat artefak Prefetch, LNK, dan Event Log.",
    analogy: "Pelaku mungkin sudah menghapus file hacktool.exe dari flashdisk-nya dan mencabut flashdisk itu. Tetapi Windows diam-diam sudah membuat 'catatan percepatan startup' (Prefetch), jejak shortcut (LNK), dan catatan satpam (Event Log) bahwa program bernama hacktool.exe pernah dijalankan pukul 22.14 dengan jumlah sekian kali!",
    sections: [
      {
        heading: "1. Tiga Artefak Favorit Bukti Aktivitas Pengguna",
        bullets: [
          "Prefetch (C:\\Windows\\Prefetch\\*.pf): dibuat Windows agar program cepat dibuka lagi. Mencatat nama file .exe, berapa kali dijalankan, dan cap waktu eksekusi terakhir (hingga 8 cap waktu terbaru di Windows 10/11!).",
          "LNK Files (Shortcut): dibuat otomatis saat kamu membuka file (bahkan dari flashdisk atau folder jaringan), merekam jalur asal file dan ID volume disk asal.",
          "ShellBags: mencatat preferensi tampilan folder yang pernah dibuka user di Windows Explorer, tetap tersisa meski folder aslinya sudah dihapus!"
        ]
      },
      {
        heading: "2. Windows Event Logs (.evtx) yang Wajib Dikenal Pemula",
        paragraphs: [
          "Event Log adalah buku harian keamanan sistem (di C:\\Windows\\System32\\winevt\\Logs\\). Tiga Event ID Security yang paling sering muncul di investigasi pemula:"
        ],
        bullets: [
          "Event ID 4624: Login berhasil (Logon Success) beserta tipe logon (misal tipe 2 = langsung di keyboard, tipe 10 = Remote Desktop/RDP).",
          "Event ID 4625: Login gagal (Logon Failure). Ratusan kali dalam semenit menandakan serangan tebak password (brute force).",
          "Event ID 1102: Log Security pernah dibersihkan/dihapus (indikasi kuat pelaku mencoba menghapus jejak!)."
        ]
      }
    ],
    glossary: [
      { term: "Prefetch (.pf)", def: "File cache performa Windows yang membuktikan suatu aplikasi benar-benar pernah dijalankan." },
      { term: "LNK File", def: "File pintasan otomatis yang menyimpan jalur asli dan metadata target yang pernah dibuka user." },
      { term: "Event ID 4624 / 4625", def: "Kode catatan log keamanan Windows untuk login berhasil (4624) dan gagal (4625)." }
    ],
    practice: {
      title: "Latihan Pemula Hari 14",
      steps: [
        "Jika memakai Windows, buka aplikasi bawaan 'Event Viewer' -> Windows Logs -> Security (atau System).",
        "Lihat contoh catatan event yang muncul di komputermu sendiri. Perhatikan setiap catatan selalu memiliki: Event ID, Tanggal & Jam, Level, dan Deskripsi.",
        "Catat perbedaan bukti 'file ada di disk' vs 'file terbukti pernah dijalankan (Prefetch)'."
      ]
    },
    checklist: [
      "Saya tahu apa fungsi forensik dari file Prefetch dan LNK.",
      "Saya hafal arti Event ID 4624, 4625, dan 1102.",
      "Saya paham kenapa menghapus folder tidak langsung menghapus catatan ShellBags."
    ],
    quiz: [
      {
        question: "Artefak Windows mana yang paling kuat membuktikan bahwa program 'alat_sadapan.exe' pernah benar-benar dijalankan (bukan sekadar tersimpan)?",
        options: [
          "File Prefetch (.pf) di C:\\Windows\\Prefetch",
          "Wallpaper desktop",
          "Ukuran RAM"
        ],
        answerIndex: 0,
        explanation: "File Prefetch hanya dibuat oleh Windows ketika sebuah executable benar-benar dieksekusi."
      },
      {
        question: "Jika kamu menemukan ratusan catatan Event ID 4625 berturut-turut pada pukul 02.00 dini hari lalu disusul satu Event ID 4624, dugaan kuatnya adalah:",
        options: [
          "User biasa salah pencet keyboard sekali",
          "Serangan tebak password (brute force) yang akhirnya berhasil login",
          "Komputer sedang melakukan update Windows normal"
        ],
        answerIndex: 1,
        explanation: "Banyak kegagalan login (4625) yang diikuti sukses login (4624) adalah pola klasik serangan brute force yang berhasil."
      },
      {
        question: "Event ID 1102 di log keamanan Windows menandakan:",
        options: [
          "USB baru dipasang",
          "Audit log keamanan telah dihapus (cleared)",
          "User mencetak dokumen"
        ],
        answerIndex: 1,
        explanation: "Event ID 1102 dicatat secara otomatis tepat saat seseorang menghapus Security Event Log."
      }
    ],
    sources: [
      "EC-Council CHFI Module 06: Windows Artifacts & Event Logs",
      "Eric Zimmerman DFIR Tools & SANS Windows Forensics Guide"
    ]
  },
  {
    day: 15,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "CHFI Mod 07: Linux and Mac Forensics",
    title: "Linux & macOS Forensics untuk Pemula: Log Teks, Bash History & Plist",
    estimatedMinutes: 35,
    summary: "Mengenal cara sistem Linux dan macOS mencatat aktivitas pengguna dan server lewat file teks log yang mudah dibaca manusia.",
    analogy: "Jika Windows mencatat aktivitas di database Registry biner yang butuh alat khusus untuk membukanya, Linux mencatat hampir semuanya sebagai buku catatan teks biasa di dalam folder /var/log. Kamu bahkan bisa membacanya dengan pembaca teks biasa selama tahu nama bukunya.",
    sections: [
      {
        heading: "1. Lokasi Kunci di Forensik Linux",
        bullets: [
          "/var/log/auth.log (Ubuntu/Debian) atau /var/log/secure (RHEL/CentOS): mencatat siapa yang login lewat SSH, siapa yang memakai hak akses root (sudo), dan percobaan gagal.",
          "/var/log/syslog atau /var/log/messages: aktivitas sistem umum dan layanan yang berjalan.",
          "~/.bash_history atau ~/.zsh_history: daftar perintah terminal yang pernah diketik oleh masing-masing user.",
          "/etc/passwd dan /etc/shadow: daftar akun user yang ada di sistem Linux (berguna mengecek apakah penyerang membuat akun backdoor baru)."
        ]
      },
      {
        heading: "2. Pengenalan Singkat macOS Forensics",
        bullets: [
          "File .plist (Property List): mirip seperti Registry kecil per aplikasi di macOS.",
          "Unified Logs (.tracev3): sistem logging modern Apple untuk mencatat aktivitas sistem, jaringan, dan autentikasi.",
          "Spotlight & Quarantine Events (com.apple.LaunchServices.QuarantineEventsV2): mencatat file apa saja yang pernah diunduh dari internet beserta URL asalnya!"
        ]
      }
    ],
    glossary: [
      { term: "auth.log", def: "File log autentikasi di sistem Debian/Ubuntu yang mencatat login SSH, sudo, dan kegagalan masuk." },
      { term: ".bash_history", def: "File teks tersembunyi di direktori home user Linux yang menyimpan riwayat perintah terminal." },
      { term: ".plist", def: "Property List, format file konfigurasi terstruktur yang dipakai secara luas di macOS dan iOS." }
    ],
    practice: {
      title: "Latihan Pemula Hari 15",
      steps: [
        "Bayangkan kamu memeriksa server web Ubuntu yang diduga dibobol lewat SSH.",
        "Tulis di catatanmu 2 file paling awal yang wajib kamu periksa di Linux untuk melihat: (1) siapa yang berhasil login dari IP luar, dan (2) perintah apa yang dia ketik setelah masuk."
      ]
    },
    checklist: [
      "Saya tahu folder /var/log adalah pusat log di Linux.",
      "Saya mengerti keterbatasan .bash_history (bisa dihapus atau baru tersimpan saat sesi terminal ditutup).",
      "Saya tahu peran file .plist dan QuarantineEvents di macOS."
    ],
    quiz: [
      {
        question: "File log di server Ubuntu/Debian yang mencatat upaya login SSH (berhasil maupun gagal) dan pemakaian sudo adalah:",
        options: [
          "/var/log/auth.log",
          "/etc/hosts",
          "/tmp/wallpaper.png"
        ],
        answerIndex: 0,
        explanation: "/var/log/auth.log mencatat semua peristiwa autentikasi di Debian/Ubuntu."
      },
      {
        question: "Mengapa investigator Linux tidak boleh hanya mengandalkan .bash_history tanpa memeriksa log lain?",
        options: [
          "Karena user berpengalaman bisa menghapus, mengedit, atau menonaktifkan penyimpanan .bash_history",
          "Karena .bash_history hanya ada di Windows",
          "Karena isinya selalu terenkripsi RSA-4096"
        ],
        answerIndex: 0,
        explanation: "Penyerang bisa menjalankan 'unset HISTFILE' atau menghapus file ~/.bash_history."
      },
      {
        question: "Database di macOS yang berguna untuk melacak asal URL sebuah file yang diunduh user adalah:",
        options: [
          "QuarantineEventsV2",
          "USBSTOR",
          "NTUSER.DAT"
        ],
        answerIndex: 0,
        explanation: "QuarantineEventsV2 mencatat riwayat unduhan termasuk sumber URL dan cap waktu."
      }
    ],
    sources: [
      "EC-Council CHFI Module 07: Linux and Mac Forensics",
      "Linux Filesystem Hierarchy Standard & Apple Unified Logging Docs"
    ]
  }
];

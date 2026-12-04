window.DFIR_CURRICULUM_PART2 = [
  {
    day: 16,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "CHFI Mod 09: Memory Forensics Basics",
    title: "Mengenal Memori (RAM) Forensics & Pengenalan Volatility",
    estimatedMinutes: 35,
    summary: "Kenapa isi RAM menjadi emas bagi investigator saat menghadapi malware modern, dan bagaimana cara kerjanya dengan bahasa sederhana.",
    analogy: "Hard disk itu seperti lemari arsip kertas; RAM itu seperti meja kerja tempat semua dokumen dibuka, password sementara diketik, dan program dijalankan. Jika ada penyusup yang membakar catatannya sebelum dimasukkan ke lemari arsip (fileless malware), jejaknya tidak ada di lemari, tetapi masih terhampar di atas meja kerja (RAM) selama listrik belum dimatikan!",
    sections: [
      {
        heading: "1. Apa Saja yang Bisa Ditemukan di Memory Dump (RAM)?",
        bullets: [
          "Daftar proses yang sedang berjalan (termasuk proses tersembunyi yang coba disembunyikan rootkit).",
          "Koneksi jaringan aktif dan port terbuka pada detik akuisisi dilakukan.",
          "Perintah command-line yang sedang dijalankan, isi clipboard, hingga potongan file atau malware yang tidak pernah ditulis ke hard disk."
        ]
      },
      {
        heading: "2. Mengenal Volatility (Standar Industri Analisis RAM)",
        paragraphs: [
          "Setelah RAM disalin (misalnya dengan WinPmem, DumpIt, atau LiME di Linux menjadi file .raw/.mem), investigator menganalisisnya memakai framework gratis bernama Volatility."
        ],
        bullets: [
          "windows.pslist / psscan: melihat proses aktif dan proses yang berusaha bersembunyi.",
          "windows.netscan: melihat koneksi IP dan port saat RAM diambil.",
          "windows.cmdline: melihat argumen perintah apa yang dipakai saat menjalankan sebuah program.",
          "windows.malfind: mendeteksi kode berbahaya yang disuntikkan ke dalam proses normal (process injection)."
        ]
      }
    ],
    glossary: [
      { term: "Memory Dump", def: "File hasil penyalinan seluruh isi RAM yang sedang berjalan ke media penyimpanan eksternal." },
      { term: "Volatility", def: "Framework open-source berbasis Python paling populer untuk menganalisis memory dump Windows, Linux, dan Mac." },
      { term: "Process Injection", def: "Teknik malware menyisipkan kodenya ke dalam proses sah (seperti svchost.exe) agar tidak mencurigakan." }
    ],
    practice: {
      title: "Latihan Pemula Hari 16",
      steps: [
        "Buka Task Manager (Windows) atau jalankan 'ps aux' (Linux/Mac) di komputermu sendiri.",
        "Lihat puluhan proses yang berjalan di balik layar tanpa jendela terlihat.",
        "Bayangkan file memory dump menangkap seluruh daftar itu persis pada satu titik waktu untuk dianalisis di lab."
      ]
    },
    checklist: [
      "Saya mengerti kenapa fileless malware hanya mudah tertangkap di RAM.",
      "Saya tahu peran framework Volatility dan minimal 2 perintah dasarnya (pslist, netscan)."
    ],
    quiz: [
      {
        question: "Apa keuntungan utama menganalisis memory dump (RAM) dibanding hanya memeriksa hard disk?",
        options: [
          "RAM menyimpan proses aktif, koneksi jaringan berjalan, dan malware yang hanya hidup di memori",
          "Ukuran RAM selalu lebih besar daripada hard disk 4 TB",
          "RAM tetap utuh meski laptop dimatikan selama seminggu"
        ],
        answerIndex: 0,
        explanation: "RAM menyimpan kondisi sistem langsung saat kejadian termasuk proses, koneksi, dan kode tanpa file di disk."
      },
      {
        question: "Framework open-source populer yang digunakan dalam kurikulum CHFI untuk menganalisis memory dump adalah:",
        options: [
          "Volatility",
          "Photoshop",
          "Wireshark"
        ],
        answerIndex: 0,
        explanation: "Volatility dirancang khusus untuk ekstraksi artefak dari memory dump."
      },
      {
        question: "Plugin Volatility yang dipakai untuk memantau koneksi jaringan aktif pada saat RAM diambil adalah:",
        options: [
          "netscan",
          "malfind",
          "hashdump"
        ],
        answerIndex: 0,
        explanation: "netscan memindai struktur soket/koneksi jaringan di memori."
      }
    ],
    sources: [
      "EC-Council CHFI Module 09: Malware & Memory Forensics",
      "The Volatility Foundation Documentation (Volatility 3)"
    ]
  },
  {
    day: 17,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "CHFI Mod 05: Defeating Anti-Forensics Techniques",
    title: "Teknik Anti-Forensik: Cara Pelaku Menutupi Jejak dan Deteksinya",
    estimatedMinutes: 35,
    summary: "Mengenal trik yang dipakai pelaku untuk mengelabui investigator (menghapus aman, memalsukan jam file, menyembunyikan data di gambar) dan cara melawannya.",
    analogy: "Jika pencuri memakai sarung tangan, memutar mundur jam dinding di ruang satpam, atau menyembunyikan pesan rahasia di balik lukisan dinding, itulah Anti-Forensik. Tugas kita adalah mengenali kejanggalan antara dua catatan berbeda untuk membongkar tipuan tersebut.",
    sections: [
      {
        heading: "1. Teknik Anti-Forensik yang Sering Muncul",
        bullets: [
          "Data Wiping / Shredding: tidak sekadar Delete, melainkan menimpa blok file berkali-kali dengan angka acak atau nol agar tidak bisa di-carving.",
          "Timestomping: memalsukan tanggal Modified/Created sebuah file malware agar tampak seperti file bawaan Windows bertahun-tahun lalu.",
          "Steganografi: menyisipkan file teks atau arsip rahasia di dalam pixel file gambar atau audio biasa tanpa mengubah tampilan gambar.",
          "Log Tampering & Enkripsi Penuh: menghapus Event Log (Event ID 1102) atau mengunci folder bukti dengan password kuat."
        ]
      },
      {
        heading: "2. Cara Investigator Mendeteksi Timestomping",
        paragraphs: [
          "Di file system NTFS, sebuah file sebenarnya punya DUA set waktu di dalam $MFT: $STANDARD_INFORMATION (yang bisa dipalsukan user dengan mudah) dan $FILE_NAME (yang hanya diperbarui oleh kernel OS). Jika tanggal di Explorer menunjukkan tahun 2015 ($STANDARD_INFORMATION) tetapi di $FILE_NAME tercatat tahun 2026, hampir pasti file itu kena timestomping!"
        ]
      }
    ],
    glossary: [
      { term: "Anti-Forensics", def: "Segala metode yang sengaja dipakai untuk mempersulit, memperlambat, atau menggagalkan investigasi digital." },
      { term: "Timestomping", def: "Manipulasi cap waktu file untuk menipu penyidik mengenai kapan file dibuat atau diubah." },
      { term: "Steganografi", def: "Seni menyembunyikan pesan atau file rahasia di dalam media biasa seperti gambar atau suara." }
    ],
    practice: {
      title: "Latihan Pemula Hari 17",
      steps: [
        "Perhatikan catatan kasus ini: sebuah file 'update.exe' di C:\\Temp tertulis Created = 10 Januari 2018, tetapi pada $FILE_NAME MFT tercatat dibuat 26 November 2026.",
        "Tulis di catatanmu kesimpulan investigasi apa yang dapat diambil dari selisih dua cap waktu tersebut."
      ]
    },
    checklist: [
      "Saya paham beda menghapus biasa (Delete) dengan Data Wiping.",
      "Saya tahu bagaimana trik Timestomping dibongkar memakai atribut $MFT.",
      "Saya mengerti konsep dasar Steganografi."
    ],
    quiz: [
      {
        question: "Apa yang dimaksud dengan teknik Timestomping?",
        options: [
          "Mengubah cap waktu file (Created/Modified) agar tampak dibuat pada waktu yang berbeda",
          "Mengukur waktu lari atlet dengan stopwatch",
          "Mengompres file gambar menjadi ZIP"
        ],
        answerIndex: 0,
        explanation: "Timestomping memalsukan metadata waktu file untuk mengaburkan kronologi serangan."
      },
      {
        question: "Bagaimana cara menyembunyikan dokumen rahasia di dalam file foto liburan tanpa mengubah tampilan foto tersebut secara kasat mata?",
        options: [
          "Steganografi",
          "Write Blocking",
          "File Hashing"
        ],
        answerIndex: 0,
        explanation: "Steganografi menyisipkan data rahasia ke dalam media pembawa (carrier) seperti gambar atau audio."
      },
      {
        question: "Mengapa Data Wiping menggagalkan teknik pemulihan File Carving?",
        options: [
          "Karena data asli di cluster ditimpa langsung dengan nol atau byte acak",
          "Karena File Carving hanya bekerja pada hari kerja",
          "Karena Data Wiping mengganti kabel hard disk"
        ],
        answerIndex: 0,
        explanation: "Ketika byte asli sudah ditimpa data acak/nol, pola header dan isi file aslinya memang musnah."
      }
    ],
    sources: [
      "EC-Council CHFI Module 05: Defeating Anti-Forensics Techniques",
      "SANS DFIR: Detecting NTFS Timestomping"
    ]
  },
  {
    day: 18,
    phase: "Fase 3: Forensik OS & Anti-Forensik",
    chfiModule: "Review Fase 3: Analisis Artefak OS",
    title: "Review Fase 3: Merangkai Jejak OS Menjadi Cerita Kejadian",
    estimatedMinutes: 30,
    summary: "Berlatih menyambungkan bukti Registry USB, Prefetch, Event Log, dan RAM menjadi kronologi yang masuk akal.",
    analogy: "Satu bukti berdiri sendiri hanya memberi satu petunjuk. Baru ketika kartu akses pintu (Event Log), catatan kamera lobi (USBSTOR), dan catatan resepsionis (Prefetch) disusun sejajar menurut jamnya, cerita utuh terungkap.",
    sections: [
      {
        heading: "Latihan Mini Korelasi Bukti",
        paragraphs: [
          "Baca 4 temuan berikut dari sebuah laptop kerja yang diperiksa:"
        ],
        bullets: [
          "21:05 WIB - Event ID 4624: Login sukses akun 'budi' langsung di keyboard.",
          "21:07 WIB - Registry USBSTOR: Flashdisk SanDisk Serial 4C530001 tersambung.",
          "21:09 WIB - Prefetch: Program ROBOCOPY.EXE dijalankan 1 kali.",
          "21:14 WIB - Event ID 1102: Security log dibersihkan."
        ]
      },
      {
        heading: "Apa Hipotesis Awalnya?",
        paragraphs: [
          "Akun 'budi' masuk secara fisik pukul 21:05, mencolokkan flashdisk 2 menit kemudian, menyalin data massal memakai robocopy, lalu mencoba menghapus log keamanan 5 menit berselang. Hipotesis ini masih harus diuji apakah benar orangnya Budi atau ada pihak lain yang mengetahui password Budi."
        ]
      }
    ],
    glossary: [
      { term: "Artifact Correlation", def: "Proses mencocokkan beberapa bukti independen berdasarkan waktu dan sumber untuk memvalidasi kejadian." },
      { term: "Hypothesis Testing", def: "Menguji dugaan investigasi secara objektif terhadap fakta yang ada tanpa berprasangka." }
    ],
    practice: {
      title: "Latihan Review Fase 3",
      steps: [
        "Dalam skenario di atas, tulis di catatanmu 2 pertanyaan lanjutan yang masih harus dibuktikan sebelum menuduh Budi langsung (petunjuk: apakah ada kamera CCTV kantor pukul 21:05? Dari folder mana robocopy menyalin?)."
      ]
    },
    checklist: [
      "Saya mampu membaca korelasi waktu antara Event Log, USBSTOR, dan Prefetch.",
      "Saya ingat prinsip objektif: bukti digital membuktikan aktivitas akun/mesin, bukan langsung menghakimi orang tanpa verifikasi fisik."
    ],
    quiz: [
      {
        question: "Jika Event Log 4624 menunjukkan akun 'rani' login pukul 23:00, apa batas pembuktian digital murni dari log tersebut?",
        options: [
          "Log membuktikan kredensial akun 'rani' digunakan untuk login pada jam itu, bukan otomatis menjamin Rani sendiri yang duduk di depan layar",
          "Log pasti membuktikan Rani bersalah 100% tanpa perlu cek akses fisik",
          "Log membuktikan laptop rusak"
        ],
        answerIndex: 0,
        explanation: "Forensik yang objektif membedakan 'akun yang dipakai' vs 'orang di balik keyboard' (masih perlu bukti pendukung seperti CCTV/akses gedung)."
      },
      {
        question: "Jika ada indikasi penghapusan log (Event ID 1102), apa langkah terbaik investigator?",
        options: [
          "Berhenti menyelidiki karena tidak ada bukti tersisa",
          "Memeriksa artefak lain seperti Registry, Prefetch, LNK, dan $MFT yang tidak ikut terhapus saat Event Log dibersihkan",
          "Memformat komputer korban"
        ],
        answerIndex: 1,
        explanation: "Menghapus Event Log tidak menghapus Prefetch, LNK, USBSTOR, maupun log di server eksternal."
      },
      {
        question: "Manakah pasangan sumber bukti yang tepat untuk kasus Linux?",
        options: [
          "/var/log/auth.log dan .bash_history",
          "SAM dan USBSTOR",
          "Prefetch dan LNK"
        ],
        answerIndex: 0,
        explanation: "auth.log dan .bash_history adalah artefak Linux; SAM, USBSTOR, Prefetch, dan LNK adalah artefak Windows."
      }
    ],
    sources: [
      "EC-Council CHFI Module 06-07 Synthesis",
      "NIST SP 800-86: Correlation & Analysis"
    ]
  },
  {
    day: 19,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "CHFI Mod 08: Network Forensics Fundamentals",
    title: "Dasar Jaringan untuk Forensik: IP, Port, TCP/UDP, DNS & HTTP",
    estimatedMinutes: 35,
    summary: "Memahami bahasa dasar lalu lintas internet (alamat IP, nomor port, DNS) dari nol tanpa harus jadi teknisi jaringan senior dulu.",
    analogy: "Bayangkan mengirim surat paket antar gedung apartemen. Alamat IP adalah alamat jalan gedungnya (misal 192.168.1.10). Nomor Port adalah nomor pintu apartemen yang dituju di dalam gedung itu (Pintu 80/443 untuk layanan Web, Pintu 22 untuk remote SSH, Pintu 25 untuk Email). Sedangkan DNS adalah buku telepon yang menerjemahkan nama 'google.com' menjadi alamat IP angka.",
    sections: [
      {
        heading: "1. Lima Konsep Jaringan Paling Penting di Forensik",
        bullets: [
          "IP Address (IPv4/IPv6): identitas pengirim dan penerima di jaringan. IP Privat (192.168.x.x, 10.x.x.x) dipakai di dalam rumah/kantor; IP Publik dipakai di internet.",
          "Port Penting: 22 (SSH), 25 (SMTP Email), 53 (DNS), 80 (HTTP tidak terenkripsi), 443 (HTTPS terenkripsi), 3389 (Remote Desktop Windows/RDP).",
          "TCP vs UDP: TCP seperti panggilan telepon yang memastikan penerima mendengar setiap kalimat (3-way handshake SYN, SYN-ACK, ACK). UDP seperti mengirim kartu pos cepat tanpa konfirmasi sampai.",
          "DNS Query: hampir setiap malware atau browser harus menanyakan 'apa IP dari domain-jahat.com' ke server DNS terlebih dahulu, sehingga log DNS sangat berharga!"
        ]
      }
    ],
    glossary: [
      { term: "IP Address", def: "Alamat numerik pengenal perangkat di dalam jaringan komputer." },
      { term: "Port", def: "Saluran logis bernomor (0 sampai 65535) untuk membedakan layanan yang berbeda pada satu komputer." },
      { term: "DNS", def: "Domain Name System, sistem yang menerjemahkan nama domain ramah manusia menjadi alamat IP." }
    ],
    practice: {
      title: "Latihan Pemula Hari 19",
      steps: [
        "Buka Command Prompt / Terminal di komputermu dan ketik perintah di bawah untuk melihat apakah IP komputermu termasuk IP Privat.",
        "Cocokkan angka port layanan ini dari ingatanmu: HTTPS (?), SSH (?), RDP Windows (?), DNS (?)."
      ],
      command: "ipconfig  (di Windows)   atau   ip addr  (di Linux/Mac)"
    },
    checklist: [
      "Saya paham bedanya IP Privat dan IP Publik.",
      "Saya hafal fungsi dasar port 22, 53, 80, 443, dan 3389.",
      "Saya tahu kenapa log DNS penting untuk melacak tujuan malware."
    ],
    quiz: [
      {
        question: "Jika log firewall mencatat banyak upaya koneksi masuk dari luar negeri menuju Port 3389 kantormu, layanan apa yang sedang diserang?",
        options: [
          "Remote Desktop Protocol (RDP) Windows",
          "Layanan situs web HTTP biasa",
          "Pencarian nama domain DNS"
        ],
        answerIndex: 0,
        explanation: "Port 3389 adalah port default Microsoft Remote Desktop Protocol (RDP)."
      },
      {
        question: "Komponen jaringan yang bertugas menerjemahkan nama domain seperti 'bank-palsu.example' menjadi alamat IP adalah:",
        options: [
          "DNS",
          "Write Blocker",
          "Prefetch"
        ],
        answerIndex: 0,
        explanation: "DNS menerjemahkan nama domain menjadi alamat IP agar perangkat bisa terhubung."
      },
      {
        question: "Manakah yang merupakan alamat IP Privat (jaringan lokal), bukan IP Publik di internet?",
        options: [
          "192.168.1.25",
          "8.8.8.8",
          "1.1.1.1"
        ],
        answerIndex: 0,
        explanation: "Rentang 192.168.0.0/16 dan 10.0.0.0/8 adalah IP Privat (RFC 1918)."
      }
    ],
    sources: [
      "EC-Council CHFI Module 08: Network Forensics",
      "IETF RFC 1918 & Service Name and Port Number Registry"
    ]
  },
  {
    day: 20,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "CHFI Mod 08: Packet Capture (PCAP) & Wireshark",
    title: "Mengenal File PCAP & Wireshark untuk Pemula",
    estimatedMinutes: 35,
    summary: "Bagaimana cara merekam lalu lintas paket jaringan ke dalam file .pcap dan membacanya di Wireshark untuk melihat komunikasi penyerang.",
    analogy: "Jika log firewall hanya seperti daftar catatan satpam 'Budi menelepon nomor X jam 10.00', maka file PCAP (Packet Capture) adalah rekaman penuh seluruh isi percakapan teleponnya. Memakai Wireshark, kita bisa memfilter percakapan tertentu, misalnya hanya percakapan HTTP atau DNS.",
    sections: [
      {
        heading: "1. Dari Mana Asal File PCAP?",
        paragraphs: [
          "File rekaman lalu lintas jaringan (.pcap atau .pcapng) biasanya ditangkap memakai Wireshark, tcpdump, atau sensor IDS/IPS perusahaan."
        ]
      },
      {
        heading: "2. Filter Dasar Wireshark yang Wajib Dikenal Pemula",
        bullets: [
          "ip.addr == 192.168.1.50 : hanya menampilkan paket dari atau menuju IP tersebut.",
          "dns : hanya menampilkan permintaan dan jawaban pencarian domain.",
          "http.request : melihat alamat web apa saja yang diminta lewat HTTP tidak terenkripsi.",
          "tcp.port == 443 : menyaring lalu lintas HTTPS terenkripsi (walau isinya terenkripsi TLS, kita masih bisa melihat nama server SNI, sertifikat, dan jumlah byte yang dikirim!).",
          "Follow TCP Stream: fitur klik kanan di Wireshark untuk menggabungkan potongan paket menjadi percakapan utuh yang mudah dibaca."
        ]
      }
    ],
    glossary: [
      { term: "PCAP", def: "Packet Capture, format file standar untuk menyimpan rekaman paket data jaringan." },
      { term: "Wireshark", def: "Aplikasi penganalisis protokol jaringan gratis paling populer di dunia forensik dan jaringan." },
      { term: "Follow Stream", def: "Fitur Wireshark yang menyusun ulang deretan paket menjadi teks percakapan berurutan." }
    ],
    practice: {
      title: "Latihan Pemula Hari 20",
      steps: [
        "Catat 3 filter display Wireshark di buku catatanmu: filter alamat IP tertentu, filter DNS, dan filter permintaan HTTP.",
        "Pikirkan kasus ini: jika lalu lintas memakai HTTPS (port 443), hal apa saja yang masih bisa dilihat oleh investigator jaringan meskipun isi pesannya terenkripsi?"
      ]
    },
    checklist: [
      "Saya tahu beda fungsi log ringkas vs file PCAP.",
      "Saya mengerti contoh filter dasar di Wireshark (ip.addr, dns, http.request).",
      "Saya paham bahwa trafik terenkripsi HTTPS tetap meninggalkan metadata IP, waktu, volume data, dan nama domain (DNS/SNI)."
    ],
    quiz: [
      {
        question: "Format file standar yang berisi rekaman paket lalu lintas jaringan untuk dianalisis dengan Wireshark adalah:",
        options: [
          ".pcap / .pcapng",
          ".evtx",
          ".pf"
        ],
        answerIndex: 0,
        explanation: "PCAP (dan generasi barunya PCAPNG) menyimpan rekaman paket jaringan; .evtx adalah Windows Event Log dan .pf adalah Prefetch."
      },
      {
        question: "Di Wireshark, fitur yang menggabungkan potongan-potongan paket menjadi satu alur teks percakapan utuh adalah:",
        options: [
          "Follow TCP/HTTP Stream",
          "Write Blocker",
          "Timestomping"
        ],
        answerIndex: 0,
        explanation: "Follow Stream merangkai payload paket berurutan menjadi satu tampilan percakapan."
      },
      {
        question: "Ketika malware berkomunikasi memakai HTTPS terenkripsi, informasi apa yang TETAP bisa diamati dari rekaman PCAP?",
        options: [
          "Password plaintext di dalam badan HTTPS",
          "IP tujuan, waktu koneksi, jumlah byte yang dikirim/diterima, serta query DNS sebelumnya",
          "Tidak ada informasi apa pun yang tercatat"
        ],
        answerIndex: 1,
        explanation: "Metadata koneksi (IP, port, durasi, ukuran transfer, DNS/SNI) tetap terlihat dan sangat berguna mendeteksi kebocoran data."
      }
    ],
    sources: [
      "EC-Council CHFI Module 08: Packet Analysis",
      "Wireshark User's Guide: Display Filters & Following Streams"
    ]
  },
  {
    day: 21,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "CHFI Mod 10: Investigating Web Application Attacks",
    title: "Forensik Serangan Web: Membaca Access Log & Mendeteksi SQLi/XSS",
    estimatedMinutes: 35,
    summary: "Belajar membaca baris log server web (Apache/Nginx) yang tampak rumit menjadi jelas, serta mengenali jejak serangan web umum.",
    analogy: "Setiap kali pengunjung membuka halaman toko online, kasir server web (Apache atau Nginx) menulis 1 baris struk: siapa IP pengunjungnya, jam berapa, metode apa (GET melihat halaman / POST mengirim formulir), URL apa yang diminta, dan kode jawabannya (200 sukses, 404 tidak ketemu, 500 server error).",
    sections: [
      {
        heading: "1. Anatomi 1 Baris Access Log Server Web",
        paragraphs: [
          "Contoh baris log: 203.0.113.45 - - [26/Nov/2026:14:10:02 +0700] \"GET /produk.php?id=1' OR '1'='1 HTTP/1.1\" 200 18420"
        ],
        bullets: [
          "203.0.113.45: Alamat IP pengirim permintaan.",
          "GET /produk.php?id=... : Halaman dan parameter yang dikirim.",
          "200: Kode status HTTP (200 = Berhasil, 403 = Dilarang, 404 = Tidak ada, 500 = Error di server).",
          "18420: Ukuran respon dalam byte."
        ]
      },
      {
        heading: "2. Pola Serangan Populer di Web Log",
        bullets: [
          "SQL Injection (SQLi): muncul karakter kutip tunggal, UNION SELECT, OR 1=1, atau sleep() di dalam parameter URL.",
          "Path / Directory Traversal: muncul deretan ../../../etc/passwd atau ..\\..\\ untuk mencoba membaca file sistem di luar folder web.",
          "Cross-Site Scripting (XSS): muncul tag <script>, onerror=, atau alert() di parameter URL.",
          "Web Shell / Backdoor: tiba-tiba ada permintaan POST berulang ke file aneh seperti /uploads/img_99.php."
        ]
      }
    ],
    glossary: [
      { term: "HTTP Status Code", def: "Angka 3 digit respon server: 2xx sukses, 4xx kesalahan/penolakan klien, 5xx error server." },
      { term: "SQL Injection", def: "Serangan menyisipkan perintah database ke dalam input/URL agar database membocorkan data." },
      { term: "Directory Traversal", def: "Upaya keluar dari folder web memakai pola '../' untuk mengakses file rahasia di server." }
    ],
    practice: {
      title: "Latihan Pemula Hari 21",
      steps: [
        "Baca baris log contoh ini: 198.51.100.9 - - [26/Nov/2026:03:12:00 +0700] \"GET /download?file=../../../../etc/passwd HTTP/1.1\" 200 1950",
        "Identifikasi 3 hal: (1) Apa jenis serangannya? (2) Apakah server merespon sukses atau menolak (lihat kode 200)? (3) File apa yang diincar?"
      ]
    },
    checklist: [
      "Saya bisa membaca bagian IP, waktu, URL, dan kode status HTTP pada baris web access log.",
      "Saya mengenali ciri khas SQL Injection, XSS, dan Path Traversal di URL."
    ],
    quiz: [
      {
        question: "Di access log Nginx, kamu melihat permintaan GET /cari?q=<script>alert(1)</script>. Jenis serangan apa yang dicoba?",
        options: [
          "Cross-Site Scripting (XSS)",
          "Steganografi",
          "Write Blocking"
        ],
        answerIndex: 0,
        explanation: "Penyisipan tag <script> atau event JavaScript di input/URL adalah indikasi percobaan XSS."
      },
      {
        question: "Jika sebuah permintaan Directory Traversal (/../../../etc/passwd) mendapat kode status HTTP 404 atau 403 dibanding kode 200, artinya:",
        options: [
          "Pada kode 403/404 permintaan ditolak atau file tidak ditemukan; pada kode 200 server berhasil mengembalikan isi sesuatu",
          "Kode 404 artinya server berhasil diretas",
          "Kode status tidak berpengaruh pada forensik"
        ],
        answerIndex: 0,
        explanation: "Kode status 200 OK menunjukkan respon berhasil dikirim server, yang perlu dicek lebih lanjut apakah data bocor."
      },
      {
        question: "Pola 'UNION SELECT username, password FROM users' di URL log adalah ciri khas:",
        options: [
          "SQL Injection",
          "Phishing Email",
          "Memory Dump"
        ],
        answerIndex: 0,
        explanation: "UNION SELECT dipakai penyerang SQL Injection untuk menggabungkan hasil tabel sensitif ke respon halaman."
      }
    ],
    sources: [
      "EC-Council CHFI Module 10: Investigating Web Attacks",
      "OWASP Web Security Testing & Logging Cheat Sheet"
    ]
  },
  {
    day: 22,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "CHFI Mod 13: Email & Phishing Forensics",
    title: "Forensik Email & Phishing: Membaca Header Rahasia di Balik Layar",
    estimatedMinutes: 35,
    summary: "Mengungkap email penipuan yang mengaku dari bos atau bank dengan membedah Email Header dan hasil cek SPF/DKIM/DMARC.",
    analogy: "Di bagian depan amplop surat (bagian 'From:' yang tampil di kotak masuk), penipu bebas menulis 'Dari: Direktur Utama'. Namun bagian belakang amplop (Email Header) berisi stempel kantor pos demi kantor pos yang dilalui surat itu ('Received:') dari kota asal hingga tujuan, lengkap dengan tanda segel keaslian (SPF dan DKIM) yang tidak bisa sembarangan dipalsukan.",
    sections: [
      {
        heading: "1. Bagian Email Header yang Wajib Diperiksa",
        bullets: [
          "From: alamat yang ditampilkan ke korban (sangat mudah dipalsukan/spoofing!).",
          "Return-Path / Reply-To: ke mana balasan atau laporan gagal kirim sebenarnya diarahkan. Jika 'From' mengaku dari bank tetapi 'Reply-To' menuju domain gratisan aneh, itu bendera merah!",
          "Received: jejak server email yang dilewati. Dibaca DARI BAWAH KE ATAS untuk mengetahui server pengirim paling awal.",
          "Authentication-Results (SPF, DKIM, DMARC): catatan apakah server pengirim diizinkan resmi oleh pemilik domain asli."
        ]
      }
    ],
    interactiveLab: "email",
    glossary: [
      { term: "Email Header", def: "Metadata teknis tersembunyi pada setiap email yang mencatat jalur server pengirim dan status verifikasi." },
      { term: "SPF / DKIM / DMARC", def: "Tiga standar autentikasi email untuk membuktikan pengirim berhak memakai nama domain tertentu." },
      { term: "Email Spoofing", def: "Pemalsuan alamat tampilan pengirim (From:) agar tampak seperti pihak tepercaya." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 22",
      steps: [
        "Gunakan Lab Detektif Header Email Phishing di bawah ini.",
        "Periksa email mentah kasus tagihan palsu, temukan IP pengirim sebenarnya (dari baris Received terbawah), dan cek kenapa SPF/DKIM-nya gagal."
      ]
    },
    checklist: [
      "Saya tahu bahwa kolom 'From:' di tampilan email bisa dipalsukan dengan mudah.",
      "Saya mengerti cara membaca urutan baris 'Received:' dari bawah ke atas.",
      "Saya sudah menyelesaikan Lab Header Email Phishing."
    ],
    quiz: [
      {
        question: "Saat membaca daftar baris 'Received:' di dalam Email Header mentah untuk melacak server pengirim pertama kali, arah pembacaan yang benar adalah:",
        options: [
          "Dari bawah ke atas",
          "Dari atas ke bawah",
          "Hanya membaca baris paling tengah"
        ],
        answerIndex: 0,
        explanation: "Setiap server menambah cap Received baru di bagian atas, sehingga pengirim asal berada di baris Received paling bawah."
      },
      {
        question: "Mengapa investigator selalu mengecek perbedaan antara 'From:' dan 'Return-Path:' atau 'Reply-To:'?",
        options: [
          "Untuk mendeteksi pemalsuan pengirim (spoofing) di mana balasan diarahkan ke domain penyerang",
          "Untuk memperbesar lampiran file",
          "Untuk mengetahui jenis font yang dipakai pengirim"
        ],
        answerIndex: 0,
        explanation: "Phishing sering memalsukan nama tampilan From sambil mengarahkan Reply-To/Return-Path ke alamat penyerang."
      },
      {
        question: "Jika pada hasil header tertulis 'spf=fail' dan 'dmarc=fail', artinya:",
        options: [
          "Server yang mengirim email itu tidak terdaftar resmi sebagai pengirim sah domain tersebut",
          "Email dikirim memakai kabel fiber optik",
          "Koneksi internet penerima putus"
        ],
        answerIndex: 0,
        explanation: "SPF/DMARC fail menandakan ketidaksesuaian izin server pengirim terhadap kebijakan pemilik domain asli."
      }
    ],
    sources: [
      "EC-Council CHFI Module 13: Investigating Email Crimes",
      "IETF RFC 5322 & RFC 7208 (SPF)"
    ]
  },
  {
    day: 23,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "CHFI Mod 09: Malware Forensics Basics",
    title: "Malware Forensics Dasar: Static vs Dynamic Analysis yang Aman",
    estimatedMinutes: 35,
    summary: "Bagaimana memeriksa file mencurigakan tanpa menjalankan virus di laptop pribadi kita, serta mengenal Indicators of Compromise (IoC).",
    analogy: "Meneliti file mencurigakan itu seperti meneliti paket mencurigakan. Static Analysis adalah memindai paket dengan X-ray dan menimbang beratnya tanpa membuka tutupnya (aman!). Dynamic Analysis adalah membuka dan menyalakan isi paket itu di dalam ruangan kaca tertutup yang kedap ledakan (Sandbox/VM terisolasi), bukan di ruang tamu rumah sendiri.",
    sections: [
      {
        heading: "1. Static Analysis Dasar (Tanpa Mengeksekusi File)",
        bullets: [
          "Hitung Hash (SHA-256) lalu cek di database reputasi publik seperti VirusTotal (cukup tempel hash-nya, tidak perlu unggah file rahasia perusahaan!).",
          "Cek Strings: membaca teks terbaca di dalam file program (sering tersembunyi alamat IP, URL domain, atau pesan error).",
          "Cek Metadata PE Header & Signature: kapan program dikompilasi dan apakah ada sertifikat digital sah."
        ]
      },
      {
        heading: "2. Dynamic Analysis & Indicators of Compromise (IoC)",
        paragraphs: [
          "Dynamic analysis menjalankan sampel di mesin virtual terisolasi (Sandbox seperti ANY.RUN atau lab offline tanpa internet) untuk melihat file apa yang dibuat, Registry mana yang diubah, dan IP mana yang dihubungi."
        ],
        bullets: [
          "IoC (Indicators of Compromise) adalah petunjuk forensik bahwa suatu sistem terinfeksi, contohnya: Hash file jahat, Domain C2, IP penyerang, atau nama kunci Registry persistensi."
        ]
      }
    ],
    glossary: [
      { term: "Static Analysis", def: "Pemeriksaan kode, hash, header, dan teks file berbahaya tanpa menjalankannya." },
      { term: "Dynamic Analysis", def: "Pengamatan perilaku malware saat dijalankan di lingkungan terisolasi (sandbox/VM)." },
      { term: "IoC", def: "Indicators of Compromise, bukti artefak terukur (hash, IP, domain, path) yang menandai infeksi atau intrusi." }
    ],
    practice: {
      title: "Latihan Pemula Hari 23",
      steps: [
        "Aturan emas keamanan pribadi: JANGAN pernah mengklik dua kali file sampel malware di laptop utamamu!",
        "Catat di catatanmu 3 contoh IoC yang akan kamu kumpulkan dari sebuah insiden phishing berlampiran file .exe supaya tim IT bisa memblokirnya di seluruh kantor."
      ]
    },
    checklist: [
      "Saya paham beda Static Analysis dan Dynamic Analysis.",
      "Saya tahu apa itu IoC dan bisa memberi 3 contohnya (Hash, IP, Domain).",
      "Saya paham kenapa cek reputasi di VirusTotal cukup memakai Hash (bukan upload file rahasia kantor)."
    ],
    quiz: [
      {
        question: "Memeriksa hash SHA-256 dan teks yang tertanam (strings) di dalam file mencurigakan tanpa menjalankannya disebut:",
        options: [
          "Static Analysis",
          "Dynamic Analysis",
          "Live Acquisition"
        ],
        answerIndex: 0,
        explanation: "Static analysis memeriksa struktur dan isi file tanpa mengeksekusi programnya."
      },
      {
        question: "Mengapa tidak disarankan langsung mengunggah dokumen internal perusahaan yang mencurigakan ke situs publik VirusTotal?",
        options: [
          "Karena file yang diunggah dapat diunduh/dilihat peneliti berbayar di seluruh dunia sehingga berisiko membocorkan data rahasia; lebih aman cek Hash-nya dulu",
          "Karena VirusTotal tidak menerima file PDF",
          "Karena upload file menghapus file di komputer"
        ],
        answerIndex: 0,
        explanation: "Mengecek SHA-256 menjaga kerahasiaan isi dokumen sambil tetap mengecek apakah sampel sudah dikenal."
      },
      {
        question: "Manakah yang termasuk contoh Indicator of Compromise (IoC)?",
        options: [
          "Alamat IP server kendali penyerang dan hash SHA-256 malware",
          "Nomor serial kursi kantor",
          "Merk monitor komputer korban"
        ],
        answerIndex: 0,
        explanation: "IoC adalah artefak teknis (hash, IP, domain, kunci Registry) yang mengindikasikan kompromi sistem."
      }
    ],
    sources: [
      "EC-Council CHFI Module 09: Malware Forensics",
      "Practical Malware Analysis (Basic Static & Dynamic Techniques)"
    ]
  },
  {
    day: 24,
    phase: "Fase 4: Jaringan, Web, Email & Malware",
    chfiModule: "Review Fase 4: Triase Insiden Jaringan & Email",
    title: "Review Fase 4: Dari Email Phishing Sampai Koneksi Keluar",
    estimatedMinutes: 30,
    summary: "Menggabungkan investigasi email, malware, log web, dan lalu lintas jaringan dalam satu alur serangan siber klasik.",
    analogy: "Sebagian besar peretasan nyata berantai seperti kartu domino: (1) Masuk lewat Email Phishing -> (2) Korban membuka lampiran Malware -> (3) Malware menghubungi server luar lewat DNS/HTTP -> (4) Penyerang mencuri data atau menyerang aplikasi web internal.",
    sections: [
      {
        heading: "Merangkai Rantai Serangan (Kill Chain Sederhana)",
        bullets: [
          "Titik Masuk: Periksa Email Header untuk memastikan sumber email phishing dan lampirannya.",
          "Eksekusi di Mesin: Periksa Hash lampiran dan Prefetch/Event Log di komputer korban.",
          "Komunikasi Keluar: Periksa DNS Log dan PCAP di Wireshark untuk melihat IP tujuan serta besar data yang keluar.",
          "Akses Server Web: Periksa Web Access Log apabila penyerang lanjut menguji celah SQLi/Traversal ke server web internal."
        ]
      }
    ],
    glossary: [
      { term: "Lateral Movement / Kill Chain", def: "Tahapan berantai penyerang dari titik masuk awal hingga mencapai target data di jaringan." }
    ],
    practice: {
      title: "Latihan Review Fase 4",
      steps: [
        "Tuliskan rantai 4 langkah di catatanmu dengan menghubungkan: Email Header -> Static Analysis -> Wireshark/DNS -> Web Access Log.",
        "Uji dirimu: jika kamu diminta mengecek apakah ada karyawan lain yang menerima email phishing yang sama, IoC apa yang kamu bagikan ke admin email?"
      ]
    },
    checklist: [
      "Saya melihat hubungan nyata antara forensik email, malware, jaringan, dan aplikasi web.",
      "Saya siap masuk ke fase terakhir: Cloud, Mobile, IoT, dan penulisan laporan."
    ],
    quiz: [
      {
        question: "Jika sebuah komputer korban terinfeksi lewat lampiran email dan tiba-tiba mengirim paket ke domain aneh, alat/artefak mana yang mengonfirmasi komunikasi ke luar itu?",
        options: [
          "Log DNS dan file PCAP (Wireshark)",
          "File gambar steganografi",
          "Tabel partisi MBR"
        ],
        answerIndex: 0,
        explanation: "Log DNS dan rekaman PCAP menunjukkan domain apa yang dicari dan IP mana yang dihubungi."
      },
      {
        question: "Untuk melihat apakah penyerang mencoba mencuri isi database lewat URL situs kantor, log mana yang diperiksa?",
        options: [
          "Web Server Access Log (Apache/Nginx)",
          "USBSTOR Registry",
          "QuarantineEvents"
        ],
        answerIndex: 0,
        explanation: "Access log server web mencatat parameter URL yang digunakan pada percobaan SQL Injection."
      },
      {
        question: "Langkah paling aman pertama kali saat mendapat lampiran email mencurigakan bernama invoice.exe adalah:",
        options: [
          "Menghitung hash SHA-256 dan memeriksa strings tanpa menjalankannya (Static Analysis)",
          "Mengklik dua kali agar terlihat apa yang terjadi",
          "Mengirim ulang ke semua rekan kerja untuk bertanya"
        ],
        answerIndex: 0,
        explanation: "Static analysis menghindari eksekusi langsung di sistem produksi."
      }
    ],
    sources: [
      "EC-Council CHFI Modules 08, 09, 10, 13 Synthesis",
      "Lockheed Martin Cyber Kill Chain Framework (Concept)"
    ]
  },
  {
    day: 25,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "CHFI Mod 12: Cloud Forensics",
    title: "Cloud Forensics Dasar: Bukti di Server yang Tidak Bisa Disentuh Fisik",
    estimatedMinutes: 35,
    summary: "Mengenal tantangan investigasi di AWS, Azure, dan Google Cloud ketika kita tidak bisa mencabut hard disk secara fisik.",
    analogy: "Jika komputer kantor seperti rumah milik sendiri, layanan Cloud itu seperti menyewa kamar di hotel bintang lima internasional. Kamu tidak boleh membongkar tembok atau mengambil hard disk fisik di ruang bawah tanah hotel karena di situ juga tersimpan barang milik ribuan tamu lain (multi-tenancy). Sebagai gantinya, kamu meminta salinan rekaman CCTV dan kartu akses khusus kamarmu lewat API penyedia hotel.",
    sections: [
      {
        heading: "1. Tantangan Unik Cloud Forensics",
        bullets: [
          "Tidak ada akses fisik ke server atau hard disk (tidak bisa pasang hardware Write Blocker!).",
          "Multi-tenancy: satu server fisik dipakai bersama oleh banyak pelanggan berbeda.",
          "Bukti sangat bergantung pada log dan API penyedia cloud (seperti AWS CloudTrail, Azure Activity Log, GCP Audit Logs).",
          "VM/Container bersifat sementara (ephemeral): saat instance dimatikan atau di-scale down, disk sementara bisa langsung hilang jika belum dibuat Snapshot!"
        ]
      },
      {
        heading: "2. Shared Responsibility Model & Snapshot",
        paragraphs: [
          "Penyedia cloud menjaga keamanan infrastruktur fisik, sementara kamu bertanggung jawab mengamankan data, akun IAM, dan konfigurasi aplikasimu. Dalam forensik cloud, membuat Snapshot disk VM dan mengekspor log API sesegera mungkin menggantikan proses penyitaan disk fisik."
        ]
      }
    ],
    glossary: [
      { term: "Cloud Snapshot", def: "Salinan titik waktu (point-in-time) dari disk virtual di cloud untuk dianalisis di mesin forensik terpisah." },
      { term: "Multi-Tenancy", def: "Arsitektur di mana banyak pelanggan berbagi infrastruktur fisik yang sama dengan isolasi logis." },
      { term: "Cloud Audit Log", def: "Catatan panggilan API di cloud (seperti AWS CloudTrail) yang merekam siapa membuat, mengubah, atau menghapus sumber daya." }
    ],
    practice: {
      title: "Latihan Pemula Hari 25",
      steps: [
        "Tuliskan perbedaan utama antara mengakuisisi laptop kantor vs mengakuisisi Virtual Machine (VM) yang berjalan di AWS/GCP.",
        "Jelaskan kenapa pembuatan Snapshot segera dilakukan sebelum VM bermasalah di-terminate (dihapus)."
      ]
    },
    checklist: [
      "Saya paham kenapa kita tidak bisa melepas hard disk fisik di layanan cloud publik.",
      "Saya tahu peran Cloud Audit Logs (CloudTrail) dan Snapshot disk virtual."
    ],
    quiz: [
      {
        question: "Apa pengganti teknik melepas disk dan memasang write blocker fisik ketika menginvestigasi server virtual di cloud (AWS/Azure/GCP)?",
        options: [
          "Membuat Snapshot volume virtual serta mengamankan Cloud Audit Logs (misal CloudTrail)",
          "Mendatangi data center dan mencabut SSD dengan paksa",
          "Memakai kabel USB ke cloud"
        ],
        answerIndex: 0,
        explanation: "Snapshot menciptakan salinan titik waktu yang bisa dipasang ke workstation analisis terisolasi."
      },
      {
        question: "Mengapa menyita seluruh server fisik di data center cloud publik hampir selalu ditolak penyedia cloud?",
        options: [
          "Karena arsitektur multi-tenancy membuat satu server fisik menampung data milik banyak pelanggan lain",
          "Karena server cloud tidak menggunakan listrik",
          "Karena cloud tidak memiliki penyimpanan"
        ],
        answerIndex: 0,
        explanation: "Menyita server fisik akan melanggar privasi dan layanan ribuan pelanggan (tenant) lainnya."
      },
      {
        question: "Log di cloud yang paling berguna untuk melihat siapa yang membuat akun admin baru atau mematikan logging adalah:",
        options: [
          "Cloud API Audit Logs (seperti AWS CloudTrail)",
          "Prefetch Windows",
          "EXIF foto"
        ],
        answerIndex: 0,
        explanation: "Audit log cloud merekam seluruh aktivitas manajemen akun dan perubahan infrastruktur melalui API."
      }
    ],
    sources: [
      "EC-Council CHFI Module 12: Cloud Forensics",
      "NISTIR 8006: NIST Cloud Computing Forensic Science Challenges"
    ]
  },
  {
    day: 26,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "CHFI Mod 14: Mobile Forensics",
    title: "Mobile Forensics Dasar: Android, iOS & Database SQLite",
    estimatedMinutes: 35,
    summary: "Mengenal cara kerja bukti di ponsel pintar, jenis ekstraksi (Logical vs Physical), serta kenapa hampir semua aplikasi chat menyimpan data di SQLite.",
    analogy: "Ponsel modern seperti brankas mini yang selalu terkunci sandi dan biometrik serta terhubung terus ke menara seluler. Berbeda dengan laptop lama yang hard disk-nya bisa dilepas dengan obeng, chip penyimpanan ponsel disolder ke papan utama dan dienkripsi per file. Maka strategi isolasi (Faraday bag / Airplane mode) dan level ekstraksi sangat krusial.",
    sections: [
      {
        heading: "1. Langkah Pengamanan Ponsel Bukti",
        bullets: [
          "Jangan biarkan ponsel menerima perintah 'Remote Wipe' dari jarak jauh! Aktifkan Airplane Mode atau masukkan ke tas pemblokir sinyal (Faraday Bag) jika berwenang.",
          "Jaga daya baterai dengan powerbank agar ponsel yang sudah terbuka tidak terkunci penuh kembali (keadaan BFU vs AFU)."
        ]
      },
      {
        heading: "2. Metode Ekstraksi & SQLite",
        bullets: [
          "Logical Extraction: mengambil data yang diizinkan API sistem/backup (kontak, SMS, log panggilan, foto aktif), tidak termasuk file terhapus.",
          "File System Extraction: menyalin struktur folder dan database aplikasi lebih lengkap (sering termasuk database SQLite).",
          "Physical Extraction: salinan bit per bit chip memori (semakin sulit di Android/iOS modern karena enkripsi berbasis hardware).",
          "SQLite (.db): format database ringan yang dipakai hampir seluruh aplikasi Android dan iOS (browser, chat, riwayat peta, catatan)."
        ]
      }
    ],
    glossary: [
      { term: "Faraday Bag", def: "Kantung pelindung berbahan konduktif yang memblokir sinyal seluler, Wi-Fi, dan Bluetooth agar perangkat tidak bisa dihapus jarak jauh." },
      { term: "SQLite", def: "Format basis data dalam satu file (.db) yang dipakai sebagian besar aplikasi seluler dan browser." },
      { term: "AFU / BFU", def: "After First Unlock (kunci enkripsi sudah dimuat di memori) vs Before First Unlock (data terenkripsi paling ketat)." }
    ],
    practice: {
      title: "Latihan Pemula Hari 26",
      steps: [
        "Catat alasan kenapa mematikan ponsel barang bukti yang layarnya sudah terbuka (AFU) sering kali justru menyulitkan penyidik.",
        "Tuliskan perbedaan utama Logical Extraction vs Physical Extraction dalam 2 kalimat sederhana."
      ]
    },
    checklist: [
      "Saya tahu fungsi Faraday Bag dan bahaya Remote Wipe.",
      "Saya paham beda Logical, File System, dan Physical Extraction.",
      "Saya mengerti bahwa aplikasi chat dan browser menyimpan datanya di file database SQLite."
    ],
    quiz: [
      {
        question: "Apa risiko terbesar jika ponsel barang bukti dibiarkan terhubung ke internet/jaringan seluler selama penyitaan?",
        options: [
          "Pelaku dapat memicu penghapusan data jarak jauh (Remote Wipe)",
          "Baterai langsung penuh sendiri",
          "Layar ponsel berubah ukuran"
        ],
        answerIndex: 0,
        explanation: "Fitur Find My Device / MDM memungkinkan pemilik jarak jauh menghapus isi ponsel jika tetap online."
      },
      {
        question: "Format basis data ringan dalam satu file yang umum menyimpan riwayat chat, SMS, dan histori browser di ponsel adalah:",
        options: [
          "SQLite",
          "MBR",
          "PCAP"
        ],
        answerIndex: 0,
        explanation: "SQLite menjadi standar de facto penyimpanan lokal aplikasi Android dan iOS."
      },
      {
        question: "Ekstraksi yang hanya mengambil file aktif melalui backup atau API resmi tanpa menyentuh ruang unallocated adalah:",
        options: [
          "Logical Extraction",
          "Memory Acquisition",
          "File Carving"
        ],
        answerIndex: 0,
        explanation: "Logical extraction mengambil data yang disajikan oleh sistem operasi melalui antarmuka logisnya."
      }
    ],
    sources: [
      "EC-Council CHFI Module 14: Mobile Forensics",
      "NIST SP 800-101 Rev. 1: Guidelines on Mobile Device Forensics"
    ]
  },
  {
    day: 27,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "CHFI Mod 11 & 15: IoT & Dark Web Forensics",
    title: "IoT & Dark Web Forensics Dasar: Perangkat Pintar dan Lalu Lintas Anonim",
    estimatedMinutes: 30,
    summary: "Mengenal sumber bukti non-PC (router rumah, CCTV, smartwatch) dan memahami konsep dasar jaringan Tor/Dark Web tanpa risiko.",
    analogy: "Di zaman sekarang, bukan hanya laptop yang jadi saksi bisu. Router Wi-Fi di pojok ruang tamu mencatat perangkat mana yang menyambung pukul 01.00 pagi, dan jam pintar (smartwatch) mencatat detak jantung serta langkah kaki pemiliknya. Sementara itu, Dark Web ibarat lorong tertutup yang memakai banyak lapis amplop (Onion Routing) agar alamat pengirim asli sulit terlihat dari luar.",
    sections: [
      {
        heading: "1. IoT Forensics (Internet of Things)",
        bullets: [
          "Contoh perangkat IoT: Router, kamera IP/CCTV, smart TV, speaker pintar, smartwatch, sistem mobil modern.",
          "Lokasi bukti IoT sering terbagi di 3 tempat: memori di perangkat IoT itu sendiri (sering sangat kecil dan cepat tertimpa), aplikasi pendamping di smartphone pemilik, serta server Cloud vendor IoT.",
          "Catatan praktis: banyak perangkat IoT memakai format waktu lokal atau tidak menyinkronkan jam (clock skew), sehingga investigator harus memeriksa selisih jam perangkat terhadap waktu nyata!"
        ]
      },
      {
        heading: "2. Pengenalan Dark Web Forensics (Konsep Saja)",
        bullets: [
          "Surface Web (terindeks Google), Deep Web (di balik login, seperti email/internet banking), dan Dark Web (membutuhkan software khusus seperti jaringan Tor dengan alamat .onion).",
          "Onion Routing mengenkripsi data berlapis-lapis melewati beberapa node relai sehingga setiap node hanya tahu node sebelum dan sesudahnya.",
          "Jejak di komputer lokal tetap ada: keberadaan Tor Browser di Prefetch/Registry, file unduhan, maupun mata uang kripto atau kebocoran OPSEC pelaku."
        ]
      }
    ],
    glossary: [
      { term: "IoT Forensics", def: "Investigasi bukti digital pada perangkat pintar seperti router, CCTV, wearable, dan perangkat rumah pintar." },
      { term: "Clock Skew", def: "Selisih antara jam internal perangkat dengan waktu standar sebenarnya (UTC)." },
      { term: "Onion Routing", def: "Metode pengiriman data melalui beberapa simpul acak dengan enkripsi berlapis untuk menyembunyikan lokasi." }
    ],
    practice: {
      title: "Latihan Pemula Hari 27",
      steps: [
        "Catat 3 perangkat IoT di rumahmu atau lingkunganmu yang menyimpan jejak aktivitas (misal: router Wi-Fi, CCTV, smartwatch).",
        "Tuliskan kenapa penting mencocokkan jam perangkat CCTV terhadap jam HP/NTP sebelum menuliskan timeline kejadian di laporan!"
      ]
    },
    checklist: [
      "Saya tahu 3 lokasi bukti ekosistem IoT (perangkat, ponsel pendamping, cloud).",
      "Saya paham pentingnya mengecek Clock Skew di setiap perangkat bukti.",
      "Saya mengerti perbedaan Surface Web, Deep Web, dan Dark Web."
    ],
    quiz: [
      {
        question: "Selain di perangkat CCTV atau smartwatch itu sendiri, di mana lagi investigator sering menemukan salinan data IoT yang lebih lengkap?",
        options: [
          "Di aplikasi pendamping di smartphone dan di server Cloud vendor",
          "Di dalam kabel HDMI monitor",
          "Di halaman depan BIOS"
        ],
        answerIndex: 0,
        explanation: "Memori perangkat IoT sering terbatas sehingga data disinkronkan ke aplikasi ponsel dan cloud."
      },
      {
        question: "Selisih antara jam internal komputer/CCTV bukti dengan waktu standar sebenarnya disebut:",
        options: [
          "Clock Skew (Time Drift)",
          "Avalanche Effect",
          "File Carving"
        ],
        answerIndex: 0,
        explanation: "Mencatat selisih jam (clock skew) wajib dilakukan agar rekonstruksi timeline tidak meleset."
      },
      {
        question: "Halaman akun perbankan online pribadimu yang tidak muncul di hasil pencarian Google karena butuh login termasuk kategori:",
        options: [
          "Deep Web",
          "Dark Web",
          "Slack Space"
        ],
        answerIndex: 0,
        explanation: "Deep Web adalah konten web yang tidak terindeks mesin pencari (di balik login/form), berbeda dengan Dark Web (.onion/Tor)."
      }
    ],
    sources: [
      "EC-Council CHFI Module 11 (Dark Web) & Module 15 (IoT Forensics)"
    ]
  },
  {
    day: 28,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "CHFI Mod 16: Forensics Report Writing",
    title: "Menulis Laporan Forensik: Objektif, Jelas, dan Tahan Uji",
    estimatedMinutes: 35,
    summary: "Mempelajari struktur laporan investigasi forensik agar bisa dipahami oleh manajer/hakim non-teknis sekaligus dapat diverifikasi ahli lain.",
    analogy: "Hasil lab medis tercanggih pun tidak ada gunanya kalau dokter menulisnya dengan bahasa sandi yang tidak dipahami pasien dan tanpa melampirkan angka tes darah. Laporan forensik memisahkan dua hal dengan tegas: Bagian Ringkasan untuk pengambil keputusan (bahasa manusia) dan Bagian Temuan Teknis untuk pembuktian (hash, path file, log, jam UTC).",
    sections: [
      {
        heading: "1. Struktur Standar Laporan Forensik",
        bullets: [
          "Ringkasan Eksekutif (Executive Summary): 1 halaman singkat dalam bahasa non-teknis berisi latar belakang kasus, temuan utama, dan kesimpulan.",
          "Daftar Barang Bukti & Chain of Custody: ID bukti, nomor seri, dan nilai hash SHA-256.",
          "Metodologi & Alat yang Dipakai: versi aplikasi (misal FTK Imager v4.x, Autopsy v4.x) agar bisa diulang pihak ketiga.",
          "Kronologi / Timeline & Temuan Teknis: bukti fakta apa adanya (disertai screenshot atau potongan log).",
          "Kesimpulan & Rekomendasi Pencegahan."
        ]
      },
      {
        heading: "2. Aturan Bahasa Laporan Forensik",
        paragraphs: [
          "Hindari kalimat emosional atau menuduh tanpa bukti. Tulislah fakta yang teramati. Contoh salah: 'Budi adalah pengkhianat yang mencuri data.' Contoh benar: 'Pada 21:07 WIB, perangkat USB SanDisk Serial X tersambung saat sesi akun lokal budi aktif, dan file kontrak.pdf disalin menurut catatan LNK.'"
        ]
      }
    ],
    glossary: [
      { term: "Executive Summary", def: "Ringkasan laporan berorientasi keputusan untuk pimpinan, pengacara, atau klien non-teknis." },
      { term: "Objectivity", def: "Sikap netral melaporkan fakta apa adanya berdasarkan bukti tanpa asumsi atau bias." }
    ],
    practice: {
      title: "Latihan Pemula Hari 28",
      steps: [
        "Ubah kalimat subjektif ini menjadi kalimat laporan forensik yang netral di catatanmu: 'Hacker jahat merusak server web kita pagi ini karena admin ceroboh.'",
        "Pastikan kalimat barumu menyebut fakta yang dapat diukur (waktu, IP, log, kode status HTTP)."
      ]
    },
    checklist: [
      "Saya hafal 5 komponen utama laporan forensik.",
      "Saya bisa menulis temuan secara netral dan berbasis bukti, bukan opini emosional."
    ],
    quiz: [
      {
        question: "Bagian laporan forensik yang ditujukan bagi pimpinan atau hakim non-teknis agar cepat memahami inti temuan dalam 1 halaman adalah:",
        options: [
          "Executive Summary (Ringkasan Eksekutif)",
          "Raw Hex Dump",
          "Daftar sector hard disk"
        ],
        answerIndex: 0,
        explanation: "Executive Summary merangkum inti kasus dan kesimpulan secara ringkas dan bebas jargon rumit."
      },
      {
        question: "Mengapa laporan forensik wajib mencantumkan nama dan nomor versi software analisis yang digunakan?",
        options: [
          "Untuk memenuhi prinsip reproduksibilitas agar penguji independen dapat mengulang hasil yang sama",
          "Untuk promosi software gratis",
          "Karena diwajibkan oleh sistem operasi Windows"
        ],
        answerIndex: 0,
        explanation: "Transparansi alat dan versi mendukung ACPO Prinsip 3 (audit trail & reproducibility)."
      },
      {
        question: "Manakah gaya penulisan kalimat temuan forensik yang PALING tepat dan objektif?",
        options: [
          "Berdasarkan Event ID 4624 pada 10:02 UTC+7, akun 'admin_keu' login dari IP 203.0.113.8",
          "Pelaku licik membobol komputer kita dengan niat jahat sekitar jam sepuluh",
          "Sepertinya akun admin diretas oleh orang dalam yang iri"
        ],
        answerIndex: 0,
        explanation: "Laporan harus menyatakan fakta, sumber log, waktu, dan nilai terukur tanpa spekulasi."
      }
    ],
    sources: [
      "EC-Council CHFI Module 16: Forensics Report Writing and Presentation",
      "NIST SP 800-86: Section 3.4 Reporting"
    ]
  },
  {
    day: 29,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "Simulasi Kasus Menyeluruh (Mod 01-16)",
    title: "Simulasi Kasus Gabungan & Lab Penyusun Timeline Insiden",
    estimatedMinutes: 45,
    summary: "Menyatukan semua potongan bukti dari kasus fiktif pemula: email masuk, log OS, USB, dan koneksi keluar dalam Lab Timeline Interaktif.",
    analogy: "Jika Hari 1 sampai 28 adalah belajar mengenal tiap alat pertukangan (palu, gergaji, meteran), hari ini kamu merakit sebuah meja kecil pertamamu: menyusun 6 potongan bukti acak dari jam berbeda menjadi satu garis waktu kejadian yang koheren.",
    sections: [
      {
        heading: "Cara Investigator Membangun Super Timeline",
        paragraphs: [
          "Dalam kasus nyata, jam di komputer bisa berbeda-beda zona waktunya (ada log memakai UTC+0, ada laptop memakai WIB UTC+7). Langkah pertama menyusun timeline adalah menyamakan seluruh stempel waktu ke satu zona standar (biasanya UTC), lalu mengurutkannya dari kejadian paling awal hingga akhir."
        ]
      }
    ],
    interactiveLab: "timeline",
    glossary: [
      { term: "Timeline Analysis", def: "Teknik menyusun seluruh artefak waktu dari berbagai sumber secara kronologis untuk melihat sebab-akibat." },
      { term: "UTC Normalization", def: "Menyamakan semua catatan waktu ke standar waktu terkoordinasi (UTC) agar tidak tertukar selisih jam." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 29",
      steps: [
        "Gunakan Lab Penyusun Timeline Insiden di bawah ini.",
        "Saring dan urutkan bukti dari yang paling awal hingga akhir, lalu identifikasi mana kejadian yang menjadi 'titik masuk awal' (Initial Access)."
      ]
    },
    checklist: [
      "Saya sudah menyelesaikan Lab Penyusun Timeline.",
      "Saya paham kenapa menormalisasi zona waktu (UTC) wajib dilakukan sebelum menggabungkan log berbeda."
    ],
    quiz: [
      {
        question: "Jika log firewall mencatat kejadian dalam UTC+0 pukul 02:00, sedangkan laptop korban mencatat Event Log dalam WIB (UTC+7) pukul 09:05, peristiwa mana yang terjadi LEBIH DULU?",
        options: [
          "Kejadian di log firewall (02:00 UTC = 09:00 WIB, lebih dulu 5 menit dari 09:05 WIB)",
          "Kejadian di laptop korban (09:05 lebih besar dari 02:00)",
          "Terjadi pada jam yang persis sama"
        ],
        answerIndex: 0,
        explanation: "02:00 UTC setara dengan 09:00 WIB, jadi 5 menit lebih awal dari 09:05 WIB."
      },
      {
        question: "Apa tujuan utama membuat Timeline Analysis di penghujung tahap Examination & Analysis?",
        options: [
          "Melihat hubungan sebab-akibat kronologis lintas bukti (email -> eksekusi -> jaringan)",
          "Menghapus file lama agar hard disk lega",
          "Mengganti sistem operasi"
        ],
        answerIndex: 0,
        explanation: "Kronologi lintas artefak memperlihatkan alur serangan dari awal hingga dampak akhir."
      },
      {
        question: "Dalam sebuah timeline insiden, fase di mana penyerang pertama kali berhasil masuk atau mengeksekusi kode disebut:",
        options: [
          "Initial Access",
          "Chain of Custody",
          "File Carving"
        ],
        answerIndex: 0,
        explanation: "Initial Access adalah titik masuk pertama penyerang ke dalam sistem."
      }
    ],
    sources: [
      "SANS Digital Forensics Timeline Analysis Methodology",
      "EC-Council CHFI Comprehensive Case Review"
    ]
  },
  {
    day: 30,
    phase: "Fase 5: Forensik Modern & Laporan",
    chfiModule: "Evaluasi 30 Hari & Peta Jalan Hari 31+",
    title: "Lulus Tingkat Beginner & Cara Memperbarui Materi Hari 31+",
    estimatedMinutes: 30,
    summary: "Merayakan pencapaian 30 hari dari nol ke Beginner, mengevaluasi topik yang masih perlu diulang, dan menyiapkan rencana materi lanjutan Hari 31 dan seterusnya.",
    analogy: "Selama 30 hari ini kamu sudah membangun fondasi rumah yang kokoh: tahu aturan hukum bukti (ACPO, CoC), paham cara kerja disk & file system, mengerti jejak Windows/Linux/RAM, mampu membaca log jaringan, web, email, hingga menulis laporan. Mulai Hari 31, kamu siap mengisi rumah itu dengan praktik alat profesional sungguhan!",
    sections: [
      {
        heading: "1. Peta Jalan Praktik Hari 31 dan Seterusnya (Lanjutan)",
        paragraphs: [
          "Website ini dirancang agar bisa terus kamu kembangkan tanpa kehilangan progres 30 hari pertamamu. Di tab 'Update Materi (31+)' di atas, kamu bisa langsung menulis materi Hari 31, 32, 33... atau mengimpor paket materi format JSON."
        ],
        bullets: [
          "Hari 31-35 (Usulan): Praktik lab gratis dengan Autopsy & The Sleuth Kit menggunakan image latihan publik (seperti Digital Corpora / CFReDS NIST).",
          "Hari 36-40 (Usulan): Praktik bedah Windows Registry & Timeline menggunakan Eric Zimmerman Tools (MFTECmd, PECmd, Registry Explorer).",
          "Hari 41-45 (Usulan): Praktik analisis PCAP nyata di Wireshark & tantang diri di platform latihan DFIR (CyberDefenders / LetsDefend / Blue Team Labs Online).",
          "Hari 46+ (Usulan): Praktik Volatility 3 pada memory dump kasus malware."
        ]
      },
      {
        heading: "2. Cara Menambah Materi Hari 31 Sekarang atau Nanti",
        bullets: [
          "Klik tab 'Update Materi (31+)' di navigasi atas.",
          "Pilih 'Tambah Materi Hari Baru' (otomatis mengisi Hari ke-31), atau pakai fitur 'Import JSON' dengan template yang sudah disediakan.",
          "Jangan lupa klik 'Ekspor Cadangan Lengkap' secara berkala agar catatan, stopwatch, dan materi barumu tersimpan aman sebagai file."
        ]
      }
    ],
    glossary: [
      { term: "CFReDS / Digital Corpora", def: "Repositori dataset forensic image legal dan gratis dari NIST/peneliti untuk latihan di rumah." },
      { term: "Lab Virtual (VM)", def: "Komputer simulasi (VirtualBox/VMware) yang aman dipakai untuk mencoba tool forensik dan membuka sampel." }
    ],
    practice: {
      title: "Tugas Akhir Hari 30",
      steps: [
        "Buka tab 'Grafik Belajar' untuk melihat total jam belajarmu selama 30 hari ini.",
        "Tulis di catatan Hari 30 topik mana dari Fase 1-5 yang paling ingin kamu perdalam di Hari 31.",
        "Coba buka tab 'Update Materi (31+)' untuk melihat formulir penambahan materi lanjutan."
      ]
    },
    checklist: [
      "Saya memahami gambaran besar seluruh domain CHFI dari nol.",
      "Saya tahu cara melihat grafik progres dan menambah materi Hari 31+ di website ini."
    ],
    quiz: [
      {
        question: "Di mana sumber latihan disk image legal yang aman dan gratis untuk memulai praktik Hari 31+?",
        options: [
          "Dataset publik seperti NIST CFReDS atau Digital Corpora",
          "Menyerang laptop tetangga tanpa izin",
          "Mengklik lampiran email spam di kotak masuk"
        ],
        answerIndex: 0,
        explanation: "NIST CFReDS dan Digital Corpora menyediakan skenario image legal untuk belajar DFIR."
      },
      {
        question: "Agar seluruh progres stopwatch, catatan, kuis, dan materi Hari 31+ tidak hilang jika pindah laptop/browser, fitur apa di website ini yang harus digunakan?",
        options: [
          "Ekspor Cadangan Lengkap (JSON) di tab Update Materi",
          "Membersihkan riwayat browser",
          "Mematikan stopwatch"
        ],
        answerIndex: 0,
        explanation: "Ekspor JSON menyimpan cadangan seluruh data lokal ke komputer kamu."
      },
      {
        question: "Kombinasi sikap utama seorang investigator CHFI setelah menguasai dasar 30 hari adalah:",
        options: [
          "Menjaga integritas bukti, mencatat audit trail, dan melaporkan fakta secara objektif",
          "Selalu menghapus bukti setelah selesai memeriksa",
          "Mengabaikan zona waktu log"
        ],
        answerIndex: 0,
        explanation: "Integritas bukti, keterulangan proses, dan objektivitas adalah fondasi seluruh karier DFIR."
      }
    ],
    sources: [
      "EC-Council CHFI Official Blueprint",
      "NIST CFReDS (Computer Forensics Reference Data Sets)"
    ]
  }
];

window.OSINT_CURRICULUM_PART2 = [
  {
    day: 16,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "SANS SEC487 Day 4: Wireless OSINT",
    title: "Wireless OSINT Dasar: Bagaimana Nama Wi-Fi (SSID/BSSID) Menunjukkan Lokasi",
    estimatedMinutes: 30,
    summary: "Mengenal bagaimana basis data pemetaan sinyal Wi-Fi publik (seperti WiGLE) dapat menghubungkan nama router atau alamat MAC dengan lokasi geografis fisik.",
    analogy: "Setiap router Wi-Fi di kafe atau kantor memancarkan dua identitas ke udara: nama Wi-Fi-nya (SSID, misal 'KopiKenangan_Lantai2') dan kode pabrik uniknya (BSSID / MAC Address). Mobil pemetaan jalanan atau aplikasi relawan mencatat koordinat GPS setiap sinyal Wi-Fi yang lewat ke dalam peta raksasa publik (seperti WiGLE). Jika nama Wi-Fi sebuah kafe sangat unik, posisi fisiknya di dunia nyata sering ikut terlacak!",
    sections: [
      {
        heading: "1. SSID vs BSSID dalam Wireless OSINT",
        bullets: [
          "SSID: nama jaringan Wi-Fi yang muncul di daftar layar HP (bisa kembar seperti 'TP-Link_1234' atau unik seperti 'KlinikSehatBandung').",
          "BSSID: alamat MAC fisik antena router (hampir selalu unik sedunia).",
          "WiGLE.net: basis data crowdsourced publik yang memetakan jutaan titik akses Wi-Fi dan menara seluler beserta koordinat GPS perkiraannya."
        ]
      },
      {
        heading: "2. Kasus Penggunaan Sah di Investigasi",
        paragraphs: [
          "Jika dalam sebuah foto atau laporan teknis terlihat nama jaringan Wi-Fi unik di latar belakang layar atau di log perangkat (bahkan di Registry/log laptop pada kasus Digital Forensik!), investigator bisa mengecek apakah SSID/BSSID unik tersebut tercatat di peta WiGLE untuk memperkirakan di kota atau gedung mana perangkat pernah terhubung."
        ]
      }
    ],
    glossary: [
      { term: "SSID", def: "Service Set Identifier, nama jaringan nirkabel (Wi-Fi) yang terbaca oleh pengguna." },
      { term: "BSSID", def: "Basic Service Set Identifier, alamat MAC perangkat keras radio titik akses Wi-Fi." },
      { term: "WiGLE", def: "Wireless Geographic Logging Engine, basis data peta publik lokasi titik akses Wi-Fi dan menara seluler." }
    ],
    practice: {
      title: "Latihan Pemula Hari 16",
      steps: [
        "Perhatikan nama-nama Wi-Fi di sekitarmu hari ini. Mana yang berpotensi membocorkan lokasi/identitas pemilik (misal 'Kantor_Akuntansi_Lantai3') vs nama netral yang aman?",
        "Tulis di catatanmu bagaimana temuan SSID di Windows Registry (CHFI) dapat dipadukan dengan WiGLE (OSINT) untuk melacak lokasi koneksi terakhir."
      ]
    },
    checklist: [
      "Saya bisa membedakan SSID dan BSSID.",
      "Saya paham cara kerja peta publik WiGLE untuk verifikasi lokasi pasif."
    ],
    quiz: [
      {
        question: "Apa perbedaan utama antara SSID dan BSSID pada sebuah router Wi-Fi?",
        options: [
          "SSID adalah nama jaringan yang bisa dinamai bebas, sedangkan BSSID adalah alamat MAC fisik radio router",
          "SSID adalah kabel LAN, BSSID adalah password Wi-Fi",
          "Keduanya adalah kata sandi enkripsi"
        ],
        answerIndex: 0,
        explanation: "SSID adalah label nama yang tampil di perangkat, sedangkan BSSID adalah alamat MAC perangkat keras access point."
      },
      {
        question: "Basis data publik berbasis kontribusi pengguna yang memetakan koordinat GPS jutaan sinyal Wi-Fi di seluruh dunia adalah:",
        options: [
          "WiGLE",
          "Volatility",
          "Archive.today"
        ],
        answerIndex: 0,
        explanation: "WiGLE (Wireless Geographic Logging Engine) memetakan lokasi SSID dan BSSID secara publik."
      },
      {
        question: "Mengapa nama SSID unik yang terlihat di foto layar laptop bisa membantu investigasi geolokasi?",
        options: [
          "Karena jika nama SSID tersebut unik dan pernah terpetakan di WiGLE, koordinat lokasinya dapat ditemukan",
          "Karena nama SSID berisi alamat IP rumah",
          "Karena Wi-Fi selalu memakai GPS"
        ],
        answerIndex: 0,
        explanation: "SSID unik yang terdata di WiGLE dapat mempersempit lokasi geografis tempat foto diambil."
      }
    ],
    sources: [
      "SANS SEC487 Day 4: Wireless Network Information Gathering via OSINT",
      "WiGLE Documentation"
    ]
  },
  {
    day: 17,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "SANS SEC487 Day 4: Government, Public & Corporate Records",
    title: "Riset Perusahaan, Pemerintah & Catatan Publik (Due Diligence)",
    estimatedMinutes: 35,
    summary: "Mengenal cara memeriksa legalitas badan usaha, struktur direksi, merek dagang, dan catatan resmi pemerintah secara terbuka.",
    analogy: "Sebelum bekerja sama dengan rekan bisnis baru atau memeriksa keaslian toko online besar, analis tidak hanya percaya pada desain situs web yang rapi. Mereka mengecek akta pendaftaran perusahaan di catatan resmi negara (seperti registri badan hukum, pajak, merek dagang, atau laporan bursa saham) untuk memastikan perusahaan itu nyata dan siapa penanggung jawabnya.",
    sections: [
      {
        heading: "1. Jenis Catatan Publik Resmi yang Bernilai Tinggi",
        bullets: [
          "Registri Perusahaan Nasional & Global: seperti OpenCorporates, SEC EDGAR (AS), Companies House (Inggris), atau portal AHU / OSS resmi di Indonesia.",
          "Pangkalan Data Merek Dagang & Paten: mengungkap pemilik resmi merek dan alamat hukum pendaftar.",
          "Catatan Pengadaan / Tender Pemerintah & Daftar Sanksi: menunjukkan riwayat kontrak publik atau apakah entitas masuk daftar peringatan resmi (OJK, otoritas keuangan)."
        ]
      },
      {
        heading: "2. Mendeteksi Perusahaan Fiktif (Shell / Fake Company)",
        bullets: [
          "Alamat kantor di situs web ternyata alamat rumah kosong, kedai kopi, atau kotak pos bersama di Google Street View.",
          "Nomor pendaftaran badan hukum tidak ditemukan di registri resmi atau menyalin nomor milik perusahaan lain yang bergerak di bidang berbeda."
        ]
      }
    ],
    glossary: [
      { term: "Corporate Registry", def: "Basis data resmi pemerintah yang mencatat pendirian, alamat hukum, dan pengurus badan usaha." },
      { term: "Due Diligence", def: "Pemeriksaan latar belakang menyeluruh atas pihak atau perusahaan sebelum menjalin kerja sama atau transaksi." },
      { term: "OpenCorporates", def: "Basis data terbuka global terbesar yang menghimpun catatan resmi perusahaan dari ratusan yurisdiksi." }
    ],
    practice: {
      title: "Latihan Pemula Hari 17",
      steps: [
        "Coba cari profil satu perusahaan publik terbuka (seperti perusahaan teknologi besar) di OpenCorporates atau portal bursa efek.",
        "Catat 3 fakta verifikasi yang hanya ada di catatan resmi dibanding halaman 'About Us' di situs perusahaan itu sendiri."
      ]
    },
    checklist: [
      "Saya tahu perbedaan klaim di website perusahaan vs catatan resmi pemerintah/registri.",
      "Saya mengerti ciri awal perusahaan fiktif dengan mengecek alamat fisik dan nomor registrasi."
    ],
    quiz: [
      {
        question: "Cara terbaik memverifikasi apakah sebuah perusahaan benar-benar berbadan hukum dan masih aktif beroperasi adalah:",
        options: [
          "Mengecek langsung ke portal registri perusahaan resmi pemerintah atau basis data korporasi seperti OpenCorporates/SEC",
          "Melihat jumlah pengikut Instagram-nya saja",
          "Melihat apakah desain situs webnya rapi"
        ],
        answerIndex: 0,
        explanation: "Tampilan situs dan pengikut media sosial mudah dipalsukan; registri resmi pemerintah mencatat status hukum sebenarnya."
      },
      {
        question: "Jika sebuah perusahaan mengaku berkantor pusat di 'Gedung Menara Bisnis Lt. 20', pengecekan OSINT cepat untuk membuktikan gedung itu benar ada adalah:",
        options: [
          "Memeriksa alamat di peta jalan dan Street View serta mencocokkan daftar penyewa gedung",
          "Mengirim virus ke email perusahaan",
          "Menebak nomor teleponnya"
        ],
        answerIndex: 0,
        explanation: "Peta jalan dan Street View langsung memperlihatkan apakah alamat itu benar menara perkantoran atau lahan kosong."
      },
      {
        question: "Menurut silabus SANS SEC487 Day 4, untuk apa OSINT digunakan dalam proses bisnis perusahaan?",
        options: [
          "Pemantauan aset, pemahaman hierarki kepemilikan perusahaan, uji tuntas mitra (supply chain), dan pemeriksaan kebocoran informasi",
          "Mengganti gaji karyawan",
          "Menghapus catatan pajak"
        ],
        answerIndex: 0,
        explanation: "SEC487 Day 4 menekankan dukungan OSINT untuk corporate intelligence, supply chain, dan pelacakan aset."
      }
    ],
    sources: [
      "SANS SEC487 Day 4: Government, Public Records, and Business Intelligence"
    ]
  },
  {
    day: 18,
    phase: "Fase 3: Infrastruktur, Jaringan & Catatan Publik",
    chfiModule: "Review Fase 3: Infrastructure & Corporate Mapping",
    title: "Review Fase 3: Memetakan Infrastruktur & Identitas Organisasi",
    estimatedMinutes: 30,
    summary: "Menyatukan WHOIS/RDAP, DNS, IP/ASN, WiGLE, dan Corporate Records menjadi peta profil organisasi yang utuh.",
    analogy: "Jika sebuah organisasi adalah gedung, Fase 3 mengajarimu membaca akta tanahnya (WHOIS), papan layanan pos dan vendornya (DNS MX/TXT), perusahaan listrik pengelolanya (ASN), hingga izin usahanya di dinas pemerintah (Corporate Records).",
    sections: [
      {
        heading: "Alur Pemetaan Target Organisasi (Checklist Fase 3)",
        bullets: [
          "1. Cek umur domain & registrar di RDAP/WHOIS.",
          "2. Baca catatan A, MX, NS, dan TXT (SPF + token SaaS) pada DNS.",
          "3. Petakan alamat IP ke ASN untuk tahu penyedia cloud atau ISP-nya.",
          "4. Cek catatan badan hukum di registri resmi dan alamat fisik di peta."
        ]
      }
    ],
    glossary: [
      { term: "Attack Surface / Digital Footprint", def: "Keseluruhan domain, IP, subdomain, dan akun publik milik sebuah organisasi yang terlihat dari luar." }
    ],
    practice: {
      title: "Latihan Review Fase 3",
      steps: [
        "Tuliskan ringkasan bagaimana 4 sumber (WHOIS, DNS TXT, ASN, dan Registri Perusahaan) saling melengkapi saat mengaudit keaslian sebuah situs layanan keuangan."
      ]
    },
    checklist: [
      "Saya paham cara memetakan infrastruktur domain hingga badan hukumnya secara pasif.",
      "Saya siap masuk ke Fase 4: Media Sosial (SOCMINT), Metadata EXIF, dan Geolokasi."
    ],
    quiz: [
      {
        question: "Di antara pasangan informasi berikut, mana yang mengungkap penyedia email resmi suatu organisasi dan penyedia server cloud IP-nya?",
        options: [
          "DNS MX Record dan nomor ASN dari IP Record A",
          "Robots.txt dan Cookie browser",
          "EXIF foto dan Wayback Machine"
        ],
        answerIndex: 0,
        explanation: "MX mengungkap penyedia email; ASN dari IP pada A record mengungkap penyedia jaringan/cloud."
      },
      {
        question: "Mengapa mengecek tanggal daftar domain (WHOIS) harus selalu dipadukan dengan pengecekan registri perusahaan resmi?",
        options: [
          "Untuk memastikan klaim usia perusahaan selaras dengan keberadaan domain dan legalitas usahanya",
          "Untuk menghitung besar file HTML",
          "Untuk menghapus catatan DNS"
        ],
        answerIndex: 0,
        explanation: "Korelasi antar domain, infrastruktur, dan badan hukum mengungkap ketidakkonsistenan penipuan."
      },
      {
        question: "Prinsip utama seluruh teknik di Fase 3 agar aman secara hukum adalah:",
        options: [
          "Menggunakan catatan publik, API resmi registri, dan arsip pihak ketiga secara pasif tanpa memindai atau menerobos sistem target",
          "Menguji coba password login admin target",
          "Mengunduh database tertutup perusahaan"
        ],
        answerIndex: 0,
        explanation: "Seluruh pengumpulan infrastruktur OSINT dilakukan melalui sumber terbuka dan indeks pasif."
      }
    ],
    sources: [
      "SANS SEC487 Day 4 Synthesis"
    ]
  },
  {
    day: 19,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "SANS SEC487 Day 3 & Berkeley Protocol Chapter 3",
    title: "Pengenalan SOCMINT: Analisis Media Sosial Secara Sistematis & Etis",
    estimatedMinutes: 35,
    summary: "Belajar mengumpulkan dan menganalisis jejak publik dari platform media sosial (Social Media Intelligence) tanpa melanggar batas privasi dan aturan platform.",
    analogy: "Membaca media sosial untuk kesenangan itu seperti berjalan santai melihat etalase toko. SOCMINT itu seperti mengamati jam buka toko, pola komentar pelanggan, jenis bahasa yang dipakai pemilik, serta benda di latar belakang foto untuk memahami konteks sebuah peristiwa secara akurat.",
    sections: [
      {
        heading: "1. Apa yang Dianalisis di SOCMINT (Selain Isi Postingan)?",
        bullets: [
          "Pola Waktu Unggahan: jam berapa akun paling aktif? (Membantu memperkirakan zona waktu pengguna!).",
          "Bahasa, Dialek & Kosakata: istilah lokal atau format tanggal (DD/MM vs MM/DD) memberi petunjuk latar wilayah.",
          "Interaksi & Jejaring: siapa yang paling sering membalas atau disebut ulang (bisa mengungkap akun utama vs akun cadangan).",
          "Detail Visual di Foto/Video: seragam, struk, papan jalan, cuaca, refleksi kaca."
        ]
      },
      {
        heading: "2. Batas Etis & Teknis SOCMINT",
        paragraphs: [
          "Hormati pengaturan privasi: jangan mengirim permintaan pertemanan dengan penipuan atau memaksa masuk ke grup tertutup tanpa kewenangan hukum. Di Berkeley Protocol, selalu verifikasi apakah unggahan media sosial itu asli, daur ulang kejadian lama (reposted old footage), atau akun parodi."
        ]
      }
    ],
    glossary: [
      { term: "SOCMINT", def: "Social Media Intelligence, cabang OSINT yang memproses informasi terbuka dari platform media sosial." },
      { term: "Chronological Pattern", def: "Analisis jam aktif unggahan akun untuk memperkirakan zona waktu atau rutinitas." },
      { term: "Reposted Footage", def: "Video atau foto kejadian lama dari tempat lain yang diunggah ulang seolah-olah terjadi hari ini." }
    ],
    practice: {
      title: "Latihan Pemula Hari 19",
      steps: [
        "Buka satu akun berita publik atau akun resmi taman kota/museum.",
        "Amati 5 unggahan terakhirnya tanpa login: catat pola jam unggah (UTC), gaya tagar, dan petunjuk lokasi fisik yang terlihat di fotonya."
      ]
    },
    checklist: [
      "Saya tahu aspek non-teks yang diamati di SOCMINT (pola jam, bahasa, latar foto, jejaring).",
      "Saya sadar pentingnya mengecek apakah konten media sosial adalah unggahan ulang kejadian lama."
    ],
    quiz: [
      {
        question: "Jika sebuah akun publik hampir selalu mengunggah status di antara pukul 01:00 hingga 15:00 UTC dan sepi di antara 16:00 hingga 23:00 UTC, perkiraan zona waktu pemilik akun tersebut adalah:",
        options: [
          "Sekitar Asia / Pasifik (misal UTC+7 sampai UTC+9, aktif pukul 08:00-22:00 waktu setempat dan tidur malam)",
          "Pasti di tengah Samudra Atlantik",
          "Akun tersebut tidak pernah tidur"
        ],
        answerIndex: 0,
        explanation: "Jam sepi 16:00-23:00 UTC bertepatan dengan pukul 23:00-06:00 WIB (UTC+7), waktu tidur normal."
      },
      {
        question: "Apa bahaya langsung mempercayai video viral peristiwa terkini di media sosial tanpa verifikasi?",
        options: [
          "Video tersebut bisa jadi rekaman kejadian bertahun-tahun lalu di negara lain yang diunggah ulang (reposted old footage)",
          "Video media sosial selalu memiliki resolusi 8K",
          "Video media sosial tidak bisa diputar di browser"
        ],
        answerIndex: 0,
        explanation: "Daur ulang video lama untuk memancing emosi adalah pola disinformasi paling umum di media sosial."
      },
      {
        question: "Mengapa kita perlu mengonversi seluruh jam posting media sosial ke standar UTC saat mencatatnya?",
        options: [
          "Karena setiap platform kadang menampilkan jam sesuai zona waktu lokal browser analis, bukan waktu kejadian sebenarnya",
          "Karena UTC lebih pendek penulisannya",
          "Agar postingan otomatis terhapus"
        ],
        answerIndex: 0,
        explanation: "Normalisasi UTC mencegah kesalahan kronologi saat menggabungkan bukti dari beberapa platform dan negara."
      }
    ],
    sources: [
      "SANS SEC487 Day 3: Social Media Intelligence (SOCMINT) Methodologies",
      "Berkeley Protocol Chapter 3: Source and Content Verification"
    ]
  },
  {
    day: 20,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "SANS SEC487 Day 2 & 3: Username, Email & Phone Pivots",
    title: "Pencarian Username, Email & Nomor Telepon sebagai Titik Pivot",
    estimatedMinutes: 35,
    summary: "Memahami bagaimana satu username atau email dicari lintas ratusan platform secara otomatis maupun manual tanpa membuat kesalahan identifikasi.",
    analogy: "Banyak orang tanpa sadar memakai nama panggilan unik yang sama di 10 tempat berbeda: di GitHub, di toko game, di forum fotografi, hingga di bio media sosial. Seperti menemukan tanda tangan unik pelukis di beberapa kanvas berbeda, mencocokkan username unik lintas situs membantu merangkai jejak publik satu entitas.",
    sections: [
      {
        heading: "1. Teknik Pencarian Username (Username Enumeration)",
        bullets: [
          "Manual lewat dork: misalnya site:github.com \"username_unik\" atau \"username_unik\" di mesin pencari.",
          "Alat komunitas terkenal di pelatihan SANS SEC487: Sherlock, Maigret, atau WhatsMyName (memeriksa apakah username terdaftar di ratusan situs publik secara otomatis).",
          "Aturan Emas Verifikasi: alat otomatis sering memberi hasil False Positive (kebetulan namanya sama!). Selalu buka dan verifikasi manual minimal 2 ciri penguat!"
        ]
      },
      {
        heading: "2. Pola Penelusuran Email & Nomor Telepon",
        bullets: [
          "Di dunia bisnis, email sering mengikuti pola perusahaan (nama.belakang@perusahaan.com). Email juga bisa dicek di Gravatar (sering menyimpan foto profil publik terkait email) atau GitHub commit publik!",
          "Untuk nomor telepon resmi perusahaan/iklan, cek kode negara, kode area, serta pencarian nomor dalam berbagai format (0812-..., +62812..., 62812...) di dalam tanda kutip."
        ]
      }
    ],
    glossary: [
      { term: "Username Enumeration", def: "Proses mengecek keberadaan sebuah nama pengguna tertentu di berbagai situs web dan platform publik." },
      { term: "WhatsMyName / Sherlock", def: "Proyek open-source OSINT populer untuk mengecek ketersediaan username lintas platform." },
      { term: "Format Variance", def: "Menuliskan variasi format nomor telepon (+62, 08, spasi, tanda hubung) saat mencari di mesin pencari." }
    ],
    practice: {
      title: "Latihan Pemula Hari 20",
      steps: [
        "Uji pencarian variasinya di mesin pencari pada nomor layanan pelanggan resmi sebuah bank atau instansi pemerintah (contoh: \"1500xxx\" OR \"+62...\").",
        "Perhatikan bagaimana perbedaan spasi dan tanda hubung memengaruhi jumlah hasil yang ditemukan."
      ]
    },
    checklist: [
      "Saya tahu mengapa hasil alat pencari username otomatis selalu wajib dicek manual.",
      "Saya mengerti pentingnya mencoba berbagai format penulisan nomor telepon di mesin pencari."
    ],
    quiz: [
      {
        question: "Jika alat otomatis (seperti Sherlock) menemukan username 'bintang99' aktif di 45 situs web berbeda, apa kesimpulan yang paling tepat?",
        options: [
          "Ke-45 akun itu belum tentu milik orang yang sama; analis wajib memeriksa manual tiap profil untuk mencari bukti penguat",
          "Pasti 100% semuanya milik orang yang sama",
          "Alat tersebut rusak karena seharusnya hanya 1 situs"
        ],
        answerIndex: 0,
        explanation: "Nama pendek atau umum mudah sekali terdaftar oleh puluhan orang berbeda di internet."
      },
      {
        question: "Saat mencari nomor telepon publik sebuah perusahaan di mesin pencari, mengapa kita perlu memakai operator OR dengan format berbeda (misal \"021-555-1234\" OR \"+62 21 555 1234\")?",
        options: [
          "Karena setiap situs web menulis format tanda hubung, spasi, dan kode negara secara berbeda",
          "Agar Google mencari lebih cepat 100 kali",
          "Karena angka nol dilarang oleh DNS"
        ],
        answerIndex: 0,
        explanation: "Mesin pencari memperlakukan tanda hubung dan kode negara berbeda jika memakai tanda kutip persis."
      },
      {
        question: "Di lingkungan pengembang perangkat lunak, di mana alamat email asli seorang developer sering kali terekam secara publik?",
        options: [
          "Pada metadata riwayat commit Git publik (seperti GitHub)",
          "Pada gambar PNG di desktop",
          "Pada kabel HDMI"
        ],
        answerIndex: 0,
        explanation: "Riwayat Git menyimpan nama dan email penulis commit secara publik kecuali pengguna mengaktifkan alamat privat."
      }
    ],
    sources: [
      "SANS SEC487 Day 2-3: Pivoting People Data (Usernames, Emails, Phones)",
      "WhatsMyName OSINT Project Methodology"
    ]
  },
  {
    day: 21,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "SANS SEC487 Day 3: Extracting Metadata from Images & Files",
    title: "Metadata Foto & Dokumen: Membaca EXIF, Penulis PDF & ExifTool",
    estimatedMinutes: 35,
    summary: "Memahami informasi tersembunyi di dalam file foto (merek kamera, waktu foto, kadang koordinat GPS) dan file PDF/Office (nama penulis, software pembuat).",
    analogy: "Ketika kamu memotret bunga dengan HP atau mengekspor file PDF, perangkatmu menempelkan stiker catatan kecil di balik file itu: 'Difoto pakai Samsung S24, 26 Nov 2026 jam 15:04, lokasi GPS sekian' atau 'Dokumen ditulis oleh Budi memakai Microsoft Word 365'. Metadata itu seperti label pabrik di balik baju!",
    sections: [
      {
        heading: "1. Apa Saja Isi Metadata Foto (EXIF) & Dokumen?",
        bullets: [
          "Foto Asli (EXIF): merek & tipe kamera/HP, tanggal & jam pengambilan (Date/Time Original), pengaturan lensa, serta terkadang koordinat lintang/bujur GPS!",
          "Dokumen PDF / DOCX / XLSX: nama Author (sering terbawa otomatis dari nama akun Windows/Office!), nama perusahaan, versi software pembuat, serta tanggal pembuatan & modifikasi."
        ]
      },
      {
        heading: "2. Fakta Penting di Media Sosial & Alat ExifTool",
        bullets: [
          "Platform besar (Instagram, X/Twitter, WhatsApp mode normal, Facebook) otomatis MENGHAPUS data EXIF GPS demi privasi pengguna saat foto diunggah.",
          "Namun foto yang dikirim sebagai 'Document' di WhatsApp, diunggah mentah ke blog/forum pribadi, atau file PDF laporan yang dicari lewat Google Dork (`filetype:pdf`) sering masih menyimpan metadata lengkap!",
          "Alat standar industri gratis untuk melihat metadata di OSINT maupun Digital Forensik adalah **ExifTool** (karya Phil Harvey)."
        ]
      }
    ],
    glossary: [
      { term: "EXIF", def: "Exchangeable Image File Format, standar metadata yang disematkan kamera/smartphone ke dalam file foto dan audio." },
      { term: "ExifTool", def: "Aplikasi command-line gratis lintas platform paling akurat untuk membaca dan menganalisis metadata puluhan jenis file." },
      { term: "Metadata Stripping", def: "Proses penghapusan otomatis metadata oleh media sosial saat pengguna mengunggah foto." }
    ],
    practice: {
      title: "Latihan Pemula Hari 21",
      steps: [
        "Ambil satu foto asli dari kameramu sendiri di komputer (bukan hasil unduhan WhatsApp/Instagram), klik kanan -> Properties -> tab Details (Windows) atau Get Info (Mac).",
        "Lihat data merek kamera, resolusi, dan tanggal pemotretan yang tertanam di dalamnya. Bandingkan dengan foto yang dikirim lewat media sosial (hampir semuanya kosong!)."
      ]
    },
    checklist: [
      "Saya tahu apa saja metadata yang bisa muncul di EXIF foto dan properti file PDF/Office.",
      "Saya mengerti mengapa foto dari Instagram/X hampir selalu kehilangan EXIF GPS-nya.",
      "Saya mengenal tool ExifTool."
    ],
    quiz: [
      {
        question: "Mengapa kamu hampir tidak pernah menemukan koordinat GPS asli di dalam foto yang diunduh langsung dari Instagram atau X (Twitter)?",
        options: [
          "Karena platform media sosial besar melakukan Metadata Stripping (menghapus data EXIF) saat gambar diunggah dan dikompres",
          "Karena kamera HP tidak pernah mencatat GPS",
          "Karena format JPG tidak mendukung EXIF"
        ],
        answerIndex: 0,
        explanation: "Platform media sosial menghapus EXIF saat pemrosesan unggahan demi privasi dan penghematan ukuran file."
      },
      {
        question: "Jenis file apa yang ditemukan lewat Google Dork (filetype:pdf / filetype:docx) yang sering kali masih membocorkan nama pembuat atau username komputer pengarangnya?",
        options: [
          "Dokumen PDF, Word (.docx), dan Excel (.xlsx)",
          "File gambar PNG di Instagram",
          "Halaman HTML polos tanpa script"
        ],
        answerIndex: 0,
        explanation: "Dokumen Office dan PDF sering menyimpan field Author/Creator secara otomatis."
      },
      {
        question: "Alat open-source standar yang dipakai baik di OSINT (SEC487) maupun Digital Forensik untuk membaca seluruh tag metadata file adalah:",
        options: [
          "ExifTool",
          "Wireshark",
          "RDAP"
        ],
        answerIndex: 0,
        explanation: "ExifTool mendukung pembacaan metadata dari ratusan format gambar, video, audio, dan dokumen."
      }
    ],
    sources: [
      "SANS SEC487 Day 3: Extracting & Exploiting Metadata",
      "ExifTool by Phil Harvey Documentation"
    ]
  },
  {
    day: 22,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "SANS SEC487 Day 3 & Bellingcat Geolocation Guide",
    title: "Geolokasi Visual Bagian 1: Membaca Petunjuk Lingkungan di Dalam Foto",
    estimatedMinutes: 35,
    summary: "Belajar menentukan di negara atau kota mana sebuah foto diambil hanya dari petunjuk visual di dalam gambar (tanpa mengandalkan EXIF GPS), plus Lab Geolokasi.",
    analogy: "Ketika tidak ada koordinat GPS di file foto, analis geolokasi (IMINT) bekerja seperti detektif di ruangan asing: perhatikan bahasa papan toko, warna dan bentuk plat nomor kendaraan, sisi jalan tempat mobil melaju (kiri vs kanan), bentuk tiang listrik, dan tanaman di pinggir jalan. Satu per satu petunjuk menyempitkan wilayah dunia dari jutaan kilometer persegi menjadi satu persimpangan jalan!",
    sections: [
      {
        heading: "1. Lima Petunjuk Emas Geolokasi Pemula",
        bullets: [
          "Bahasa & Tulisan: aksara, ejaan khas (misal bahasa Melayu vs Indonesia, atau tanda jalan berdwibahasa), serta kode telepon lokal di spanduk toko.",
          "Aturan Lalu Lintas & Plat Nomor: mobil berjalan di sisi KIRI (Indonesia, Jepang, Inggris, Australia) atau KANAN (AS, sebagian besar Eropa); warna dasar plat nomor (hitam/putih di Indonesia, kuning di belakang di Inggris, strip biru EU di Eropa).",
          "Infrastruktur Jalan & Tiang Listrik: jenis tiang beton berlubang, rambu lalu lintas, marka jalan, atau penutup selokan.",
          "Landmark & Pegunungan di Latar: bentuk menara, kubah masjid/gereja khas wilayah, jembatan, atau siluet gunung untuk mencocokkan sudut pandang (Line of Sight).",
          "Reverse Image Search: memakai Google Lens, Yandex Images, atau Bing Visual Search pada potongan bangunan/monumen unik di foto."
        ]
      }
    ],
    interactiveLab: "osint-geo",
    glossary: [
      { term: "Geolocation (IMINT)", def: "Proses menemukan lokasi geografis sebenarnya di dunia nyata dari sebuah foto atau video berdasarkan bukti visual dan peta." },
      { term: "Reverse Image Search", def: "Mencari gambar atau potongan objek serupa di internet menggunakan file gambar sebagai kueri." },
      { term: "Line of Sight", def: "Garis pandang kamera terhadap dua atau lebih objek di foto untuk menentukan posisi berdiri fotografer di peta." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 22",
      steps: [
        "Selesaikan Lab Detektif Petunjuk Geolokasi Visual di halaman ini untuk menyimpulkan negara/wilayah dari beberapa petunjuk foto.",
        "Latihan aman di sekitar rumah: lihat satu foto wisata kota dari portal berita resmi dan identifikasi minimal 3 petunjuk lokasi di dalamnya sebelum membaca caption berita."
      ]
    },
    checklist: [
      "Saya hafal minimal 4 kategori petunjuk visual untuk mempersempit negara/kota di sebuah foto.",
      "Saya sudah menyelesaikan Lab Geolokasi Visual."
    ],
    quiz: [
      {
        question: "Jika sebuah foto tanpa metadata EXIF memperlihatkan mobil berjalan di sisi KIRI jalan, rambu memakai aksara Latin berimbuhan bahasa Melayu/Indonesia, dan spanduk bertuliskan nomor kode '+62', kesimpulan paling masuk akal adalah:",
        options: [
          "Foto diambil di Indonesia",
          "Foto diambil di Amerika Serikat",
          "Foto diambil di Prancis"
        ],
        answerIndex: 0,
        explanation: "Kemudi kiri jalan + bahasa Indonesia + kode telepon negara +62 merujuk kuat ke Indonesia."
      },
      {
        question: "Mengapa fitur memotong gambar (cropping) hanya pada gedung atau monumen unik saat melakukan Reverse Image Search sering lebih berhasil dibanding mengunggah seluruh foto?",
        options: [
          "Agar algoritma pencarian fokus mencocokkan bentuk arsitektur unik tanpa terganggu kerumunan orang atau langit di sekitarnya",
          "Karena Google melarang gambar ukuran besar",
          "Karena cropping mengembalikan EXIF GPS"
        ],
        answerIndex: 0,
        explanation: "Memotong objek unik di latar belakang meningkatkan akurasi pencarian visual terhadap gedung atau landmark tersebut."
      },
      {
        question: "Apa fungsi mengamati posisi dua gedung (satu di depan kanan, satu jauh di belakang kiri) dalam teknik Line of Sight?",
        options: [
          "Menentukan titik sudut berdiri kamera di atas peta satelit",
          "Menghitung harga tanah gedung",
          "Mengetahui merek kamera fotografer"
        ],
        answerIndex: 0,
        explanation: "Menarik garis lurus antar dua objek dari tampilan foto ke peta satelit mengungkap arah dan posisi kamera."
      }
    ],
    sources: [
      "SANS SEC487 Day 3: Geolocation Techniques & Imagery",
      "Bellingcat Online Investigation Toolkit: Geolocation Guides"
    ]
  },
  {
    day: 23,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "Berkeley Protocol Chapter 3 & Chronolocation",
    title: "Geolokasi Bagian 2: Citra Satelit Historis & Chronolocation (Bayangan Matahari)",
    estimatedMinutes: 35,
    summary: "Mengenal cara memverifikasi kapan sebuah foto diambil memakai peta satelit historis dan arah panjang bayangan matahari (SunCalc).",
    analogy: "Sebuah toko di kota mungkin baru dicat biru pada tahun 2024 dan dibongkar pada 2025. Dengan melihat peta satelit historis di Google Earth Pro, kamu bisa membuktikan apakah foto bangunan biru itu benar diambil tahun 2024. Bahkan lebih keren lagi: bayangan tiang lampu di tanah berfungsi seperti jam matahari raksasa untuk menebak jam berapa foto itu dijepret!",
    sections: [
      {
        heading: "1. Memanfaatkan Citra Satelit Historis (Google Earth Pro / Sentinel)",
        bullets: [
          "Penggaris Waktu Satelit: Google Earth Pro (gratis di desktop) memiliki tombol Historical Imagery untuk memutar mundur foto satelit suatu kota bertahun-tahun ke belakang.",
          "Cocok untuk memverifikasi pembangunan gedung, perubahan jalan, kerusakan pascabencana, atau apakah sebuah video klaim 'kejadian hari ini' sebenarnya memperlihatkan gedung yang sudah lama runtuh."
        ]
      },
      {
        heading: "2. Pengenalan Chronolocation dengan Bayangan (SunCalc)",
        bullets: [
          "Jika lokasi foto sudah ditemukan di peta dan tanggalnya diketahui (atau sebaliknya), arah jatuhnya bayangan tiang/orang menunjukkan posisi matahari di langit.",
          "Alat seperti SunCalc.org membantu analis melihat ke arah mana bayangan seharusnya jatuh pada jam tertentu di koordinat tersebut, sehingga bisa menguji konsistensi waktu foto!"
        ]
      }
    ],
    glossary: [
      { term: "Chronolocation", def: "Proses menentukan perkiraan tanggal atau jam pengambilan foto/video menggunakan petunjuk bayangan, cuaca, dan perubahan fisik." },
      { term: "Historical Satellite Imagery", def: "Rekaman foto udara/satelit dari berbagai tanggal masa lalu untuk melacak perubahan fisik suatu tempat." },
      { term: "SunCalc", def: "Alat visualisasi posisi matahari dan arah bayangan berdasarkan koordinat lokasi serta tanggal/jam." }
    ],
    practice: {
      title: "Latihan Pemula Hari 23",
      steps: [
        "Buka peta satelit atau Google Maps di sekitar stadion atau alun-alun kotamu. Perhatikan ke arah mana bayangan atap atau tiang lampu jatuh di foto satelit itu.",
        "Buka suncalc.org, ketik nama kotamu, dan gerakkan penggeser jam dari pagi (08:00) ke sore (16:00) untuk melihat bagaimana arah bayangan bergerak!"
      ]
    },
    checklist: [
      "Saya mengerti bagaimana perubahan bangunan di citra satelit historis membantu memverifikasi tanggal kejadian.",
      "Saya paham prinsip dasar Chronolocation menggunakan arah bayangan matahari."
    ],
    quiz: [
      {
        question: "Proses memverifikasi perkiraan jam atau tanggal pengambilan sebuah foto dengan memeriksa arah serta panjang bayangan matahari disebut:",
        options: [
          "Chronolocation",
          "WHOIS Lookup",
          "Data Wiping"
        ],
        answerIndex: 0,
        explanation: "Chronolocation memadukan posisi geografis, tanggal, dan sudut matahari (seperti lewat SunCalc) untuk menguji waktu pengambilan gambar."
      },
      {
        question: "Seseorang mengunggah foto klaim peristiwa hari ini yang memperlihatkan jembatan utuh berdiri, padahal citra satelit historis menunjukkan jembatan tersebut telah dibongkar 2 tahun lalu. Apa artinya?",
        options: [
          "Foto tersebut berasal dari masa sebelum pembongkaran (lebih dari 2 tahun lalu), bukan kejadian hari ini",
          "Citra satelit pasti salah",
          "Jembatan tersebut tumbuh kembali dalam semalam"
        ],
        answerIndex: 0,
        explanation: "Perubahan fisik permanen di citra satelit menjadi batas waktu (before/after) yang sangat kuat."
      },
      {
        question: "Fitur apa di Google Earth Pro yang membantu analis melihat kondisi lahan atau gedung dari tahun-tahun sebelumnya?",
        options: [
          "Historical Imagery (Slider Waktu)",
          "Prefetch Analyzer",
          "SPF Validator"
        ],
        answerIndex: 0,
        explanation: "Historical Imagery menyimpan arsip citra satelit lintas tahun."
      }
    ],
    sources: [
      "Berkeley Protocol Chapter 3: Geospatial & Chronological Analysis",
      "Bellingcat Guide: Chronolocation & SunCalc"
    ]
  },
  {
    day: 24,
    phase: "Fase 4: SOCMINT, Metadata & Geolokasi",
    chfiModule: "Review Fase 4: Verifikasi Konten Viral",
    title: "Review Fase 4: Daftar Periksa 5 Langkah Cek Kebenaran Foto & Video Viral",
    estimatedMinutes: 30,
    summary: "Merangkai SOCMINT, metadata, geolokasi, dan chronolocation menjadi panduan praktis membongkar berita atau foto palsu di dunia nyata.",
    analogy: "Saat melihat foto heboh di grup WhatsApp atau media sosial, analis pemula tidak langsung ikut menyebarkannya. Ia memakai 5 filter verifikasi ala Berkeley Protocol sebelum percaya.",
    sections: [
      {
        heading: "5 Pertanyaan Verifikasi Konten (Berkeley Protocol Chapter 3)",
        bullets: [
          "1. Siapa Sumber Pertama? Apakah akun pengunggah saksi mata asli atau hanya pengunggah ulang anonim?",
          "2. Pernah Muncul Sebelumnya? Uji dengan Reverse Image Search (Google Lens / Yandex).",
          "3. Di Mana Lokasinya? Cocokkan rambu, bangunan, dan bahasa di foto dengan peta satelit & Street View.",
          "4. Kapan Terjadinya? Cek cuaca historis di tanggal klaim (apakah di video hujan deras padahal hari itu cerah?) dan arah bayangan matahari.",
          "5. Masih Ada Metadata? Jika file mentah tersedia, periksa memakai ExifTool."
        ]
      }
    ],
    glossary: [
      { term: "Verification Triangulation", def: "Mengonfirmasi keaslian konten dengan minimal tiga dimensi bukti independen: sumber, lokasi, dan waktu." }
    ],
    practice: {
      title: "Latihan Review Fase 4",
      steps: [
        "Catat 5 langkah verifikasi konten viral di catatanmu agar bisa langsung dipakai kapan saja keluargamu bertanya 'Ini berita benar atau hoaks?'."
      ]
    },
    checklist: [
      "Saya hafal 5 pertanyaan verifikasi konten visual dari Berkeley Protocol.",
      "Saya siap masuk ke Fase 5: Data Breach, Dark Web, Disinformasi, Link Analysis & Laporan OSINT."
    ],
    quiz: [
      {
        question: "Jika sebuah video diklaim direkam di Kota A pada 10 Juli siang dengan kondisi banjir dan badai petir, pengecekan sederhana apa yang langsung membantu verifikasi waktu?",
        options: [
          "Mengecek arsip cuaca historis Kota A pada 10 Juli dan membandingkan landmark jalan di peta",
          "Mengganti nama file video menjadi .pdf",
          "Mematikan Wi-Fi"
        ],
        answerIndex: 0,
        explanation: "Arsip cuaca historis dan kesesuaian landmark adalah trik cepat verifikasi klaim waktu dan tempat."
      },
      {
        question: "Menurut Berkeley Protocol, verifikasi konten pengguna (UGC) mencakup tiga pilar pemeriksaan yaitu:",
        options: [
          "Analisis sumber (source), analisis isi/konten (content), dan analisis teknis/metadata",
          "Analisis warna, ukuran font, dan harga kuota",
          "Analisis disk, RAM, dan BIOS"
        ],
        answerIndex: 0,
        explanation: "Berkeley Protocol Chapter 3 membagi verifikasi menjadi Source analysis, Content analysis, dan Technical/Metadata analysis."
      },
      {
        question: "Manakah alat gratis yang tepat untuk mengonfirmasi apakah sebuah foto pernah terbit di berita tahun 2019?",
        options: [
          "Reverse Image Search (Google Images / Yandex / TinEye)",
          "Wireshark",
          "Regedit"
        ],
        answerIndex: 0,
        explanation: "Reverse image search menemukan kemunculan foto yang sama di artikel lama."
      }
    ],
    sources: [
      "Berkeley Protocol Chapter 3: Verification of User-Generated Content",
      "SANS SEC487 Day 3 Synthesis"
    ]
  },
  {
    day: 25,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "SANS SEC487 Day 5: Data Breaches & Credential Dumps",
    title: "Menangani Kebocoran Data (Data Breach) Secara Etis & Profesional",
    estimatedMinutes: 35,
    summary: "Memahami bagaimana email/password dari insiden peretasan lama beredar di database kebocoran data, cara memeriksanya secara legal (HIBP), dan batas hukum penggunaannya.",
    analogy: "Jika ada bank atau toko online yang perusahaannya dibobol pencuri tahun lalu, daftar email dan password penggunanya kadang beredar di internet. Tim keamanan perusahaan memeriksa apakah email karyawannya masuk dalam daftar bocoran itu supaya karyawan segera mengganti password yang sama! Tapi ingat: mencoba login ke akun orang lain memakai password bocoran tetap tindakan kejahatan (Credential Stuffing)!",
    sections: [
      {
        heading: "1. Peran Data Breach dalam OSINT Perusahaan & Investigasi",
        bullets: [
          "Layanan legal bereputasi seperti Have I Been Pwned (HIBP) memungkinkan organisasi memantau apakah email domain kantornya (@perusahaan.com) pernah muncul dalam insiden kebocoran publik tanpa memaparkan password mentah.",
          "Dalam investigasi penipu atau aktor ancaman, database breach kadang memuat hubungan antara alamat email lama dan username lama, namun analis harus sangat berhati-hati atas aspek legal dan keaslian datanya."
        ]
      },
      {
        heading: "2. Batas Hukum Tegas (SANS SEC487 Day 5)",
        bullets: [
          "JANGAN PERNAH menggunakan password dari kebocoran data untuk mencoba masuk ke akun mana pun (itu ilegal!).",
          "Jangan mengunduh atau menyebarluaskan file dump data pribadi warga secara sembarangan (melanggar aturan perlindungan data/UU PDP & Data Minimization)."
        ]
      }
    ],
    glossary: [
      { term: "Data Breach", def: "Insiden bocornya basis data sensitif (email, hash password, data pengguna) dari sebuah sistem ke pihak tidak berwenang." },
      { term: "HIBP (Have I Been Pwned)", def: "Layanan gratis tepercaya karya Troy Hunt untuk mengecek apakah suatu email atau domain pernah terdampak kebocoran data." },
      { term: "Credential Stuffing", def: "Tindakan ilegal mencoba pasangan email dan password dari kebocoran lama ke situs lain." }
    ],
    practice: {
      title: "Latihan Pemula Hari 25",
      steps: [
        "Buka situs resmi https://haveibeenpwned.com dan cek alamat email belajarmu sendiri.",
        "Jika muncul di daftar insiden lama, perhatikan informasi apa saja yang ikut bocor (email, username, atau password) dan pastikan kamu memakai password berbeda + 2FA di setiap layanan!"
      ]
    },
    checklist: [
      "Saya tahu cara memakai Have I Been Pwned secara aman untuk audit akun pribadi atau organisasi sendiri.",
      "Saya paham batas hukum keras: dilarang mencoba password bocoran ke akun siapa pun."
    ],
    quiz: [
      {
        question: "Apa tujuan sah seorang analis OSINT atau tim keamanan mengecek kebocoran data di layanan seperti Have I Been Pwned untuk organisasinya?",
        options: [
          "Mengetahui akun karyawan mana yang email/kredensialnya pernah terekspos agar bisa segera direset dan diamankan dengan 2FA",
          "Mengambil password rekan kerja untuk membaca email mereka",
          "Menjual daftar email ke pengiklan"
        ],
        answerIndex: 0,
        explanation: "Pemantauan breach oleh organisasi bertujuan mitigasi risiko pengambilalihan akun."
      },
      {
        question: "Tindakan mengambil pasangan email-password dari kebocoran situs A lalu mencobanya untuk login ke situs B disebut:",
        options: [
          "Credential Stuffing (ilegal jika dilakukan pada akun pihak lain)",
          "Chronolocation",
          "Certificate Transparency"
        ],
        answerIndex: 0,
        explanation: "Credential stuffing memanfaatkan kebiasaan orang memakai ulang password yang sama di banyak situs."
      },
      {
        question: "Prinsip Berkeley Protocol mana yang mengingatkan agar analis tidak menimbun salinan penuh dump data pribadi masyarakat dari insiden kebocoran?",
        options: [
          "Data Minimization & Legality",
          "Line of Sight",
          "Clock Skew"
        ],
        answerIndex: 0,
        explanation: "Data Minimization melarang pengumpulan dan penyimpanan data pribadi berlebih yang tidak relevan dan berisiko hukum."
      }
    ],
    sources: [
      "SANS SEC487 Day 5: Handling Data Breaches & Credential Dumps",
      "Have I Been Pwned Documentation"
    ]
  },
  {
    day: 26,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "SANS SEC487 Day 5: Dark Web & Cross-Jurisdictional Issues",
    title: "Dark Web OSINT & Tantangan Lintas Negara",
    estimatedMinutes: 30,
    summary: "Memahami bagaimana organisasi memantau kebocoran merek/data di Dark Web secara aman dan mengapa perbedaan hukum antarnegara sangat penting di OSINT.",
    analogy: "Jika pasar biasa terbuka terang di pinggir jalan raya (Surface Web), Dark Web itu seperti lorong bawah tanah yang hanya bisa dimasuki lewat pintu gerbang khusus (jaringan Tor). Analis tidak masuk ke sana untuk bertransaksi atau mengunduh file berbahaya; mereka cukup memantau secara terisolasi apakah nama perusahaan atau data pelanggannya sedang ditawarkan di papan pengumuman ancaman.",
    sections: [
      {
        heading: "1. Konsep Aman Riset Dark Web di SANS SEC487",
        bullets: [
          "Selalu pakai sistem terisolasi (VM bersih khusus, tanpa file pribadi, jangan unduh file asing atau aktifkan script berbahaya).",
          "Jangan pernah berinteraksi, mendaftar transaksi ilegal, atau menukar uang dengan aktor kejahatan.",
          "Banyak indeks dan layanan Threat Intelligence legal sudah memantau pengumuman ransomware/kebocoran secara terkurasi sehingga pemula tak perlu menjelajah langsung."
        ]
      },
      {
        heading: "2. Isu Lintas Negara (Cross-Jurisdictional)",
        paragraphs: [
          "Di OSINT, satu klik dapat menembus batas negara: server berada di Jerman, pendaftar domain di Amerika, dan target di Asia. Hal yang dianggap data publik sah di satu negara (misalnya catatan pengadilan tertentu di AS) belum tentu boleh disebarkan ulang di negara dengan hukum privasi ketat seperti Uni Eropa (GDPR) atau Indonesia (UU PDP). Selalu cek yurisdiksi hukum yang berlaku."
        ]
      }
    ],
    glossary: [
      { term: "Tor (.onion)", def: "Jaringan anonim terenkripsi berlapis; alamat layanannya berakhir dengan .onion." },
      { term: "Jurisdiction", def: "Wilayah berlakunya aturan hukum dan perlindungan data tertentu pada informasi atau subjek yang diteliti." }
    ],
    practice: {
      title: "Latihan Pemula Hari 26",
      steps: [
        "Catat 3 aturan keamanan mutlak jika suatu hari di pekerjaanmu kamu ditugaskan memantau kebocoran merek perusahaan di forum ancaman.",
        "Tuliskan perbedaan aturan privasi data di dua negara yang pernah kamu dengar (misalnya GDPR Eropa dan UU Perlindungan Data Pribadi Indonesia)."
      ]
    },
    checklist: [
      "Saya paham tujuan sah pemantauan Dark Web di dunia korporat/keamanan.",
      "Saya mengerti mengapa perbedaan hukum antarnegara memengaruhi apa yang boleh dikumpulkan dan dilaporkan."
    ],
    quiz: [
      {
        question: "Mengapa seorang analis OSINT harus memperhatikan perbedaan yurisdiksi hukum antarnegara (Cross-Jurisdictional Issues)?",
        options: [
          "Karena data yang dianggap bebas dipublikasikan di satu negara dapat dilindungi oleh undang-undang privasi ketat (seperti GDPR/UU PDP) di negara lain",
          "Karena HTML hanya berfungsi di Amerika Serikat",
          "Karena DNS tidak bekerja lintas benua"
        ],
        answerIndex: 0,
        explanation: "SANS SEC487 Day 5 menekankan bahwa regulasi privasi dan aturan akses data publik sangat bervariasi antarnegara."
      },
      {
        question: "Apa langkah pengamanan paling mendasar jika organisasi melakukan pemantauan ancaman di jaringan Tor?",
        options: [
          "Memakai VM terisolasi tanpa data pribadi, tidak mengunduh file berbahaya, dan hanya mengamati secara pasif",
          "Menggunakan laptop kerja utama sambil membuka email kantor",
          "Membeli sampel data dari penjual ilegal"
        ],
        answerIndex: 0,
        explanation: "Isolasi lingkungan dan pengamatan pasif mencegah infeksi malware dan pelanggaran hukum."
      },
      {
        question: "Domain khusus pada jaringan Tor umumnya menggunakan akhiran:",
        options: [
          ".onion",
          ".go.id",
          ".evtx"
        ],
        answerIndex: 0,
        explanation: "Hidden services pada jaringan Tor memakai alamat berakhiran .onion."
      }
    ],
    sources: [
      "SANS SEC487 Day 5: Introduction to Dark Web & International/Cross-Jurisdictional Issues"
    ]
  },
  {
    day: 27,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "NATO OSINT Handbook & Berkeley Protocol Verification",
    title: "Mendeteksi Disinformasi, Jaringan Bot & Manipulasi Media",
    estimatedMinutes: 30,
    summary: "Mengenal ciri akun otomatis/kampanye disinformasi terkoordinasi dan cara membedakan opini publik organik dari manipulasi opini.",
    analogy: "Jika ada 500 orang di alun-alun berbicara tentang produk yang sama pada detik yang persis sama dengan kalimat yang kata demi katanya identik, kemungkinan besar ada pengeras suara terkoordinasi di belakangnya, bukan obrolan alami warga.",
    sections: [
      {
        heading: "Ciri-Ciri Operasi Disinformasi / Perilaku Tidak Otentik Terkoordinasi (CIB)",
        bullets: [
          "Pola waktu & kalimat identik (Copypasta): puluhan akun berbeda mengunggah kalimat, tagar, dan tautan persis sama dalam rentang detik atau menit.",
          "Tanggal pembuatan akun berkelompok: banyak akun dibuat pada minggu atau bulan yang sama sebelum sebuah isu mencuat.",
          "Foto profil sintetis atau curian: cek foto profil dengan Reverse Image Search untuk melihat apakah fotonya diambil dari foto stok atau wajah buatan komputer (AI-generated face sering punya ciri simetri mata/telinga/latar aneh).",
          "Sumber berita palsu/kloning: perhatikan nama domain yang meniru media besar (contoh: kompas-berita-terkini.xyz bukan kompas.com!)."
        ]
      }
    ],
    glossary: [
      { term: "Disinformation", def: "Informasi keliru yang sengaja dibuat dan disebarkan untuk menyesatkan publik." },
      { term: "CIB", def: "Coordinated Inauthentic Behavior, jaringan akun terkoordinasi yang menyamar seolah-olah gerakan warga organik." },
      { term: "Typosquatting Domain", def: "Nama domain situs palsu yang dibuat sangat mirip dengan nama media atau lembaga tepercaya." }
    ],
    practice: {
      title: "Latihan Pemula Hari 27",
      steps: [
        "Saat melihat sebuah tautan berita heboh yang dibagikan di internet hari ini, periksa terlebih dahulu alamat domain persisnya dan tanggal pembuatan situs tersebut (konsep WHOIS Hari 13).",
        "Catat 3 tanda yang bisa membantu membedakan portal berita asli dengan situs kloning penyebar hoaks."
      ]
    },
    checklist: [
      "Saya tahu ciri perilaku tidak otentik terkoordinasi (Copypasta, kloning domain, kluster pembuatan akun).",
      "Saya mengerti beda Misinformation (keliru tidak sengaja) dan Disinformation (sengaja menyesatkan)."
    ],
    quiz: [
      {
        question: "Apa indikasi paling kuat dari jaringan akun bot atau kampanye terkoordinasi (CIB) di media sosial?",
        options: [
          "Banyak akun yang tanggal pembuatannya berdekatan mengunggah kalimat dan tautan persis sama pada waktu hampir bersamaan",
          "Satu orang salah ketik satu huruf",
          "Dua teman mengomentari foto makanan"
        ],
        answerIndex: 0,
        explanation: "Keseragaman teks (copypasta), waktu serentak, dan usia akun berkelompok adalah pola klasik koordinasi tidak otentik."
      },
      {
        question: "Situs web dengan alamat 'detik-berita-resmi-2026.xyz' yang tampilannya meniru portal berita nasional terkenal adalah contoh teknik:",
        options: [
          "Domain Spoofing / Situs Tiruan",
          "Write Blocking",
          "Chronolocation"
        ],
        answerIndex: 0,
        explanation: "Domain tiruan meminjam kredibilitas nama besar untuk menyebarkan disinformasi atau phishing."
      },
      {
        question: "Apa perbedaan utama Disinformation dengan Misinformation?",
        options: [
          "Disinformation disebarkan dengan niat sengaja menyesatkan, sedangkan Misinformation adalah kesalahan informasi tanpa niat menipu",
          "Disinformation selalu berbentuk PDF",
          "Tidak ada perbedaan sama sekali"
        ],
        answerIndex: 0,
        explanation: "Niat sengaja (intent to deceive) membedakan disinformasi dari misinformasi."
      }
    ],
    sources: [
      "NATO OSINT Handbook: Disinformation Filtering",
      "Berkeley Protocol Chapter 3: Evaluating Authenticity"
    ]
  },
  {
    day: 28,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "ATP 2-22.9 & SANS SEC487 Day 2/6: Link Analysis & Grading",
    title: "Link Analysis & Latihan Penilaian Bukti Matriks NATO/ATP 2-22.9",
    estimatedMinutes: 35,
    summary: "Belajar memetakan hubungan antar entitas (orang, perusahaan, domain, IP) dalam grafik jaringan sederhana serta menguji keandalan bukti di Lab Matriks NATO.",
    analogy: "Setelah mengumpulkan 20 catatan terpisah tentang dua perusahaan, tiga domain, dan satu alamat kantor, membacanya dalam paragraf panjang bikin pusing. Link Analysis menggambarnya sebagai papan benang detektif: lingkaran untuk setiap Entitas (Orang, Domain, Perusahaan) dan garis penghubung untuk Relasinya ('terdaftar oleh', 'memakai IP sama', 'beralamat di'). Sekali lihat, pola tersembunyi langsung tampak!",
    sections: [
      {
        heading: "1. Dasar Menggambar Link Chart Sederhana",
        bullets: [
          "Nodes (Entitas): Orang, Organisasi, Domain, IP, Email, Alamat Fisik.",
          "Edges (Hubungan): misalnya 'Domain A --[memakai MX]--> Server X <--[dipakai juga oleh]-- Domain B'.",
          "Alat populer dari yang ringan sampai lanjutan: cukup kertas/draw.io untuk pemula, atau Maltego & Obsidian Canvas di tingkat lanjutan."
        ]
      }
    ],
    interactiveLab: "osint-nato",
    glossary: [
      { term: "Link Chart / Graph", def: "Diagram simpul (entitas) dan garis (hubungan) untuk memvisualisasikan keterkaitan antar temuan investigasi." },
      { term: "Entity Resolution", def: "Menentukan apakah dua simpul data sebenarnya merujuk pada satu entitas nyata yang sama." }
    ],
    practice: {
      title: "Latihan Lab Interaktif Hari 28",
      steps: [
        "Selesaikan Lab Matriks Evaluasi Sumber NATO / ATP 2-22.9 di bawah ini untuk melatih kedisiplinan memberi nilai A-F dan 1-6 pada 3 temuan OSINT."
      ]
    },
    checklist: [
      "Saya paham komponen Node dan Edge pada Link Analysis.",
      "Saya sudah menyelesaikan Lab Evaluasi Sumber NATO / ATP 2-22.9."
    ],
    quiz: [
      {
        question: "Di dalam diagram Link Analysis, apa fungsi utama garis penghubung (Edge) antara dua simpul (misal Domain A dan Perusahaan B)?",
        options: [
          "Menjelaskan jenis relasi faktual yang menghubungkan keduanya (contoh: 'terdaftar di WHOIS atas nama')",
          "Menghias diagram agar berwarna-warni",
          "Menghapus data lama"
        ],
        answerIndex: 0,
        explanation: "Setiap garis harus menyatakan fakta hubungan yang terverifikasi beserta sumbernya."
      },
      {
        question: "Jika Domain Penipu 1 dan Domain Penipu 2 kebetulan memakai alamat IP server yang sama di penyedia hosting umum shared hosting berbiaya murah, apakah keduanya pasti dibuat orang yang sama?",
        options: [
          "Belum tentu, karena di shared hosting ratusan situs milik orang berbeda berbagi satu alamat IP yang sama",
          "Ya, pasti 100% orang yang sama",
          "Satu IP hanya bisa menampung satu website selamanya"
        ],
        answerIndex: 0,
        explanation: "Shared hosting dan CDN (seperti Cloudflare) membagi 1 IP ke banyak pemilik berbeda sehingga bukan bukti kepemilikan tunggal."
      },
      {
        question: "Alat visualisasi grafik tautan terkenal yang sering dibahas untuk jenjang lanjutan OSINT adalah:",
        options: [
          "Maltego",
          "Disk Management",
          "Notepad"
        ],
        answerIndex: 0,
        explanation: "Maltego adalah tool link analysis terkenal untuk memetakan relasi domain, IP, orang, dan organisasi."
      }
    ],
    sources: [
      "U.S. Army ATP 2-22.9: Link Analysis & Source Evaluation",
      "SANS SEC487 Day 2 & 6: Analytic Workflows"
    ]
  },
  {
    day: 29,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "Berkeley Protocol Chapter 4 & ATP 2-22.9 Reporting",
    title: "Menulis Laporan Intelijen OSINT: Fakta Terverifikasi vs Penilaian Analis",
    estimatedMinutes: 35,
    summary: "Belajar menyusun laporan OSINT yang sah secara hukum, membedakan fakta mentah dari estimasi analis, serta menyertakan arsip dan hash SHA-256.",
    analogy: "Dalam laporan intelijen profesional, ada garis batas tebal antara 'Apa yang Benar-Benar Kami Lihat di Bukti' dengan 'Apa Dugaan/Kesimpulan Kami dari Bukti Itu'. Jika seorang hakim membaca laporanmu, ia harus bisa memisahkan fakta objektif dari tingkat keyakinanmu (misalnya: Kemungkinan Besar vs Belum Dapat Dipastikan).",
    sections: [
      {
        heading: "1. Struktur Laporan OSINT Standar (Berkeley Protocol & ATP 2-22.9)",
        bullets: [
          "Ringkasan Eksekutif & Tujuan (PIR): menjawab pertanyaan utama secara ringkas di halaman awal.",
          "Metodologi & Keterbatasan: alat yang dipakai, rentang tanggal pengumpulan (UTC), dan kendala (misal akun sudah dihapus sebelum diarsipkan).",
          "Temuan Faktual & Bukti Arsip: uraian fakta disertai ID arsip, URL sumber, tangkapan layar penuh, dan nilai hash SHA-256.",
          "Evaluasi Kepercayaan (Confidence Level): membedakan fakta terkonfirmasi dari penilaian analis (misal: Low / Moderate / High Confidence berdasarkan konsistensi sumber).",
          "Prinsip Menghindari Over-Classification (ATP 2-22.9): karena sumbernya terbuka, hindari menutup informasi yang sebenarnya publik secara berlebihan apabila laporan ditujukan untuk kolaborasi tim keamanan."
        ]
      }
    ],
    glossary: [
      { term: "Confidence Level", def: "Tingkat keyakinan analis (High/Moderate/Low) terhadap suatu kesimpulan berdasarkan kekuatan dan jumlah bukti independen." },
      { term: "Analytic Separation", def: "Memisahkan dengan tegas pernyataan fakta yang diamati vs interpretasi atau hipotesis analis." }
    ],
    practice: {
      title: "Latihan Pemula Hari 29",
      steps: [
        "Tuliskan contoh 2 kalimat di catatanmu: (1) satu kalimat FAKTA murni (menyebutkan tanggal UTC, sumber URL/arsip, dan angka), dan (2) satu kalimat PENILAIAN analis lengkap dengan tingkat keyakinannya (misal 'Dengan tingkat keyakinan sedang...')."
      ]
    },
    checklist: [
      "Saya paham mengapa laporan wajib memisahkan fakta yang diamati dari penilaian analis.",
      "Saya tahu komponen lampiran bukti OSINT (URL, waktu UTC, arsip web, SHA-256)."
    ],
    quiz: [
      {
        question: "Mengapa laporan OSINT profesional selalu membedakan antara 'Fakta Teramati' dan 'Penilaian Analis (Assessment)'?",
        options: [
          "Agar pengambil keputusan atau pengadilan tahu mana bukti objektif yang terverifikasi dan mana kesimpulan interpretatif beserta tingkat keyakinannya",
          "Agar jumlah halaman laporan lebih banyak",
          "Karena fakta tidak butuh sumber"
        ],
        answerIndex: 0,
        explanation: "Pemisahan fakta dan penilaian menjaga integritas ilmiah dan kepercayaan laporan intelijen."
      },
      {
        question: "Jika selama pencarian ditemukan keterbatasan (misalnya beberapa tautan sudah mati sebelum diarsipkan di Wayback Machine), bagaimana sikap yang benar menurut Berkeley Protocol Chapter 4?",
        options: [
          "Mencatat keterbatasan dan celah data tersebut secara jujur dan transparan di bagian metodologi laporan",
          "Mengarang isi halaman yang hilang agar laporan terlihat sempurna",
          "Menyembunyikan fakta bahwa tautan sudah mati"
        ],
        answerIndex: 0,
        explanation: "Transparansi tentang keterbatasan dan celah bukti adalah prinsip kunci Berkeley Protocol."
      },
      {
        question: "Apa yang dimaksud pencegahan 'Over-Classification' dalam doktrin OSINT ATP 2-22.9?",
        options: [
          "Tidak melabeli materi terbuka publik sebagai sangat rahasia secara berlebihan apabila justru menghambat berbagi informasi pertahanan",
          "Mengubah semua file menjadi PDF",
          "Menulis laporan tanpa huruf kapital"
        ],
        answerIndex: 0,
        explanation: "ATP 2-22.9 mengingatkan analis agar produk berbasis sumber terbuka tetap mudah dibagikan secara tepat guna."
      }
    ],
    sources: [
      "Berkeley Protocol Chapter 4: Reporting",
      "U.S. Army ATP 2-22.9: Dissemination & Avoiding Over-Classification"
    ]
  },
  {
    day: 30,
    phase: "Fase 5: Breach Data, Link Analysis & Laporan OSINT",
    chfiModule: "SANS SEC487 Day 6 Capstone & SANS SEC587 Roadmap",
    title: "Lulus OSINT Beginner & Peta Jalan Lanjutan Hari 31+",
    estimatedMinutes: 35,
    summary: "Merayakan penyelesaian 30 hari dasar OSINT dan menyiapkan materi Hari 31+ untuk praktik langsung (Trace Labs, Bellingcat Challenges, Maltego, dan automasi).",
    analogy: "Dalam 30 hari ini kamu sudah beralih dari pengguna internet biasa menjadi calon analis OSINT yang paham disiplin intelijen NATO/ATP 2-22.9, etika PBB Berkeley Protocol, dan teknik teknis SANS SEC487 (Dork, Web/SSL, DNS/ASN, SOCMINT, Metadata, Geolokasi, dan Pelaporan). Mulai Hari 31, saatnya mengasah jam terbang di skenario CTF dan studi kasus nyata yang legal!",
    sections: [
      {
        heading: "1. Peta Jalan Praktik OSINT Lanjutan (Hari 31+)",
        bullets: [
          "Hari 31-35 (Usulan): Latihan tantangan geolokasi & verifikasi legal (seperti Bellingcat Challenges atau latihan OSINT CTF pemula).",
          "Hari 36-40 (Usulan): Praktik otomatisasi pasif di VM riset memakai ExifTool, SpiderFoot / Recon-ng, atau Maltego Community Edition.",
          "Hari 41-45 (Usulan): Menggabungkan OSINT + Digital Forensik (CHFI): melacak IP/domain dari log firewall/email phishing di CHFI memakai WHOIS, ASN, CT Logs, dan VirusTotal Hash!",
          "Hari 46+ (Usulan): Topik lanjutan setara SANS SEC587 (API scraping etis, analisis jaringan korporat lintas negara, dan studi kasus maritim/penerbangan publik ADS-B/AIS)."
        ]
      },
      {
        heading: "2. Cara Menambah Materi OSINT Hari 31+ di Website Ini",
        bullets: [
          "Klik tab 'Update Materi (31+)' di atas.",
          "Pastikan memilih Jalur Materi: 'OSINT' di formulir editor atau siapkan file JSON materi lanjutan.",
          "Progres 30 hari CHFI dan 30 hari OSINT-mu tersimpan terpisah dan aman."
        ]
      }
    ],
    glossary: [
      { term: "OSINT CTF", def: "Kompetisi atau latihan simulasi Capture The Flag berbasis sumber terbuka legal untuk mengasah kecepatan dan ketelitian verifikasi." },
      { term: "SANS SEC587", def: "Pelatihan tingkat lanjutan SANS setelah SEC487 yang membahas otomatisasi, API, dan investigasi kompleks." }
    ],
    practice: {
      title: "Tugas Akhir OSINT Hari 30",
      steps: [
        "Buka tab 'Grafik Belajar' untuk melihat perbandingan progres dan jam belajarmu antara jalur CHFI dan OSINT.",
        "Tuliskan di catatan Hari 30: keterampilan OSINT mana yang paling ingin kamu latih lebih dalam di Hari 31+ (misal: Geolokasi, Infrastruktur DNS/CT, atau SOCMINT)."
      ]
    },
    checklist: [
      "Saya memahami sinergi antara Digital Forensik (CHFI) dan OSINT.",
      "Saya tahu cara menambahkan materi OSINT Hari 31+ di tab Update Materi."
    ],
    quiz: [
      {
        question: "Bagaimana ilmu OSINT dan Digital Forensik (CHFI) saling melengkapi dalam satu investigasi insiden siber?",
        options: [
          "CHFI menemukan indikator (IP, domain, header email, hash malware) dari perangkat korban, lalu OSINT melacak sejarah domain, ASN, sertifikat, dan infrastruktur penyerang di sumber publik",
          "Keduanya saling bertentangan sehingga tidak boleh dipakai bersamaan",
          "OSINT menggantikan kebutuhan mengamankan bukti disk"
        ],
        answerIndex: 0,
        explanation: "IoC yang ditemukan dari artefak forensik menjadi Selector/Pivot Point yang sangat kuat untuk investigasi OSINT."
      },
      {
        question: "Setelah menuntaskan kurikulum dasar setara SANS SEC487, jalur pelatihan lanjutan resmi SANS yang berfokus pada otomatisasi & analisis OSINT kompleks adalah:",
        options: [
          "SANS SEC587",
          "RFC 3227",
          "FAT32"
        ],
        answerIndex: 0,
        explanation: "SANS SEC587 adalah kursus lanjutan setelah SEC487."
      },
      {
        question: "Prinsip paling utama yang tetap mengikat di semua level OSINT (pemula maupun lanjutan) adalah:",
        options: [
          "Menjaga legalitas, etika (Do No Harm), OPSEC, dan verifikasi sumber independen",
          "Selalu memakai akun pribadi agar cepat",
          "Langsung menyimpulkan tanpa bukti pembanding"
        ],
        answerIndex: 0,
        explanation: "Disiplin hukum, etika, OPSEC, dan verifikasi silang adalah fondasi seluruh karier OSINT."
      }
    ],
    sources: [
      "SANS SEC487 Day 6 Capstone & SANS SEC587 Overview",
      "Berkeley Protocol & NATO OSINT Handbook Synthesis"
    ]
  }
];

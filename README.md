# Catatan Lab DFIR & OSINT (Kurikulum Praktik 60 Hari)

Website belajar interaktif pribadi untuk mempelajari **Digital Forensik (CHFI)** dan **Open-Source Intelligence (OSINT)** selama **60 hari per jalur**. Hari 31–60 berfokus pada praktik: membaca bukti latihan, mengambil dua keputusan di lab, menghasilkan catatan kerja, dan mengerjakan kuis. Materi serta lab dapat dibuka offline setelah halaman terpasang dan tersimpan di perangkat.

---

## Dua Jalur Kurikulum Resmi

Di bagian kiri atas website tersedia pemilih jalur (**Digital Forensik (CHFI)** dan **OSINT**). Progres hari selesai, checklist, nilai kuis, catatan pribadi, log stopwatch, dan materi buatan untuk masing-masing jalur tersimpan secara **terpisah**.

### 1. Jalur Digital Forensik (CHFI) - Hari 1 s.d. 60
Dirancang untuk pemula nol pengalaman dengan materi bertahap lintas 10 fase:
- **Fase 1 (Hari 1-6): Fondasi & Bukti Digital** - Peran DFIR, Order of Volatility (RFC 3227), Hash SHA-256, Chain of Custody, Write Blocker, dan akuisisi forensik.
- **Fase 2 (Hari 7-12): Sistem Berkas & Artefak Windows** - Hex/Magic Bytes, sistem file NTFS ($MFT) vs FAT32, File Carving, Registry (`USBSTOR`), Event Logs, Prefetch, dan LNK/Jump Lists.
- **Fase 3 (Hari 13-18): Memori, Malware & Jaringan** - RAM/Memory Forensics (Volatility), artefak browser, log web/HTTP, Packet Capture (PCAP), dan identifikasi malware dasar.
- **Fase 4 (Hari 19-24): Email, Database & Cloud/Mobile** - Header Email & SPF/DKIM/DMARC, pengantar SQLite, Mobile Forensics, Cloud/SaaS logs, serta anti-forensics dasar.
- **Fase 5 (Hari 25-30): Timeline, Pelaporan & Lanjutan** - IoC, normalisasi waktu UTC, Timeline Analysis, struktur laporan forensik, simulasi kasus, dan peta jalan Hari 31+ (`SIFT`, `Autopsy`, `Volatility 3`, `NIST CFReDS`).
- **Fase 6–10 (Hari 31–60): Praktik Kasus** - penanganan bukti, jejak sistem, jaringan dan pesan, analisis lanjutan, korelasi, serta laporan kasus mandiri. Tiap hari memiliki bukti latihan dan tugas tertulis yang dapat dikerjakan langsung di browser.

**Sumber Referensi Resmi Jalur DFIR:**
- EC-Council Computer Hacking Forensic Investigator (**CHFI**) Module Curriculum
- **NIST SP 800-86** (*Guide to Integrating Forensic Techniques into Incident Response*)
- **IETF RFC 3227** (*Guidelines for Evidence Collection and Archiving*)
- Dokumentasi teknis Microsoft Windows Artifacts, **Eric Zimmerman Tools**, **The Sleuth Kit / Autopsy**, **Volatility 3**, dan **NIST CFReDS**

### 2. Jalur OSINT (Open-Source Intelligence) - Hari 1 s.d. 60
Dirancang dari nol menggunakan materi pelatihan dan doktrin resmi militer, PBB, dan pelatihan industri:
- **Fase 1 (Hari 1-6): Fondasi OSINT & OPSEC** - Definisi OSINT vs PAI, Siklus Intelijen, Matriks Evaluasi Sumber NATO (`A-F` / `1-6`), 5 prinsip Berkeley Protocol, OPSEC/ruang riset terisolasi, arsip web (Wayback Machine, WARC, SHA-256), dan Investigation Plan.
- **Fase 2 (Hari 7-12): Mesin Pencari, Situs Web & Pivot** - Google Dorking (`site:`, `filetype:`, `inurl:`, `intitle:`), multi-search engine, `robots.txt` & Google Analytics Tracking ID, Certificate Transparency Logs (`crt.sh`), serta teknik Pivoting & Validasi (menghindari False Positive).
- **Fase 3 (Hari 13-18): Infrastruktur, Jaringan & Catatan Publik** - WHOIS/RDAP & Historical WHOIS, rekaman DNS (`A`, `MX`, `TXT`/SPF, `CNAME`), IP & ASN, Shodan/Censys pasif, Wireless OSINT (`SSID`/`BSSID` & WiGLE), serta riset badan usaha/pemerintah (`OpenCorporates`, registri resmi).
- **Fase 4 (Hari 19-24): SOCMINT, Metadata & Geolokasi** - Analisis media sosial etis (SOCMINT), pivot username/email/telepon, metadata foto EXIF & dokumen (`ExifTool`), Geolokasi visual (bahasa, rambu, plat, arah lalu lintas), serta Citra Satelit Historis & Chronolocation (`SunCalc`).
- **Fase 5 (Hari 25-30): Breach Data, Link Analysis & Laporan OSINT** - Penanganan Data Breach etis (`Have I Been Pwned`), pemantauan Dark Web pasif & hukum lintas negara (GDPR/UU PDP), deteksi disinformasi/CIB, Link Analysis (`Node`/`Edge`), penulisan laporan OSINT sesuai Berkeley Protocol, serta peta jalan Hari 31+ (Bellingcat Challenges, Maltego, `SANS SEC587`).
- **Fase 6–10 (Hari 31–60): Praktik Kasus** - rencana riset, arsip sumber, pencarian dan infrastruktur publik, dokumen dan peta, verifikasi media, peta hubungan, serta laporan. Contoh kasus memakai sumber dan identitas fiktif.

**Sumber Referensi Resmi Jalur OSINT:**
- **NATO Open Source Intelligence Handbook** (2001) & *NATO OSINT Reader*
- **U.S. Army ATP 2-22.9** (*Open-Source Intelligence*)
- **SANS SEC487** (*Open-Source Intelligence Gathering and Analysis*, Day 1-6 Syllabus)
- **UN OHCHR & UC Berkeley Human Rights Center - Berkeley Protocol** (*on Digital Open Source Investigations*)
- Panduan teknis **Bellingcat Online Investigation Toolkit**, **ICANN RDAP**, **IETF RFC 9162 / 9309**, dan dokumentasi **ExifTool**

---

## Fitur Aplikasi

- **Lab Interaktif Setiap Hari**: 120 lab harian untuk Hari 1–60 pada kedua jalur. Hari 31–60 meminta pengguna memilih petunjuk utama dari tiga potongan bukti dan menentukan pemeriksaan berikutnya. Umpan balik muncul segera. Sembilan lab khusus tetap tersedia:
  - **DFIR (5 Lab):** Generator & Verifikator Hash SHA-256 (Hari 3), Validator Chain of Custody (Hari 4), Inspektor Magic Bytes File Lokal/Sampel (Hari 11), Detektif Header Email Phishing (Hari 22), dan Penyusun Timeline & Normalisasi UTC (Hari 29).
  - **OSINT (4 Lab):** Pembangun Kueri Google Dork (Hari 7), Inspektor Rekaman DNS & Cloud/SaaS (Hari 14), Detektif Petunjuk Geolokasi Visual (Hari 22), dan Matriks Evaluasi Sumber NATO `A-F / 1-6` (Hari 28).
- **Stopwatch Belajar + Catat Manual**: Mengukur durasi belajar per materi, dapat dijeda/lanjutkan, serta tetap aman jika halaman di-refresh (`localStorage`).
- **Grafik & Analitik Belajar (Per Jalur)**: Grafik batang 14 hari terakhir vs target harian (SVG interaktif), progres per fase kurikulum, peta waktu per hari, streak konsistensi, dan riwayat sesi.
- **Materi Harian Lengkap**: Analogi pemula, penjelasan bertahap, glosarium istilah, latihan aman, checklist interaktif, kuis 3 soal pada setiap hari dengan pembahasan dan skor tersimpan, serta kotak catatan pribadi tersimpan otomatis. Tombol di awal materi membawa pembaca langsung ke lab dan kuis.
- **Edit Materi & Backup JSON**: Formulir visual untuk mengedit Hari 1–60 atau menambah Hari 61+, terpisah per jalur. Materi kustom yang sudah dibuat tetap diutamakan. Tersedia impor/ekspor JSON dan cadangan penuh.
- **Mode Terang & Mode Gelap**: Desain kontras tinggi lulus standar keterbacaan WCAG AA dan responsif di desktop, tablet, dan ponsel.

---

## Cara Menjalankan di HP (Gratis Tanpa Beli Domain)

Aplikasi ini sudah mendukung **PWA (Progressive Web App)** sehingga bisa dibuka dan dipasang di layar utama HP Android maupun iPhone **tanpa membeli domain**, bahkan bisa dipakai **offline**! Pilih salah satu dari 2 cara gratis di bawah ini:

### Opsi 1: Hosting Gratis (GitHub Pages / Cloudflare Pages / Netlify) + Mode Offline HP (Paling Praktis)
Cocok jika ingin membuka aplikasi dari HP kapan saja, di mana saja, **tanpa menyalakan laptop**:
1. Buat akun gratis di [GitHub](https://github.com) lalu buat repository baru (misal `belajar-dfir-osint`).
2. Unggah seluruh isi folder `DF/` ini (`index.html`, `manifest.webmanifest`, `sw.js`, folder `styles/`, `data/`, `js/`, `icons/`) ke repository tersebut.
3. Masuk ke **Settings > Pages** di repository GitHub, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Kamu langsung mendapat link HTTPS gratis seperti `https://username.github.io/belajar-dfir-osint/` (tidak perlu beli domain!).
5. Buka link tersebut di **Chrome (Android)** atau **Safari (iPhone)**:
   - Di Chrome Android: klik tombol **Pasang di HP** di pojok kanan atas website (atau menu titik tiga browser > **Tambahkan ke Layar Utama / Install App**).
   - Di Safari iPhone: tekan tombol **Share** (ikon panah ke atas) > **Add to Home Screen**.
6. Setelah terpasang, Service Worker (`sw.js`) otomatis menyimpan materi ke memori HP sehingga website bisa dibuka seperti aplikasi HP **walaupun kuota/Wi-Fi sedang mati**.

### Opsi 2: Buka di HP Lewat Wi-Fi / Hotspot Laptop (100% Lokal, Tanpa Upload)
Cocok jika tidak ingin mengunggah folder ke internet sama sekali:
1. Pastikan laptop dan HP terhubung ke **Wi-Fi rumah yang sama** (atau nyalakan Hotspot HP lalu sambungkan laptop ke hotspot HP).
2. Di folder proyek di laptop, klik dua kali file **`buka-dari-hp.bat`**.
3. Jika Windows menanyakan izin Firewall, centang *Private networks* lalu klik **Allow access**.
4. Skrip akan menampilkan alamat seperti `http://192.168.1.12:8080`. Ketik persis alamat itu di Chrome/Safari HP untuk langsung belajar.

> **Cara Memindahkan Progres antara Laptop & HP:** Karena browser menyimpan progres di memori masing-masing perangkat (`localStorage`), klik **Edit Materi > Ekspor Cadangan Lengkap**, kirim file `.json`-nya ke perangkat satunya (via WhatsApp/Drive/kabel), lalu impor kembali lewat **Impor File JSON**.

---

## Cara Menjalankan di Laptop

Aplikasi menggunakan HTML, CSS, dan JavaScript murni tanpa ketergantungan server atau CDN eksternal:

1. Klik dua kali file `index.html` untuk membukanya langsung di browser modern (Chrome, Edge, Firefox), **atau**
2. Jalankan server statis lokal jika diinginkan:
   ```bash
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.

> **Catatan Penyimpanan Lokal:** Seluruh progres dan catatan disimpan di `localStorage` browser pada perangkat ini (`dfir_notebook_state_v1` dan `dfir_notebook_theme`). Gunakan tombol **Ekspor Cadangan Lengkap** di tab **Edit Materi** secara berkala sebelum mengganti browser atau membersihkan data situs.

---

## Struktur Proyek

```text
DF/
├── index.html                        # Kerangka UI utama (topbar, pemilih jalur, stopwatch, panel)
├── manifest.webmanifest              # Konfigurasi PWA agar dapat dipasang sebagai aplikasi di HP
├── sw.js                             # Service Worker untuk caching offline di HP/browser
├── buka-dari-hp.bat                  # Launcher 1-klik membuka server lokal untuk HP via Wi-Fi
├── buka-dari-hp.ps1                  # Skrip PowerShell pencari IP Wi-Fi & server Python HTTP
├── DESIGN.md                         # Spesifikasi visual, palet warna WCAG AA, dan tipografi
├── README.md                         # Dokumentasi proyek ini
├── icons/
│   ├── icon.svg                      # Ikon vektor aplikasi
│   ├── icon-192.png                  # Ikon PWA 192x192
│   └── icon-512.png                  # Ikon PWA 512x512
├── styles/
│   └── main.css                      # Seluruh styling mode terang/gelap dan responsif
├── data/
│   ├── daily-labs.js                 # 60 simulasi lab Hari 1-30 untuk kedua jalur
│   ├── advanced-days.js              # Materi dan kasus interaktif Hari 31-60 untuk kedua jalur
│   ├── curriculum-part1.js           # Kurikulum DFIR / CHFI Hari 1-15
│   ├── curriculum-part2.js           # Kurikulum DFIR / CHFI Hari 16-30
│   ├── materi-lanjutan-template.json # Template impor JSON Hari 31+ untuk jalur DFIR
│   ├── osint-part1.js                # Kurikulum OSINT Hari 1-15
│   ├── osint-part2.js                # Kurikulum OSINT Hari 16-30
│   └── osint-lanjutan-template.json  # Template impor JSON Hari 31+ untuk jalur OSINT
└── js/
    ├── storage.js                    # Manajemen localStorage terpisah per jalur + validasi JSON
    ├── labs.js                       # 9 lab interaktif (5 DFIR + 4 OSINT) + pure-JS SHA-256
    ├── charts.js                     # Visualisasi grafik SVG, progres fase, heatmap, riwayat sesi
    ├── editor.js                     # Form editor Hari 1-60 dan Hari 61+, impor/ekspor JSON
    └── app.js                        # State management, routing jalur, stopwatch, PWA, navigasi
```

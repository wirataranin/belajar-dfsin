# DESIGN.md - Catatan Lab CHFI 30 Hari

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Identitas & Arah Visual
- **Nama Produk:** Catatan Lab DFIR (CHFI 30 Hari+)
- **Konsep:** Buku catatan lab forensik digital pribadi ("Buku Catatan Lab"). Terang sebagai mode bawaan (kertas arsip hangat) untuk kenyamanan membaca materi pemula jangka panjang, dilengkapi toggle Mode Gelap ("Ruang Gelap") yang teruji kontrasnya.
- **Motif Identitas:** Penomoran bukti forensik (`HARI 01/30`, `FASE 01`, `MODUL CHFI`) dengan tipografi monospace tabular khusus untuk cap waktu stopwatch, hash, dan artefak teknis.

## Palet Warna (R-29: 2 Warna Inti + 1 Aksen)
### Mode Terang (Default)
- **Canvas Utama:** `#F6F4EF` (Kertas hangat)
- **Permukaan Kartu:** `#FFFFFF` dan `#EDE9DF`
- **Teks Utama (Core 1):** `#1A1D21`
- **Teks Sekunder:** `#49505C`
- **Warna Struktural (Core 2):** `#1B3B5F` (Navy arsip)
- **Warna Aksen Tunggal:** `#9A3F06` (Amber tag bukti, kontras tinggi terhadap `#FFFFFF` dan `#F6F4EF`, dan putih `#FFFFFF` di atasnya)
- **Batas Kontainer:** `#C9C2B4` (dekoratif) dan `#6E675C` (batas kontrol interaktif >= 3:1)

### Mode Gelap (Toggle)
- **Canvas Utama:** `#111419`
- **Permukaan Kartu:** `#191E26` dan `#232A35`
- **Teks Utama (Core 1):** `#F1EFEA`
- **Teks Sekunder:** `#B8C0CC`
- **Warna Struktural (Core 2):** `#7AB3E8`
- **Warna Aksen Tunggal:** `#F59E0B` (teks gelap `#111419` di atas tombol aksen)
- **Batas Kontainer:** `#323B48` (dekoratif) dan `#768396` (batas kontrol interaktif >= 3:1)

## Tipografi (R-06)
- **Heading & UI:** `'Segoe UI', system-ui, -apple-system, sans-serif` (jelas, tidak menghambat render, bebas dependensi jaringan)
- **Judul Modul Editorial:** `Georgia, 'Cambria', serif` (memberi kesan buku panduan/jurnal belajar yang tenang)
- **Data Teknis & Stopwatch:** `'Cascadia Mono', 'Consolas', ui-monospace, monospace` khusus untuk stopwatch (`tabular-nums`), nilai hash, hex header, dan path forensik.

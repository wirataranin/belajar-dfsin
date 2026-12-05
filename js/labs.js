(function () {
  // Pure-JS SHA-256 fallback ensures hashing works even on file:// origins without crypto.subtle.
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    var mathPow = Math.pow;
    var maxWord = mathPow(2, 32);
    var lengthProperty = 'length';
    var i, j;
    var result = '';
    var words = [];
    var asciiBitLength = ascii[lengthProperty] * 8;
    var hash = (sha256Fallback.h = sha256Fallback.h || []);
    var k = (sha256Fallback.k = sha256Fallback.k || []);
    var primeCounter = k[lengthProperty];
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) {
          isComposite[i] = candidate;
        }
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;
    for (j = 0; j < words[lengthProperty]; ) {
      var w = words.slice(j, (j += 16));
      var oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15];
        var w2 = w[i - 2];
        var a = hash[0];
        var e = hash[4];
        var temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        var temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) {
        hash[i] = (hash[i] + oldHash[i]) | 0;
      }
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : '') + b.toString(16);
      }
    }
    return result;
  }

  async function computeSHA256(text) {
    var encoder = new TextEncoder();
    var bytes = encoder.encode(text);
    if (window.crypto && window.crypto.subtle) {
      try {
        var buf = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(buf))
          .map(function (b) { return b.toString(16).padStart(2, '0'); })
          .join('');
      } catch (e) {}
    }
    var binary = '';
    for (var i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return sha256Fallback(binary);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderHashLab(container) {
    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Generator Hash SHA-256</h3>' +
          '<span class="lab-badge">LAB HARI 03</span>' +
        '</div>' +
        '<p>Ketik atau ubah teks barang bukti di bawah ini. Coba ganti hanya 1 huruf dan lihat apakah sidik jari SHA-256 masih mirip atau berubah total.</p>' +
        '<div class="form-stack">' +
          '<div class="field-group">' +
            '<label for="lab-hash-input" class="field-label">Isi Dokumen Simulasi</label>' +
            '<textarea id="lab-hash-input" class="field-textarea field-mono">Barang Bukti #01: Transfer ke rekening 123456 sebesar Rp 5.000.000 disetujui.</textarea>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="button" id="lab-hash-pin-btn" class="btn btn-secondary">Kunci Sebagai Hash Asli</button>' +
            '<button type="button" id="lab-hash-tamper-btn" class="btn btn-secondary">Simulasikan Ubah 1 Angka</button>' +
          '</div>' +
          '<div class="lab-output" aria-live="polite">' +
            '<div><strong>SHA-256 Saat Ini:</strong></div>' +
            '<div id="lab-hash-current">Menghitung...</div>' +
            '<div id="lab-hash-pinned-row" style="margin-top:8px;"></div>' +
          '</div>' +
          '<div id="lab-hash-status" class="lab-feedback" hidden></div>' +
        '</div>' +
      '</div>';

    var input = container.querySelector('#lab-hash-input');
    var currentEl = container.querySelector('#lab-hash-current');
    var pinnedRow = container.querySelector('#lab-hash-pinned-row');
    var statusEl = container.querySelector('#lab-hash-status');
    var pinBtn = container.querySelector('#lab-hash-pin-btn');
    var tamperBtn = container.querySelector('#lab-hash-tamper-btn');
    var pinnedHash = null;

    async function updateHash() {
      var hash = await computeSHA256(input.value);
      currentEl.textContent = hash;
      if (pinnedHash) {
        pinnedRow.innerHTML = '<strong>Hash Asli Terkunci:</strong><br>' + escapeHTML(pinnedHash);
        statusEl.hidden = false;
        if (hash === pinnedHash) {
          statusEl.className = 'lab-feedback is-ok';
          statusEl.textContent = 'COCOK (100% Identik): Isi dokumen sama persis dengan bukti asli.';
        } else {
          statusEl.className = 'lab-feedback is-err';
          statusEl.textContent = 'TIDAK COCOK (Integritas Berubah): Ada perubahan pada data sehingga hash berubah total.';
        }
      }
    }

    input.addEventListener('input', updateHash);
    pinBtn.addEventListener('click', async function () {
      pinnedHash = await computeSHA256(input.value);
      updateHash();
    });
    tamperBtn.addEventListener('click', function () {
      if (input.value.indexOf('5.000.000') !== -1) {
        input.value = input.value.replace('5.000.000', '9.000.000');
      } else {
        input.value = input.value + ' ';
      }
      updateHash();
    });

    updateHash();
  }

  function renderCocLab(container) {
    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Validator Chain of Custody</h3>' +
          '<span class="lab-badge">LAB HARI 04</span>' +
        '</div>' +
        '<p>Uji kelengkapan formulir serah terima barang bukti laptop kantor. Lengkapi seluruh kolom wajib forensik lalu klik periksa.</p>' +
        '<form id="lab-coc-form" class="form-stack" novalidate>' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="coc-id" class="field-label">ID Barang Bukti</label>' +
              '<input id="coc-id" class="field-input" type="text" placeholder="Contoh: EVD-2026-001">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="coc-serial" class="field-label">Nomor Seri Perangkat</label>' +
              '<input id="coc-serial" class="field-input" type="text" placeholder="Contoh: SN-LNV-88412">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="coc-from" class="field-label">Diserahkan Oleh</label>' +
              '<input id="coc-from" class="field-input" type="text" placeholder="Nama dan jabatan penyerah">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="coc-to" class="field-label">Diterima Oleh</label>' +
              '<input id="coc-to" class="field-input" type="text" placeholder="Nama investigator penerima">' +
            '</div>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="coc-time" class="field-label">Waktu Serah Terima (beserta Zona Waktu)</label>' +
              '<input id="coc-time" class="field-input" type="text" placeholder="Contoh: 2026-11-26 14:30 UTC+7">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="coc-hash" class="field-label">Hash SHA-256 Bukti</label>' +
              '<input id="coc-hash" class="field-input field-mono" type="text" placeholder="64 karakter hex atau SHA-256 image">' +
            '</div>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Validasi Chain of Custody</button>' +
            '<button type="button" id="coc-fill-sample" class="btn btn-secondary">Isi Contoh Lengkap</button>' +
          '</div>' +
          '<div id="lab-coc-result" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#lab-coc-form');
    var resultEl = container.querySelector('#lab-coc-result');
    var fillBtn = container.querySelector('#coc-fill-sample');

    fillBtn.addEventListener('click', function () {
      container.querySelector('#coc-id').value = 'EVD-2026-001';
      container.querySelector('#coc-serial').value = 'SN-THINKPAD-9921';
      container.querySelector('#coc-from').value = 'Staff IT Keamanan';
      container.querySelector('#coc-to').value = 'Analis Forensik Pemula';
      container.querySelector('#coc-time').value = '2026-11-26 16:15 UTC+7';
      container.querySelector('#coc-hash').value = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var id = container.querySelector('#coc-id').value.trim();
      var serial = container.querySelector('#coc-serial').value.trim();
      var from = container.querySelector('#coc-from').value.trim();
      var to = container.querySelector('#coc-to').value.trim();
      var time = container.querySelector('#coc-time').value.trim();
      var hash = container.querySelector('#coc-hash').value.trim();

      var gaps = [];
      if (!id) gaps.push('ID Barang Bukti belum diisi.');
      if (!serial) gaps.push('Nomor Seri Perangkat belum dicatat.');
      if (!from || !to) gaps.push('Nama pihak penyerah dan penerima harus tercatat lengkap.');
      if (!time || !/(UTC|WIB|WITA|WIT|[+-]\d{1,2})/i.test(time)) {
        gaps.push('Waktu harus mencantumkan zona waktu (contoh: UTC+7 atau WIB) agar kronologi tidak ambigu.');
      }
      if (!/^[a-fA-F0-9]{64}$/.test(hash)) {
        gaps.push('Hash SHA-256 harus terdiri dari 64 karakter heksadesimal (0-9, a-f).');
      }

      resultEl.hidden = false;
      if (gaps.length === 0) {
        resultEl.className = 'lab-feedback is-ok';
        resultEl.textContent = 'SAH & LENGKAP: Formulir Chain of Custody memenuhi unsur identifikasi, rantai tangan, zona waktu, dan verifikasi SHA-256.';
      } else {
        resultEl.className = 'lab-feedback is-err';
        resultEl.textContent = 'BELUM SAH: ' + gaps.join(' ');
      }
    });
  }

  function identifyMagicBytes(bytes) {
    var hex = Array.from(bytes)
      .map(function (b) { return b.toString(16).toUpperCase().padStart(2, '0'); })
      .join(' ');
    var ascii = Array.from(bytes)
      .map(function (b) { return b >= 32 && b <= 126 ? String.fromCharCode(b) : '.'; })
      .join('');

    var detected = 'Format tidak dikenali di daftar dasar pemula (bisa jadi teks biasa atau format khusus).';
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
      detected = 'Gambar JPEG (.jpg/.jpeg) - Header FF D8 FF';
    } else if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
      detected = 'Gambar PNG (.png) - Header 89 50 4E 47 (.PNG)';
    } else if (bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) {
      detected = 'Dokumen PDF (.pdf) - Header 25 50 44 46 (%PDF)';
    } else if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
      detected = 'Arsip ZIP / Dokumen Office Modern (.zip, .docx, .xlsx) - Header 50 4B 03 04 (PK)';
    } else if (bytes.length >= 2 && bytes[0] === 0x4d && bytes[1] === 0x5a) {
      detected = 'Program Eksekusi Windows (.exe / .dll) - Header 4D 5A (MZ)';
    }
    return { hex: hex, ascii: ascii, detected: detected };
  }

  function renderMagicLab(container) {
    var samples = {
      fake_txt: {
        name: 'catatan_rahasia.txt (ekstensi disamarkan!)',
        bytes: [0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00, 0x04, 0x00, 0x00, 0x00, 0xff, 0xff, 0x00, 0x00]
      },
      fake_pdf: {
        name: 'foto_liburan.pdf (ekstensi disamarkan!)',
        bytes: [0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x01, 0x00, 0x48]
      },
      real_pdf: {
        name: 'tagihan_resmi.jpg (ekstensi disamarkan!)',
        bytes: [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37, 0x0d, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0d]
      },
      real_zip: {
        name: 'lampiran_dokumen.bin',
        bytes: [0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x06, 0x00, 0x08, 0x00, 0x00, 0x00, 0x21, 0x00, 0xab, 0xcd]
      }
    };

    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Inspektor Magic Bytes (File Signature)</h3>' +
          '<span class="lab-badge">LAB HARI 11</span>' +
        '</div>' +
        '<p>Pilih file sampel yang ekstensinya dimanipulasi, atau pilih file dari perangkatmu sendiri (dibaca lokal di browser, tidak dikirim ke internet).</p>' +
        '<div class="button-row" style="margin-bottom:14px;">' +
          '<button type="button" class="btn btn-secondary magic-sample-btn" data-sample="fake_txt">Cek catatan_rahasia.txt</button>' +
          '<button type="button" class="btn btn-secondary magic-sample-btn" data-sample="fake_pdf">Cek foto_liburan.pdf</button>' +
          '<button type="button" class="btn btn-secondary magic-sample-btn" data-sample="real_pdf">Cek tagihan_resmi.jpg</button>' +
          '<button type="button" class="btn btn-secondary magic-sample-btn" data-sample="real_zip">Cek lampiran_dokumen.bin</button>' +
        '</div>' +
        '<div class="field-group">' +
          '<label for="magic-file-input" class="field-label">Atau periksa 16 byte pertama file milikmu sendiri</label>' +
          '<input id="magic-file-input" type="file" class="field-input">' +
        '</div>' +
        '<div id="magic-output" class="lab-output" aria-live="polite">Pilih salah satu file di atas untuk melihat Hex Header dan tipe aslinya.</div>' +
      '</div>';

    var output = container.querySelector('#magic-output');

    function showResult(label, byteArray) {
      var info = identifyMagicBytes(byteArray);
      output.innerHTML =
        '<div><strong>Nama File:</strong> ' + escapeHTML(label) + '</div>' +
        '<div style="margin-top:6px;"><strong>16 Byte Awal (Hex):</strong> ' + escapeHTML(info.hex) + '</div>' +
        '<div style="margin-top:4px;"><strong>Teks ASCII:</strong> ' + escapeHTML(info.ascii) + '</div>' +
        '<div style="margin-top:8px;"><strong>Deteksi Asli:</strong> ' + escapeHTML(info.detected) + '</div>';
    }

    container.querySelectorAll('.magic-sample-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var s = samples[btn.getAttribute('data-sample')];
        if (s) showResult(s.name, s.bytes);
      });
    });

    container.querySelector('#magic-file-input').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var slice = file.slice(0, 16);
      var reader = new FileReader();
      reader.onload = function () {
        var arr = new Uint8Array(reader.result);
        showResult(file.name, arr);
      };
      reader.onerror = function () {
        output.textContent = 'Gagal membaca file lokal. Coba pilih file lain yang tidak dikunci sistem.';
      };
      reader.readAsArrayBuffer(slice);
    });
  }

  function renderEmailLab(container) {
    var rawHeader = [
      'Delivered-To: staf.keuangan@perusahaan-contoh.id',
      'Received: by mail.perusahaan-contoh.id with SMTP id x91; Thu, 26 Nov 2026 09:10:05 +0700',
      'Received: from mail-relay-99.penyerang-palsu.xyz ([198.51.100.77]) by mail.perusahaan-contoh.id; Thu, 26 Nov 2026 09:10:01 +0700',
      'Authentication-Results: mail.perusahaan-contoh.id; spf=fail (sender IP 198.51.100.77 not authorized); dkim=none; dmarc=fail',
      'Return-Path: <bounce-collector@penyerang-palsu.xyz>',
      'From: "Direktur Utama" <direktur@perusahaan-contoh.id>',
      'Reply-To: "Direktur Utama" <bayar-segera@penyerang-palsu.xyz>',
      'Subject: URGENT Transfer Vendor Hari Ini'
    ].join('\n');

    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Detektif Header Email Phishing</h3>' +
          '<span class="lab-badge">LAB HARI 22</span>' +
        '</div>' +
        '<p>Baca cuplikan header email mentah di bawah ini, lalu jawab pemeriksaan cepat untuk menemukan bukti pemalsuan.</p>' +
        '<pre class="code-snippet">' + escapeHTML(rawHeader) + '</pre>' +
        '<form id="email-lab-form" class="form-stack">' +
          '<div class="field-group">' +
            '<label for="email-ip-input" class="field-label">1. Berapa alamat IP server pengirim asal yang sebenarnya?</label>' +
            '<input id="email-ip-input" class="field-input field-mono" type="text" placeholder="Contoh: xxx.xxx.xxx.xxx">' +
          '</div>' +
          '<div class="field-group">' +
            '<label for="email-spf-select" class="field-label">2. Apa status autentikasi SPF &amp; DMARC pada header di atas?</label>' +
            '<select id="email-spf-select" class="field-select">' +
              '<option value="">-- Pilih jawaban --</option>' +
              '<option value="pass">Lulus (Pass) semuanya</option>' +
              '<option value="fail">Gagal (spf=fail dan dmarc=fail)</option>' +
            '</select>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Periksa Hasil Analisis</button>' +
          '</div>' +
          '<div id="email-lab-feedback" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#email-lab-form');
    var fb = container.querySelector('#email-lab-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ip = container.querySelector('#email-ip-input').value.trim();
      var spf = container.querySelector('#email-spf-select').value;
      fb.hidden = false;
      if (ip === '198.51.100.77' && spf === 'fail') {
        fb.className = 'lab-feedback is-ok';
        fb.textContent = 'TEPAT! IP pengirim awal adalah 198.51.100.77 (dibaca dari baris Received terbawah), sedangkan Reply-To mengarah ke penyerang-palsu.xyz dengan spf=fail dan dmarc=fail.';
      } else {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Belum tepat. Cek baris Received paling bawah di dalam tanda kurung ([...]) untuk IP asal, dan perhatikan baris Authentication-Results.';
      }
    });
  }

  function renderTimelineLab(container) {
    var events = [
      { id: 'ev1', label: '02:05 UTC | Laptop Korban | File lampiran invoice.exe dijalankan (Prefetch)', order: 2 },
      { id: 'ev2', label: '09:00 WIB (02:00 UTC) | Email Server | Email phishing masuk ke inbox staf', order: 1 },
      { id: 'ev3', label: '09:14 WIB (02:14 UTC) | Security Log | Event ID 1102 log dibersihkan', order: 4 },
      { id: 'ev4', label: '02:07 UTC | DNS & Firewall | Koneksi keluar ke IP jahat 198.51.100.77:443', order: 3 }
    ];

    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Penyusun Timeline & Normalisasi UTC</h3>' +
          '<span class="lab-badge">LAB HARI 29</span>' +
        '</div>' +
        '<p>Keempat bukti ini memakai campuran zona waktu WIB (UTC+7) dan UTC. Tentukan urutan kejadian dari ke-1 (paling awal) sampai ke-4 (paling akhir).</p>' +
        '<form id="timeline-lab-form" class="form-stack">' +
          events.map(function (ev, idx) {
            return (
              '<div class="field-group">' +
                '<label for="tl-sel-' + idx + '" class="field-label">' + escapeHTML(ev.label) + '</label>' +
                '<select id="tl-sel-' + idx + '" class="field-select" data-expected="' + ev.order + '">' +
                  '<option value="">-- Pilih urutan kejadian --</option>' +
                  '<option value="1">Urutan ke-1 (Initial Access / Paling Awal)</option>' +
                  '<option value="2">Urutan ke-2</option>' +
                  '<option value="3">Urutan ke-3</option>' +
                  '<option value="4">Urutan ke-4 (Paling Akhir)</option>' +
                '</select>' +
              '</div>'
            );
          }).join('') +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Verifikasi Kronologi</button>' +
          '</div>' +
          '<div id="timeline-lab-feedback" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#timeline-lab-form');
    var fb = container.querySelector('#timeline-lab-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var selects = Array.from(form.querySelectorAll('select'));
      var allSelected = selects.every(function (s) { return s.value !== ''; });
      fb.hidden = false;
      if (!allSelected) {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Pilih urutan 1 sampai 4 untuk semua baris bukti terlebih dahulu.';
        return;
      }
      var allRight = selects.every(function (s) {
        return s.value === s.getAttribute('data-expected');
      });
      if (allRight) {
        fb.className = 'lab-feedback is-ok';
        fb.textContent = 'BENAR! Urutan kronologis (UTC): 02:00 Email Phishing -> 02:05 Eksekusi invoice.exe -> 02:07 Koneksi keluar -> 02:14 Penghapusan log.';
      } else {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Urutan masih tertukar. Ingat: WIB = UTC + 7 jam, jadi 09:00 WIB sama dengan 02:00 UTC!';
      }
    });
  }

  function renderOsintDorkLab(container) {
    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Pembangun Kueri Google Dork</h3>' +
          '<span class="lab-badge">LAB OSINT HARI 07</span>' +
        '</div>' +
        '<p>Isi operator pencarian di bawah untuk merangkai kueri Google Dork yang presisi (sesuai SANS SEC487 Day 3), lalu uji tantangan latihan di bagian bawah.</p>' +
        '<div class="form-stack">' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="dork-site" class="field-label">1. Batasi Domain (<code>site:</code>)</label>' +
              '<input id="dork-site" class="field-input field-mono" type="text" value=".go.id" placeholder="Contoh: bmkg.go.id atau .ac.id">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="dork-filetype" class="field-label">2. Jenis Dokumen (<code>filetype:</code>)</label>' +
              '<select id="dork-filetype" class="field-select field-mono">' +
                '<option value="pdf" selected>pdf (Dokumen PDF)</option>' +
                '<option value="xlsx">xlsx (Spreadsheet Excel)</option>' +
                '<option value="docx">docx (Dokumen Word)</option>' +
                '<option value="csv">csv (Data Tabel)</option>' +
                '<option value="">Semua format</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="dork-exact" class="field-label">3. Frasa Wajib Persis (<code>&quot;...&quot;</code>)</label>' +
              '<input id="dork-exact" class="field-input field-mono" type="text" value="laporan tahunan" placeholder="Contoh: laporan tahunan">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="dork-intitle" class="field-label">4. Kata di Judul (<code>intitle:</code>, opsional)</label>' +
              '<input id="dork-intitle" class="field-input field-mono" type="text" placeholder="Contoh: keuangan">' +
            '</div>' +
          '</div>' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="dork-inurl" class="field-label">5. Kata di URL (<code>inurl:</code>, opsional)</label>' +
              '<input id="dork-inurl" class="field-input field-mono" type="text" placeholder="Contoh: arsip">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="dork-exclude" class="field-label">6. Kecualikan Kata (<code>-kata</code>, opsional)</label>' +
              '<input id="dork-exclude" class="field-input field-mono" type="text" value="iklan" placeholder="Contoh: iklan">' +
            '</div>' +
          '</div>' +
          '<div class="lab-output" aria-live="polite">' +
            '<div><strong>Hasil Kueri Google Dork Siap Pakai:</strong></div>' +
            '<div id="dork-preview" class="field-mono" style="margin-top:6px;word-break:break-word;"></div>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="button" id="dork-copy-btn" class="btn btn-secondary">Salin Kueri</button>' +
            '<button type="button" id="dork-challenge-btn" class="btn btn-accent">Uji Target Tantangan: PDF Keamanan di .ac.id tanpa "promosi"</button>' +
          '</div>' +
          '<div id="dork-feedback" class="lab-feedback" hidden></div>' +
        '</div>' +
      '</div>';

    var siteEl = container.querySelector('#dork-site');
    var ftEl = container.querySelector('#dork-filetype');
    var exactEl = container.querySelector('#dork-exact');
    var intitleEl = container.querySelector('#dork-intitle');
    var inurlEl = container.querySelector('#dork-inurl');
    var exEl = container.querySelector('#dork-exclude');
    var previewEl = container.querySelector('#dork-preview');
    var fbEl = container.querySelector('#dork-feedback');

    function buildQuery() {
      var parts = [];
      var s = siteEl.value.trim();
      var f = ftEl.value.trim();
      var ex = exactEl.value.trim();
      var it = intitleEl.value.trim();
      var iu = inurlEl.value.trim();
      var exc = exEl.value.trim();
      if (s) parts.push('site:' + s);
      if (f) parts.push('filetype:' + f);
      if (it) parts.push('intitle:"' + it + '"');
      if (iu) parts.push('inurl:' + iu);
      if (ex) parts.push('"' + ex + '"');
      if (exc) {
        exc.split(/\s+/).filter(Boolean).forEach(function (w) {
          parts.push('-' + w.replace(/^-+/, ''));
        });
      }
      var query = parts.join(' ') || '(isi minimal satu kolom operator)';
      previewEl.textContent = query;
      return query;
    }

    [siteEl, ftEl, exactEl, intitleEl, inurlEl, exEl].forEach(function (el) {
      el.addEventListener('input', buildQuery);
      el.addEventListener('change', buildQuery);
    });

    container.querySelector('#dork-copy-btn').addEventListener('click', function () {
      var q = buildQuery();
      fbEl.hidden = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(q).then(function () {
          fbEl.className = 'lab-feedback is-ok';
          fbEl.textContent = 'Kueri berhasil disalin ke clipboard: ' + q;
        }).catch(function () {
          fbEl.className = 'lab-feedback is-ok';
          fbEl.textContent = 'Salin manual teks di atas: ' + q;
        });
      } else {
        fbEl.className = 'lab-feedback is-ok';
        fbEl.textContent = 'Salin manual teks di atas: ' + q;
      }
    });

    container.querySelector('#dork-challenge-btn').addEventListener('click', function () {
      var s = siteEl.value.trim().toLowerCase();
      var f = ftEl.value.trim().toLowerCase();
      var exc = exEl.value.trim().toLowerCase();
      var hasKw = (exactEl.value + ' ' + intitleEl.value).toLowerCase().indexOf('keamanan') !== -1;
      fbEl.hidden = false;
      if (s.indexOf('.ac.id') !== -1 && f === 'pdf' && hasKw && exc.indexOf('promosi') !== -1) {
        fbEl.className = 'lab-feedback is-ok';
        fbEl.textContent = 'TEPAT! Kuerimu memfilter site:.ac.id, filetype:pdf, kata "keamanan", dan mengecualikan -promosi.';
      } else {
        fbEl.className = 'lab-feedback is-err';
        fbEl.textContent = 'Sesuaikan kolom agar sesuai tantangan: Domain = .ac.id, Jenis = pdf, Frasa/Judul mengandung "keamanan", Kecualikan = promosi.';
      }
    });

    buildQuery();
  }

  function renderOsintDnsLab(container) {
    var dnsDump = [
      ';; DOMAIN CONTOH: pt-amanah-contoh.co.id',
      'pt-amanah-contoh.co.id.   300  IN  A     203.0.113.45',
      'pt-amanah-contoh.co.id.   300  IN  NS    elsa.ns.cloudflare.com.',
      'pt-amanah-contoh.co.id.   300  IN  MX    1 aspmx.l.google.com.',
      'pt-amanah-contoh.co.id.   300  IN  MX    5 alt1.aspmx.l.google.com.',
      'pt-amanah-contoh.co.id.   300  IN  TXT   "v=spf1 include:_spf.google.com include:sendgrid.net ~all"',
      'pt-amanah-contoh.co.id.   300  IN  TXT   "atlassian-domain-verification=92f8a1bc77"',
      'shop.pt-amanah-contoh.co.id. 300 IN CNAME shops.myshopify.com.'
    ].join('\n');

    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Inspektor Rekaman DNS &amp; Pivot Infrastruktur</h3>' +
          '<span class="lab-badge">LAB OSINT HARI 14</span>' +
        '</div>' +
        '<p>Baca rekaman DNS publik domain simulasi di bawah ini, lalu identifikasi penyedia layanan yang dipakai tanpa perlu memindai server mereka.</p>' +
        '<pre class="code-snippet">' + escapeHTML(dnsDump) + '</pre>' +
        '<form id="osint-dns-form" class="form-stack">' +
          '<div class="field-group">' +
            '<label for="dns-mail-select" class="field-label">1. Berdasarkan catatan MX, layanan email apa yang dipakai perusahaan ini?</label>' +
            '<select id="dns-mail-select" class="field-select">' +
              '<option value="">-- Pilih jawaban --</option>' +
              '<option value="google">Google Workspace (aspmx.l.google.com)</option>' +
              '<option value="microsoft">Microsoft 365 (outlook.com)</option>' +
              '<option value="self">Server email pribadi tanpa cloud</option>' +
            '</select>' +
          '</div>' +
          '<div class="field-group">' +
            '<label for="dns-saas-select" class="field-label">2. Layanan pihak ketiga tambahan apa yang terungkap dari catatan TXT dan CNAME?</label>' +
            '<select id="dns-saas-select" class="field-select">' +
              '<option value="">-- Pilih jawaban --</option>' +
              '<option value="correct">SendGrid (pengirim email), Atlassian (kolaborasi), dan Shopify (toko online)</option>' +
              '<option value="wrong1">Hanya WhatsApp Business</option>' +
              '<option value="wrong2">Tidak ada informasi vendor sama sekali</option>' +
            '</select>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Periksa Analisis DNS</button>' +
          '</div>' +
          '<div id="osint-dns-feedback" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#osint-dns-form');
    var fb = container.querySelector('#osint-dns-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var mail = container.querySelector('#dns-mail-select').value;
      var saas = container.querySelector('#dns-saas-select').value;
      fb.hidden = false;
      if (mail === 'google' && saas === 'correct') {
        fb.className = 'lab-feedback is-ok';
        fb.textContent = 'BENAR! Hanya dari rekaman DNS publik (MX, TXT SPF, TXT verifikasi, dan CNAME), analis mengetahui target memakai Cloudflare DNS, Google Workspace, SendGrid, Atlassian, dan Shopify.';
      } else {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Belum tepat. Perhatikan baris MX (aspmx.l.google.com), baris TXT (sendgrid.net dan atlassian-domain-verification), serta CNAME (shops.myshopify.com).';
      }
    });
  }

  function renderOsintGeoLab(container) {
    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Detektif Petunjuk Geolokasi Visual</h3>' +
          '<span class="lab-badge">LAB OSINT HARI 22</span>' +
        '</div>' +
        '<p>Sebuah foto berita yang sudah dihapus metadata EXIF-nya memperlihatkan 4 petunjuk visual di bawah. Tarik kesimpulan wilayah/negara dan indikator kuncinya.</p>' +
        '<div class="practice-box" style="margin-bottom:14px;">' +
          '<ul class="lesson-list">' +
            '<li><strong>Petunjuk 1 (Lalu Lintas):</strong> Kendaraan di jalan dua arah melaju di sisi <strong>KIRI</strong> jalan.</li>' +
            '<li><strong>Petunjuk 2 (Plat Nomor):</strong> Mobil pribadi memakai plat nomor berwarna dasar hitam dengan tulisan putih (serta mobil baru berwarna dasar putih dengan tulisan hitam) dan garis pembatas bulan-tahun pajak di bawah.</li>' +
            '<li><strong>Petunjuk 3 (Papan Toko):</strong> Terbaca tulisan <em>&quot;Apotek Sumber Waras - Melayani BPJS Kesehatan&quot;</em> serta nomor telepon <code>(0274) 555-0192</code>.</li>' +
            '<li><strong>Petunjuk 4 (Cuaca &amp; Latar):</strong> Terlihat siluet gunung berapi kerucut di sisi utara jalan.</li>' +
          '</ul>' +
        '</div>' +
        '<form id="osint-geo-form" class="form-stack">' +
          '<div class="form-grid-2">' +
            '<div class="field-group">' +
              '<label for="geo-country-select" class="field-label">1. Di negara mana foto tersebut diambil?</label>' +
              '<select id="geo-country-select" class="field-select">' +
                '<option value="">-- Pilih negara --</option>' +
                '<option value="id">Indonesia</option>' +
                '<option value="jp">Jepang</option>' +
                '<option value="us">Amerika Serikat</option>' +
              '</select>' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="geo-city-select" class="field-label">2. Kode area (0274) &amp; gunung di utara merujuk kuat ke wilayah mana?</label>' +
              '<select id="geo-city-select" class="field-select">' +
                '<option value="">-- Pilih wilayah --</option>' +
                '<option value="yogya">Yogyakarta / sekitarnya (kode area 0274, Merapi di utara)</option>' +
                '<option value="jkt">Jakarta (kode area 021)</option>' +
                '<option value="sby">Surabaya (kode area 031)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Verifikasi Kesimpulan Geolokasi</button>' +
          '</div>' +
          '<div id="osint-geo-feedback" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#osint-geo-form');
    var fb = container.querySelector('#osint-geo-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var country = container.querySelector('#geo-country-select').value;
      var city = container.querySelector('#geo-city-select').value;
      fb.hidden = false;
      if (country === 'id' && city === 'yogya') {
        fb.className = 'lab-feedback is-ok';
        fb.textContent = 'TEPAT! Kombinasi kemudi kiri + plat nomor + istilah BPJS + kode area telepon (0274) + arah utara menghadap Gunung Merapi menyempitkan lokasi ke Yogyakarta dan siap diverifikasi di peta satelit/Street View.';
      } else {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Belum tepat. Cocokkan istilah layanan nasional ("BPJS Kesehatan"), format plat nomor, dan kode area telepon 0274.';
      }
    });
  }

  function renderOsintNatoLab(container) {
    var scenarios = [
      {
        id: 'sc1',
        title: 'Temuan 1: Akta Pendaftaran Resmi Pemerintah & Arsip Wayback',
        desc: 'Nomor registrasi badan usaha diperoleh langsung dari portal resmi AHU/OpenCorporates milik pemerintah (sumber primer terverifikasi) dan dikonfirmasi cocok dengan 2 laporan bursa saham independen.',
        expectedSource: 'A',
        expectedInfo: '1'
      },
      {
        id: 'sc2',
        title: 'Temuan 2: Screenshot Potongan dari Akun Anonim Tanpa Tautan Sumber',
        desc: 'Sebuah akun anonim yang baru dibuat kemarin (belum pernah terbukti andal sebelumnya) mengunggah gambar potongan chat tanpa URL, tanpa metadata, dan bertentangan dengan jadwal resmi bandara.',
        expectedSource: 'F',
        expectedInfo: '5'
      },
      {
        id: 'sc3',
        title: 'Temuan 3: Laporan Jurnalis Lokal Berpengalaman Belum Terverifikasi Ulang',
        desc: 'Wartawan lokal yang umumnya akurat melaporkan melihat pemadaman listrik di satu kecamatan; informasinya masuk akal namun belum ada foto atau keterangan resmi PLN.',
        expectedSource: 'B',
        expectedInfo: '3'
      }
    ];

    container.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-header">' +
          '<h3 class="callout-title">Lab Interaktif: Matriks Evaluasi Sumber NATO / ATP 2-22.9</h3>' +
          '<span class="lab-badge">LAB OSINT HARI 28</span>' +
        '</div>' +
        '<p>Nilai setiap skenario temuan OSINT di bawah menggunakan skala <strong>Keandalan Sumber (A-F)</strong> dan <strong>Kredibilitas Informasi (1-6)</strong> sesuai doktrin NATO &amp; U.S. Army ATP 2-22.9.</p>' +
        '<form id="osint-nato-form" class="form-stack">' +
          scenarios.map(function (sc) {
            return (
              '<div class="practice-box">' +
                '<strong>' + escapeHTML(sc.title) + '</strong>' +
                '<p style="margin:6px 0 12px;">' + escapeHTML(sc.desc) + '</p>' +
                '<div class="form-grid-2">' +
                  '<div class="field-group">' +
                    '<label for="' + sc.id + '-src" class="field-label">Keandalan Sumber (A-F)</label>' +
                    '<select id="' + sc.id + '-src" class="field-select" data-expected="' + sc.expectedSource + '">' +
                      '<option value="">-- Pilih A-F --</option>' +
                      '<option value="A">A - Sepenuhnya Andal (Completely Reliable)</option>' +
                      '<option value="B">B - Biasanya Andal (Usually Reliable)</option>' +
                      '<option value="C">C - Cukup Andal (Fairly Reliable)</option>' +
                      '<option value="D">D - Biasanya Tidak Andal</option>' +
                      '<option value="E">E - Tidak Andal</option>' +
                      '<option value="F">F - Keandalan Tidak Dapat Dinilai</option>' +
                    '</select>' +
                  '</div>' +
                  '<div class="field-group">' +
                    '<label for="' + sc.id + '-inf" class="field-label">Kredibilitas Informasi (1-6)</label>' +
                    '<select id="' + sc.id + '-inf" class="field-select" data-expected="' + sc.expectedInfo + '">' +
                      '<option value="">-- Pilih 1-6 --</option>' +
                      '<option value="1">1 - Terkonfirmasi oleh sumber independen lain</option>' +
                      '<option value="2">2 - Kemungkinan besar benar</option>' +
                      '<option value="3">3 - Mungkin benar (belum terkonfirmasi penuh)</option>' +
                      '<option value="4">4 - Meragukan</option>' +
                      '<option value="5">5 - Tidak masuk akal / Bertentangan fakta lain</option>' +
                      '<option value="6">6 - Kebenaran tidak dapat dinilai</option>' +
                    '</select>' +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
          '<div class="button-row">' +
            '<button type="submit" class="btn btn-accent">Periksa Penilaian Matriks NATO</button>' +
          '</div>' +
          '<div id="osint-nato-feedback" class="lab-feedback" hidden></div>' +
        '</form>' +
      '</div>';

    var form = container.querySelector('#osint-nato-form');
    var fb = container.querySelector('#osint-nato-feedback');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var selects = Array.from(form.querySelectorAll('select'));
      var allPicked = selects.every(function (s) { return s.value !== ''; });
      fb.hidden = false;
      if (!allPicked) {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Lengkapi pilihan Keandalan Sumber (A-F) dan Kredibilitas Informasi (1-6) untuk ketiga skenario.';
        return;
      }
      var allRight = selects.every(function (s) { return s.value === s.getAttribute('data-expected'); });
      if (allRight) {
        fb.className = 'lab-feedback is-ok';
        fb.textContent = 'SEMPURNA! Skenario 1 = A1 (Resmi + Terkonfirmasi), Skenario 2 = F5 (Sumber tak dapat dinilai/baru + Bertentangan fakta), Skenario 3 = B3 (Biasanya andal + Mungkin benar belum terkonfirmasi).';
      } else {
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Ada penilaian yang masih meleset. Ingat: portal pemerintah resmi + 2 sumber independen = A1; akun baru tanpa riwayat = F dan jika bertentangan jadwal resmi = 5; wartawan biasanya akurat tanpa bukti tambahan = B3.';
      }
    });
  }

  function renderCaseLab(track, day, container) {
    if (!container) return;
    var cases = window[track === 'osint' ? 'OSINT_ADVANCED_LABS' : 'DFIR_ADVANCED_LABS'];
    var lab = cases && cases[day - 31];
    if (!lab) return;
    container.innerHTML =
      '<section class="lab-card daily-lab case-lab" aria-labelledby="case-lab-title">' +
        '<div class="lab-header"><h2 id="case-lab-title" class="callout-title">Lab Kasus: ' + escapeHTML(lab.title) + '</h2>' +
        '<span class="lab-badge">LAB HARI ' + day + '</span></div>' +
        '<p class="daily-lab-intro">Periksa bukti latihan. Pilih temuan yang paling menentukan, lalu tentukan langkah berikutnya. Catat alasanmu sebelum melihat umpan balik.</p>' +
        '<div class="daily-lab-case"><strong>Situasi</strong><p>' + escapeHTML(lab.situation) + '</p></div>' +
        '<div class="case-lab-stage"><h3>1. Temukan petunjuk utama</h3>' +
          '<p class="daily-lab-prompt">Potongan bukti mana yang paling perlu ditindaklanjuti?</p>' +
          '<div class="daily-lab-choices case-lab-evidence" role="group" aria-label="Pilih potongan bukti">' +
          lab.evidence.map(function (line, i) { return '<button type="button" class="daily-lab-choice" data-answer="' + i + '">' + escapeHTML(line) + '</button>'; }).join('') + '</div>' +
          '<div class="lab-feedback case-lab-clue-feedback" role="status" aria-live="polite" hidden></div></div>' +
        '<div class="case-lab-stage"><h3>2. Putuskan pemeriksaan berikutnya</h3>' +
          '<p class="daily-lab-prompt">Apa yang akan kamu lakukan setelah temuan itu?</p>' +
          '<div class="daily-lab-choices case-lab-actions" role="group" aria-label="Pilih langkah berikutnya">' +
          lab.actions.map(function (line, i) { return '<button type="button" class="daily-lab-choice" data-answer="' + i + '">' + escapeHTML(line) + '</button>'; }).join('') + '</div>' +
          '<div class="lab-feedback case-lab-action-feedback" role="status" aria-live="polite" hidden></div></div>' +
        '<p class="case-lab-finish" aria-live="polite" hidden>Lab selesai. Lanjutkan tugas praktik di bawah, lalu kerjakan kuis Hari ' + day + '.</p>' +
      '</section>';

    var stages = [
      { selector: '.case-lab-evidence', feedback: '.case-lab-clue-feedback', answer: lab.clue, why: lab.clueWhy },
      { selector: '.case-lab-actions', feedback: '.case-lab-action-feedback', answer: lab.next, why: lab.nextWhy }
    ];
    var solved = [false, false];
    stages.forEach(function (stage, stageIndex) {
      var group = container.querySelector(stage.selector);
      var feedback = container.querySelector(stage.feedback);
      Array.from(group.querySelectorAll('button')).forEach(function (button) {
        button.addEventListener('click', function () {
          var chosen = Number(button.getAttribute('data-answer'));
          Array.from(group.querySelectorAll('button')).forEach(function (item) {
            var picked = item === button;
            item.classList.toggle('is-selected', picked);
            item.setAttribute('aria-pressed', picked ? 'true' : 'false');
          });
          var correct = chosen === stage.answer;
          feedback.hidden = false;
          feedback.className = 'lab-feedback ' + stage.feedback.slice(1) + ' ' + (correct ? 'is-ok' : 'is-err');
          feedback.textContent = (correct ? 'Tepat. ' : 'Coba lagi. ') + stage.why;
          solved[stageIndex] = correct;
          container.querySelector('.case-lab-finish').hidden = !solved.every(Boolean);
        });
      });
    });
  }

  function renderDailyLab(track, day, container) {
    if (!container) return;
    var cases = window.DFIR_DAILY_LABS && window.DFIR_DAILY_LABS[track];
    var lab = cases && cases[day];
    if (!lab) {
      container.innerHTML = '';
      return;
    }

    var title = lab[0];
    var caseText = lab[1];
    var prompt = lab[2];
    var choices = lab[3];
    var answers = lab[4];
    var explanation = lab[5];
    var order = choices.map(function (_, index) { return index; });
    for (var i = order.length - 1; i > 0; i--) {
      var randomIndex = Math.floor(Math.random() * (i + 1));
      var swap = order[i];
      order[i] = order[randomIndex];
      order[randomIndex] = swap;
    }
    container.innerHTML =
      '<section class="lab-card daily-lab" aria-labelledby="daily-lab-title">' +
        '<div class="lab-header">' +
          '<h2 id="daily-lab-title" class="callout-title">Lab Interaktif Harian: ' + escapeHTML(title) + '</h2>' +
          '<span class="lab-badge">LAB HARI ' + String(day).padStart(2, '0') + '</span>' +
        '</div>' +
        '<p class="daily-lab-intro">Baca kasusnya, pilih dua temuan atau tindakan, lalu periksa keputusanmu. Kamu bisa mencoba lagi.</p>' +
        '<div class="daily-lab-case"><strong>Kasus latihan</strong><p>' + escapeHTML(caseText) + '</p></div>' +
        '<p class="daily-lab-prompt">' + escapeHTML(prompt) + '</p>' +
        '<div class="daily-lab-choices" role="group" aria-label="Pilih dua jawaban untuk lab hari ini">' +
          order.map(function (index) {
            return '<button type="button" class="daily-lab-choice" data-choice="' + index + '" aria-pressed="false">' + escapeHTML(choices[index]) + '</button>';
          }).join('') +
        '</div>' +
        '<p class="field-hint daily-lab-count" aria-live="polite">0 dari 2 dipilih</p>' +
        '<button type="button" class="btn btn-accent daily-lab-check">Periksa Pilihan</button>' +
        '<div class="lab-feedback daily-lab-feedback" role="status" aria-live="polite" hidden></div>' +
      '</section>';

    var buttons = Array.from(container.querySelectorAll('.daily-lab-choice'));
    var count = container.querySelector('.daily-lab-count');
    var feedback = container.querySelector('.daily-lab-feedback');
    function selected() {
      return buttons.filter(function (button) { return button.getAttribute('aria-pressed') === 'true'; });
    }
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var isSelected = button.getAttribute('aria-pressed') === 'true';
        if (!isSelected && selected().length >= 2) {
          count.textContent = 'Dua pilihan sudah terisi. Batalkan salah satu jika ingin mengganti.';
          return;
        }
        button.setAttribute('aria-pressed', isSelected ? 'false' : 'true');
        button.classList.toggle('is-selected', !isSelected);
        count.textContent = selected().length + ' dari 2 dipilih';
        feedback.hidden = true;
      });
    });
    container.querySelector('.daily-lab-check').addEventListener('click', function () {
      var chosen = selected().map(function (button) { return Number(button.getAttribute('data-choice')); });
      feedback.hidden = false;
      if (chosen.length !== 2) {
        feedback.className = 'lab-feedback daily-lab-feedback is-err';
        feedback.textContent = 'Pilih tepat dua jawaban sebelum memeriksa.';
        return;
      }
      var correct = answers.every(function (answer) { return chosen.indexOf(answer) !== -1; });
      feedback.className = 'lab-feedback daily-lab-feedback ' + (correct ? 'is-ok' : 'is-err');
      if (correct) {
        feedback.textContent = 'Tepat. ' + explanation;
      } else {
        feedback.innerHTML = 'Belum tepat. Dua pilihan yang paling kuat: <strong>' +
          answers.map(function (answer) { return escapeHTML(choices[answer]); }).join('</strong> dan <strong>') +
          '</strong>. ' + escapeHTML(explanation);
      }
    });
  }

  function renderLab(type, container) {
    if (!container) return;
    if (type === 'hash') return renderHashLab(container);
    if (type === 'coc') return renderCocLab(container);
    if (type === 'magic') return renderMagicLab(container);
    if (type === 'email') return renderEmailLab(container);
    if (type === 'timeline') return renderTimelineLab(container);
    if (type === 'osint-dork') return renderOsintDorkLab(container);
    if (type === 'osint-dns') return renderOsintDnsLab(container);
    if (type === 'osint-geo') return renderOsintGeoLab(container);
    if (type === 'osint-nato') return renderOsintNatoLab(container);
  }

  window.DFIRLabs = {
    renderLab: renderLab,
    renderDailyLab: renderDailyLab,
    renderCaseLab: renderCaseLab,
    computeSHA256: computeSHA256
  };
})();

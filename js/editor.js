(function () {
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function downloadJSON(filename, dataObj) {
    var blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function getDay31Template(nextDay, track) {
    var isOsint = track === 'osint';
    return [
      {
        day: nextDay,
        phase: 'Fase 6: Lanjutan (Hari 31+)',
        chfiModule: isOsint ? 'Lanjutan OSINT Lab 01: Praktik Terbuka' : 'Lanjutan Lab 01: Praktik Alat DFIR',
        title: isOsint ? 'Praktik Geolokasi & Verifikasi Terbuka Hari ' + nextDay : 'Praktik Analisis Artefak Lanjutan Hari ' + nextDay,
        estimatedMinutes: 45,
        summary: isOsint
          ? 'Ringkasan materi OSINT lanjutan untuk mengasah verifikasi, arsip bukti web, dan link analysis.'
          : 'Ringkasan materi lanjutan untuk memperdalam praktik alat forensik nyata.',
        analogy: 'Tuliskan analogi sederhana atau konteks kasus nyata di sini.',
        sections: [
          {
            heading: '1. Konsep & Langkah Praktik',
            paragraphs: ['Jelaskan skenario dan tujuan lab hari ini.'],
            bullets: isOsint
              ? ['Langkah 1: Siapkan profil riset terisolasi.', 'Langkah 2: Verifikasi sumber, lokasi, waktu, dan simpan arsip beserta SHA-256.']
              : ['Langkah 1: Siapkan salinan bukti atau dataset latihan.', 'Langkah 2: Verifikasi SHA-256 sebelum analisis.']
          }
        ],
        glossary: [
          { term: 'Istilah Baru', def: 'Penjelasan singkat istilah tersebut.' }
        ],
        practice: {
          title: 'Latihan Mandiri Hari ' + nextDay,
          steps: isOsint
            ? ['Jalankan latihan hanya pada sumber terbuka yang sah.', 'Catat hasil verifikasi di catatan pribadi.']
            : ['Jalankan eksperimen aman di VM atau lab offline.', 'Catat hasil temuan di catatan pribadi.']
        },
        checklist: ['Saya sudah mempraktikkan langkah hari ini.', 'Saya mencatat temuan utama.'],
        quiz: [
          {
            question: isOsint
              ? 'Apa langkah wajib sebelum menyimpulkan temuan dari dua sumber terbuka berbeda?'
              : 'Apa langkah awal sebelum menganalisis file image latihan?',
            options: isOsint
              ? ['Memverifikasi silang sumber dan menilai keandalannya (A-F / 1-6)', 'Langsung menyimpulkan dari satu tangkapan layar anonim']
              : ['Memverifikasi nilai hash file', 'Langsung mengubah isi file asli'],
            answerIndex: 0,
            explanation: isOsint
              ? 'Verifikasi silang dan penilaian sumber mencegah False Positive.'
              : 'Verifikasi hash memastikan integritas file image sebelum dianalisis.'
          }
        ],
        sources: [isOsint ? 'Bellingcat Toolkit / SANS SEC587' : 'Dokumentasi Resmi Tool DFIR / NIST CFReDS']
      }
    ];
  }

  function renderManage(container, state, curriculum, callbacks) {
    var activeTrack = window.DFIRStorage.normalizeTrack(state && state.activeTrack);
    var isOsint = activeTrack === 'osint';
    var trackName = isOsint ? 'OSINT' : 'Digital Forensik (CHFI)';
    var bucket = window.DFIRStorage.getTrackBucket(state, activeTrack);
    var maxDay = curriculum.reduce(function (m, l) { return Math.max(m, l.day); }, 30);
    var nextDay = maxDay + 1;
    var customList = bucket.customDays.slice().sort(function (a, b) { return a.day - b.day; });
    var editingLesson = state._editingDayNumber
      ? curriculum.find(function (l) { return l.day === Number(state._editingDayNumber); })
      : null;

    var formValues = editingLesson
      ? {
          day: editingLesson.day,
          phase: editingLesson.phase || 'Fase 6: Lanjutan (Hari 31+)',
          chfiModule: editingLesson.chfiModule || '',
          title: editingLesson.title || '',
          estimatedMinutes: editingLesson.estimatedMinutes || 40,
          summary: editingLesson.summary || '',
          analogy: editingLesson.analogy || '',
          sectionHeading: (editingLesson.sections && editingLesson.sections[0] && editingLesson.sections[0].heading) || '1. Penjelasan Inti',
          sectionParagraphs: (editingLesson.sections && editingLesson.sections[0] && editingLesson.sections[0].paragraphs ? editingLesson.sections[0].paragraphs.join('\n') : ''),
          sectionBullets: (editingLesson.sections && editingLesson.sections[0] && editingLesson.sections[0].bullets ? editingLesson.sections[0].bullets.join('\n') : ''),
          practiceSteps: (editingLesson.practice && editingLesson.practice.steps ? editingLesson.practice.steps.join('\n') : ''),
          sources: (editingLesson.sources ? editingLesson.sources.join('\n') : ''),
          quizQuestion: (editingLesson.quiz && editingLesson.quiz[0] ? editingLesson.quiz[0].question : ''),
          quizOptions: (editingLesson.quiz && editingLesson.quiz[0] && editingLesson.quiz[0].options ? editingLesson.quiz[0].options.join('\n') : ''),
          quizAnswerIndex: (editingLesson.quiz && editingLesson.quiz[0] ? editingLesson.quiz[0].answerIndex : 0),
          quizExplanation: (editingLesson.quiz && editingLesson.quiz[0] ? editingLesson.quiz[0].explanation : '')
        }
      : {
          day: nextDay,
          phase: 'Fase 6: Lanjutan (Hari 31+)',
          chfiModule: isOsint ? 'Lanjutan OSINT' : 'Lanjutan DFIR',
          title: '',
          estimatedMinutes: 45,
          summary: '',
          analogy: '',
          sectionHeading: '1. Materi Lanjutan & Alur Kerja',
          sectionParagraphs: '',
          sectionBullets: '',
          practiceSteps: '',
          sources: '',
          quizQuestion: '',
          quizOptions: '',
          quizAnswerIndex: 0,
          quizExplanation: ''
        };

    container.innerHTML =
      '<h1 class="page-heading">Kelola &amp; Update Materi - ' + escapeHTML(trackName) + ' (Hari 31+)</h1>' +
      '<p class="page-lead">Kamu sedang mengelola kurikulum jalur <strong>' + escapeHTML(trackName) + '</strong>. Tambahkan Hari 31, 32, dan seterusnya di sini, atau perbarui hari mana pun tanpa memengaruhi jalur lain.</p>' +

      '<div class="manage-grid">' +
        '<section class="card-panel" aria-labelledby="editor-form-title">' +
          '<div class="chart-header">' +
            '<h2 id="editor-form-title" class="chart-title">' +
              (editingLesson ? 'Edit Materi Hari ' + editingLesson.day : 'Tambah Materi Baru (Otomatis Hari ke-' + nextDay + ')') +
            '</h2>' +
            (editingLesson
              ? '<button type="button" id="cancel-edit-day-btn" class="btn btn-secondary">Batal Edit (Buat Hari Baru)</button>'
              : ''
            ) +
          '</div>' +

          '<form id="lesson-editor-form" class="form-stack" novalidate>' +
            '<div class="form-grid-2">' +
              '<div class="field-group">' +
                '<label for="ed-day" class="field-label">Nomor Hari</label>' +
                '<input id="ed-day" class="field-input" type="number" min="1" step="1" value="' + escapeHTML(formValues.day) + '" required>' +
                '<p class="field-hint">Isi 31 ke atas untuk materi lanjutan, atau 1-30 untuk memperbarui hari yang ada.</p>' +
              '</div>' +
              '<div class="field-group">' +
                '<label for="ed-est" class="field-label">Estimasi Waktu (menit)</label>' +
                '<input id="ed-est" class="field-input" type="number" min="5" max="240" value="' + escapeHTML(formValues.estimatedMinutes) + '">' +
              '</div>' +
            '</div>' +

            '<div class="form-grid-2">' +
              '<div class="field-group">' +
                '<label for="ed-phase" class="field-label">Fase / Kelompok Materi</label>' +
                '<input id="ed-phase" class="field-input" type="text" value="' + escapeHTML(formValues.phase) + '" placeholder="Fase 6: Lanjutan (Hari 31+)" required>' +
              '</div>' +
              '<div class="field-group">' +
                '<label for="ed-chfi" class="field-label">Label Modul / Referensi CHFI</label>' +
                '<input id="ed-chfi" class="field-input" type="text" value="' + escapeHTML(formValues.chfiModule) + '" placeholder="Contoh: Lanjutan Autopsy / Volatility">' +
              '</div>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-title" class="field-label">Judul Materi</label>' +
              '<input id="ed-title" class="field-input" type="text" value="' + escapeHTML(formValues.title) + '" placeholder="Contoh: Praktik Analisis Disk Image dengan Autopsy" required>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-summary" class="field-label">Ringkasan Singkat</label>' +
              '<textarea id="ed-summary" class="field-textarea" placeholder="Jelaskan apa yang dipelajari pada hari ini dalam 1-2 kalimat...">' + escapeHTML(formValues.summary) + '</textarea>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-analogy" class="field-label">Analogi Pemula / Konteks Kasus (Opsional)</label>' +
              '<textarea id="ed-analogy" class="field-textarea" placeholder="Analogi sederhana agar konsep lanjutan tetap mudah dicerna...">' + escapeHTML(formValues.analogy) + '</textarea>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-sec-heading" class="field-label">Subjudul Bagian Materi</label>' +
              '<input id="ed-sec-heading" class="field-input" type="text" value="' + escapeHTML(formValues.sectionHeading) + '">' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-sec-paragraphs" class="field-label">Paragraf Penjelasan (1 baris = 1 paragraf)</label>' +
              '<textarea id="ed-sec-paragraphs" class="field-textarea" placeholder="Tulis paragraf penjelasan materi di sini...">' + escapeHTML(formValues.sectionParagraphs) + '</textarea>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-sec-bullets" class="field-label">Poin Penting (1 baris = 1 poin)</label>' +
              '<textarea id="ed-sec-bullets" class="field-textarea" placeholder="Poin 1&#10;Poin 2&#10;Poin 3">' + escapeHTML(formValues.sectionBullets) + '</textarea>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-practice" class="field-label">Langkah Praktik / Lab (1 baris = 1 langkah)</label>' +
              '<textarea id="ed-practice" class="field-textarea" placeholder="Langkah 1...&#10;Langkah 2...">' + escapeHTML(formValues.practiceSteps) + '</textarea>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="ed-sources" class="field-label">Sumber Referensi (1 baris = 1 sumber)</label>' +
              '<textarea id="ed-sources" class="field-textarea" placeholder="NIST SP 800-86&#10;Dokumentasi Volatility 3">' + escapeHTML(formValues.sources) + '</textarea>' +
            '</div>' +

            '<fieldset style="border:1px solid var(--border-subtle);border-radius:var(--radius-sm);padding:14px;">' +
              '<legend style="font-weight:700;padding:0 6px;">Kuis Cek Paham (Opsional, 1 soal cepat)</legend>' +
              '<div class="form-stack">' +
                '<div class="field-group">' +
                  '<label for="ed-quiz-q" class="field-label">Pertanyaan Kuis</label>' +
                  '<input id="ed-quiz-q" class="field-input" type="text" value="' + escapeHTML(formValues.quizQuestion) + '" placeholder="Kosongkan jika tidak ingin menambah kuis">' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="ed-quiz-opts" class="field-label">Pilihan Jawaban (1 baris = 1 opsi, urutan mulai indeks 0)</label>' +
                  '<textarea id="ed-quiz-opts" class="field-textarea" placeholder="Opsi A (indeks 0)&#10;Opsi B (indeks 1)&#10;Opsi C (indeks 2)">' + escapeHTML(formValues.quizOptions) + '</textarea>' +
                '</div>' +
                '<div class="form-grid-2">' +
                  '<div class="field-group">' +
                    '<label for="ed-quiz-ans" class="field-label">Indeks Jawaban Benar (0, 1, 2...)</label>' +
                    '<input id="ed-quiz-ans" class="field-input" type="number" min="0" value="' + escapeHTML(formValues.quizAnswerIndex) + '">' +
                  '</div>' +
                  '<div class="field-group">' +
                    '<label for="ed-quiz-exp" class="field-label">Penjelasan Jawaban</label>' +
                    '<input id="ed-quiz-exp" class="field-input" type="text" value="' + escapeHTML(formValues.quizExplanation) + '" placeholder="Kenapa jawaban tersebut benar">' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</fieldset>' +

            '<div id="editor-form-feedback" class="lab-feedback" hidden></div>' +

            '<div class="button-row">' +
              '<button type="submit" class="btn btn-accent">' + (editingLesson ? 'Simpan Perubahan Hari ' + editingLesson.day : 'Simpan & Tambahkan ke Kurikulum') + '</button>' +
            '</div>' +
          '</form>' +
        '</section>' +

        '<section class="card-panel" aria-labelledby="custom-list-title">' +
          '<h2 id="custom-list-title" class="chart-title">Daftar Materi Tambahan &amp; Yang Diubah</h2>' +
          '<p class="field-hint" style="margin-bottom:14px;">Edit hari mana pun (termasuk Hari 1 sampai 30) dari tombol di bawah atau langsung dari halaman materi.</p>' +
          '<div class="form-grid-2" style="margin-bottom:14px;">' +
            '<div class="field-group">' +
              '<label for="quick-edit-day-select" class="field-label">Pilih Hari Mana Pun untuk Diedit</label>' +
              '<select id="quick-edit-day-select" class="field-select">' +
                curriculum.map(function (l) {
                  return '<option value="' + l.day + '">Hari ' + l.day + ': ' + escapeHTML(l.title) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="field-group" style="justify-content:flex-end;">' +
              '<button type="button" id="quick-edit-day-btn" class="btn btn-secondary">Muat ke Form Editor</button>' +
            '</div>' +
          '</div>' +
          (customList.length === 0
            ? '<div class="state-box">' +
                '<h3>Belum ada materi kustom atau Hari 31+</h3>' +
                '<p>Saat ini website memuat 30 hari kurikulum bawaan. Gunakan formulir di atas atau fitur Import JSON di bawah saat kamu siap menambah Hari 31 dan seterusnya.</p>' +
              '</div>'
            : '<div class="table-wrap"><table class="data-table">' +
                '<thead><tr><th>Hari</th><th>Judul</th><th>Fase</th><th>Aksi</th></tr></thead>' +
                '<tbody>' +
                  customList.map(function (item) {
                    return (
                      '<tr>' +
                        '<td>Hari ' + item.day + '</td>' +
                        '<td>' + escapeHTML(item.title) + '</td>' +
                        '<td>' + escapeHTML(item.phase) + '</td>' +
                        '<td class="button-row">' +
                          '<button type="button" class="btn btn-secondary edit-custom-btn" data-day="' + item.day + '" style="min-height:36px;padding:4px 10px;">Edit</button>' +
                          '<button type="button" class="btn btn-danger delete-custom-btn" data-day="' + item.day + '" style="min-height:36px;padding:4px 10px;">Hapus</button>' +
                        '</td>' +
                      '</tr>'
                    );
                  }).join('') +
                '</tbody>' +
              '</table></div>'
          ) +
        '</section>' +

        '<section class="card-panel" aria-labelledby="import-export-title">' +
          '<h2 id="import-export-title" class="chart-title">Update Massal via JSON &amp; Cadangan Data</h2>' +
          '<p class="field-hint" style="margin-bottom:14px;">30 hari ke depan, kamu bisa menyiapkan file JSON berisi Hari 31 sampai Hari 60 lalu mengimpornya sekaligus di sini. Tersedia contoh <code>' + (isOsint ? 'data/osint-lanjutan-template.json' : 'data/materi-lanjutan-template.json') + '</code> di folder proyekmu.</p>' +

          '<div class="button-row" style="margin-bottom:18px;">' +
            '<button type="button" id="export-full-backup-btn" class="btn btn-primary-navy">Ekspor Cadangan Lengkap (Progres + Materi)</button>' +
            '<button type="button" id="export-custom-only-btn" class="btn btn-secondary">Ekspor Materi Kustom Saja</button>' +
            '<button type="button" id="download-day31-tpl-btn" class="btn btn-secondary">Unduh Contoh Template Hari ' + nextDay + '</button>' +
          '</div>' +

          '<div class="form-stack">' +
            '<div class="field-group">' +
              '<label for="import-json-file" class="field-label">Impor File JSON (Materi Baru Hari 31+ atau File Cadangan Lengkap)</label>' +
              '<input id="import-json-file" type="file" accept=".json,application/json" class="field-input">' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="import-json-paste" class="field-label">Atau Tempel Teks JSON Materi di Sini</label>' +
              '<textarea id="import-json-paste" class="field-textarea field-mono" placeholder="Tempel array JSON materi [ { &quot;day&quot;: 31, ... } ] atau objek cadangan lengkap..."></textarea>' +
            '</div>' +
            '<div class="button-row">' +
              '<button type="button" id="import-paste-btn" class="btn btn-accent">Validasi &amp; Impor Teks JSON</button>' +
            '</div>' +
            '<div id="import-status-box" class="lab-feedback" hidden></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    // Wire form submit
    var form = container.querySelector('#lesson-editor-form');
    var fb = container.querySelector('#editor-form-feedback');

    var cancelBtn = container.querySelector('#cancel-edit-day-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        callbacks.onSelectEditDay(null);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dayNum = Number(container.querySelector('#ed-day').value);
      var estMin = Number(container.querySelector('#ed-est').value) || 40;
      var phase = container.querySelector('#ed-phase').value.trim();
      var chfiModule = container.querySelector('#ed-chfi').value.trim();
      var title = container.querySelector('#ed-title').value.trim();
      var summary = container.querySelector('#ed-summary').value.trim();
      var analogy = container.querySelector('#ed-analogy').value.trim();
      var secHeading = container.querySelector('#ed-sec-heading').value.trim() || '1. Materi Inti';
      var secParas = container.querySelector('#ed-sec-paragraphs').value
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var secBullets = container.querySelector('#ed-sec-bullets').value
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var practiceSteps = container.querySelector('#ed-practice').value
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var sources = container.querySelector('#ed-sources').value
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);

      var quizQ = container.querySelector('#ed-quiz-q').value.trim();
      var quizOpts = container.querySelector('#ed-quiz-opts').value
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var quizAns = Number(container.querySelector('#ed-quiz-ans').value) || 0;
      var quizExp = container.querySelector('#ed-quiz-exp').value.trim();

      var existingBase = editingLesson && editingLesson.day === dayNum ? editingLesson : null;

      var newObj = {
        day: dayNum,
        phase: phase,
        chfiModule: chfiModule || ('Materi Hari ' + dayNum),
        title: title,
        estimatedMinutes: estMin,
        summary: summary,
        analogy: analogy || 'Fokus pada pemahaman alur kerja nyata dan dokumentasi bukti setiap langkah.',
        sections: [
          {
            heading: secHeading,
            paragraphs: secParas.length ? secParas : [summary],
            bullets: secBullets
          }
        ],
        glossary: existingBase && Array.isArray(existingBase.glossary) ? existingBase.glossary : [],
        practice: {
          title: 'Latihan Hari ' + dayNum,
          steps: practiceSteps.length ? practiceSteps : ['Catat ringkasan dan poin praktik hari ini di catatan pribadi.']
        },
        checklist: existingBase && Array.isArray(existingBase.checklist) && existingBase.checklist.length
          ? existingBase.checklist
          : ['Saya sudah mempelajari materi Hari ' + dayNum + '.'],
        quiz: quizQ && quizOpts.length >= 2
          ? [{
              question: quizQ,
              options: quizOpts,
              answerIndex: Math.min(Math.max(0, quizAns), quizOpts.length - 1),
              explanation: quizExp || 'Cocokkan kembali dengan konsep inti di atas.'
            }]
          : (existingBase && Array.isArray(existingBase.quiz) ? existingBase.quiz : []),
        sources: sources.length ? sources : ['Catatan Materi Pribadi']
      };

      if (existingBase && existingBase.interactiveLab) {
        newObj.interactiveLab = existingBase.interactiveLab;
      }

      var errs = window.DFIRStorage.validateLessonObject(newObj);
      if (errs.length > 0) {
        fb.hidden = false;
        fb.className = 'lab-feedback is-err';
        fb.textContent = 'Periksa kembali inputmu: ' + errs.join(' ');
        return;
      }

      callbacks.onSaveLesson(newObj);
    });

    container.querySelector('#quick-edit-day-btn').addEventListener('click', function () {
      var val = Number(container.querySelector('#quick-edit-day-select').value);
      callbacks.onSelectEditDay(val);
    });

    container.querySelectorAll('.edit-custom-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onSelectEditDay(Number(btn.getAttribute('data-day')));
      });
    });

    container.querySelectorAll('.delete-custom-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onDeleteCustomLesson(Number(btn.getAttribute('data-day')));
      });
    });

    container.querySelector('#export-full-backup-btn').addEventListener('click', function () {
      var exportPayload = {
        type: 'dfir_notebook_full_backup',
        exportedAt: new Date().toISOString(),
        state: state
      };
      downloadJSON('dfir-cadangan-lengkap-' + window.DFIRStorage.getTodayISO() + '.json', exportPayload);
    });

    container.querySelector('#export-custom-only-btn').addEventListener('click', function () {
      var payload = customList.length > 0 ? customList : getDay31Template(nextDay, activeTrack);
      downloadJSON((isOsint ? 'osint' : 'dfir') + '-materi-lanjutan.json', payload);
    });

    container.querySelector('#download-day31-tpl-btn').addEventListener('click', function () {
      downloadJSON((isOsint ? 'osint' : 'dfir') + '-template-materi-hari-' + nextDay + '.json', getDay31Template(nextDay, activeTrack));
    });

    var statusBox = container.querySelector('#import-status-box');

    function handleImportString(rawText) {
      statusBox.hidden = false;
      statusBox.className = 'lab-feedback';
      statusBox.textContent = 'Memuat dan memvalidasi struktur JSON...';

      setTimeout(function () {
        try {
          var parsed = JSON.parse(rawText);
          if (parsed && typeof parsed === 'object' && parsed.type === 'dfir_notebook_full_backup' && parsed.state) {
            callbacks.onRestoreFullBackup(parsed.state);
            statusBox.className = 'lab-feedback is-ok';
            statusBox.textContent = 'Cadangan lengkap berhasil dipulihkan (progres, stopwatch log, catatan, dan materi kustom).';
            return;
          }

          var items = Array.isArray(parsed) ? parsed : [parsed];
          if (items.length === 0) {
            throw new Error('Array JSON kosong.');
          }
          var allErrors = [];
          items.forEach(function (item, idx) {
            var errs = window.DFIRStorage.validateLessonObject(item);
            if (errs.length > 0) {
              allErrors.push('Item #' + (idx + 1) + ': ' + errs.join(' '));
            }
          });
          if (allErrors.length > 0) {
            statusBox.className = 'lab-feedback is-err';
            statusBox.textContent = 'Validasi gagal. ' + allErrors.slice(0, 3).join(' | ');
            return;
          }
          callbacks.onImportLessons(items);
          statusBox.className = 'lab-feedback is-ok';
          statusBox.textContent = 'Berhasil mengimpor ' + items.length + ' materi baru/terbaru ke kurikulum.';
        } catch (err) {
          statusBox.className = 'lab-feedback is-err';
          statusBox.textContent = 'Format JSON tidak valid: ' + (err && err.message ? err.message : 'Pastikan tanda kutip dan kurung kurawal sesuai.');
        }
      }, 60);
    }

    container.querySelector('#import-json-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      statusBox.hidden = false;
      statusBox.className = 'lab-feedback';
      statusBox.textContent = 'Membaca file ' + file.name + '...';
      var reader = new FileReader();
      reader.onload = function () {
        handleImportString(String(reader.result || ''));
      };
      reader.onerror = function () {
        statusBox.className = 'lab-feedback is-err';
        statusBox.textContent = 'Gagal membaca file dari komputer. Coba tempel isi JSON ke kotak teks di bawahnya.';
      };
      reader.readAsText(file);
    });

    container.querySelector('#import-paste-btn').addEventListener('click', function () {
      var text = container.querySelector('#import-json-paste').value.trim();
      if (!text) {
        statusBox.hidden = false;
        statusBox.className = 'lab-feedback is-err';
        statusBox.textContent = 'Kotak teks JSON masih kosong. Tempel JSON atau pilih file terlebih dahulu.';
        return;
      }
      handleImportString(text);
    });
  }

  window.DFIREditor = {
    renderManage: renderManage
  };
})();

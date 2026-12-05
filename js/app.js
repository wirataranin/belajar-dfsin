(function () {
  var loaded = window.DFIRStorage.loadState();
  var state = loaded.state;
  var activeView = 'learn';
  var railFilter = 'all';
  var railSearchQuery = '';
  var swIntervalId = null;
  var lastModalTrigger = null;

  var TRACK_META = {
    dfir: {
      tag: 'DFIR-60',
      brandTitle: 'Catatan Lab Digital Forensik',
      brandSub: 'Kurikulum Pemula CHFI, NIST & DFIR',
      docTitle: 'Catatan Lab DFIR: Belajar Digital Forensik & CHFI 60 Hari',
      searchPlaceholder: 'Cari topik (misal: hash, NTFS, log)...',
      moduleFallback: 'CHFI',
      shortLabel: 'Digital Forensik (CHFI)'
    },
    osint: {
      tag: 'OSINT-60',
      brandTitle: 'Catatan Lab OSINT 60 Hari',
      brandSub: 'Jalur OSINT: NATO, ATP 2-22.9, SANS SEC487 & Berkeley',
      docTitle: 'Catatan Lab OSINT: Kurikulum Praktik 60 Hari',
      searchPlaceholder: 'Cari topik (misal: dork, WHOIS, DNS, EXIF)...',
      moduleFallback: 'OSINT',
      shortLabel: 'OSINT'
    }
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveTrack() {
    return window.DFIRStorage.normalizeTrack(state.activeTrack);
  }

  function getTrackMeta(track) {
    return TRACK_META[window.DFIRStorage.normalizeTrack(track || getActiveTrack())];
  }

  function getTrackBucket(track) {
    return window.DFIRStorage.getTrackBucket(state, track || getActiveTrack());
  }

  function getCurriculum(track) {
    return window.DFIRStorage.getMergedCurriculum(state, track || getActiveTrack());
  }

  function persistState(feedbackTargetEl) {
    var res = window.DFIRStorage.saveState(state);
    if (!res.ok && feedbackTargetEl) {
      feedbackTargetEl.textContent = res.error;
    }
  }

  function syncTrackHeaderUI() {
    var track = getActiveTrack();
    var meta = getTrackMeta(track);
    var tagEl = document.getElementById('brand-tag');
    var titleEl = document.getElementById('brand-title');
    var subEl = document.getElementById('brand-sub');
    var searchEl = document.getElementById('rail-search-input');

    if (tagEl) tagEl.textContent = meta.tag;
    if (titleEl) titleEl.textContent = meta.brandTitle;
    if (subEl) subEl.textContent = meta.brandSub;
    if (searchEl) searchEl.setAttribute('placeholder', meta.searchPlaceholder);
    document.title = meta.docTitle;

    document.querySelectorAll('.track-btn').forEach(function (btn) {
      var isSel = btn.getAttribute('data-track') === track;
      btn.classList.toggle('is-active', isSel);
      btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
    });
  }

  function formatHMS(ms) {
    var totalSec = Math.max(0, Math.floor(ms / 1000));
    var h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    var m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    var s = String(totalSec % 60).padStart(2, '0');
    return h + ':' + m + ':' + s;
  }

  function getElapsedStopwatchMs() {
    var sw = state.stopwatch;
    var base = Number(sw.accumulatedMs) || 0;
    if (sw.running && sw.startedAtMs) {
      return base + Math.max(0, Date.now() - sw.startedAtMs);
    }
    return base;
  }

  function updateStopwatchUI() {
    var sw = state.stopwatch;
    var swTrack = window.DFIRStorage.normalizeTrack(sw.track || getActiveTrack());
    var swTrackLabel = swTrack === 'osint' ? 'OSINT' : 'CHFI';
    var elapsed = getElapsedStopwatchMs();
    var display = document.getElementById('sw-display');
    var dot = document.getElementById('sw-state-dot');
    var stateText = document.getElementById('sw-state-text');
    var toggleBtn = document.getElementById('sw-toggle-btn');
    var saveBtn = document.getElementById('sw-save-btn');
    var resetBtn = document.getElementById('sw-reset-btn');
    var todaySum = document.getElementById('sw-today-summary');

    if (display) display.textContent = formatHMS(elapsed);

    if (sw.running) {
      dot.className = 'status-dot is-running';
      stateText.textContent = 'Berjalan (' + swTrackLabel + ')';
      toggleBtn.textContent = 'Jeda';
    } else if (elapsed > 0) {
      dot.className = 'status-dot is-paused';
      stateText.textContent = 'Dijeda (' + swTrackLabel + ')';
      toggleBtn.textContent = 'Lanjutkan';
    } else {
      dot.className = 'status-dot';
      stateText.textContent = 'Siap';
      toggleBtn.textContent = 'Mulai Belajar';
    }

    var hasSeconds = elapsed >= 1000;
    saveBtn.disabled = !hasSeconds;
    resetBtn.disabled = !sw.running && elapsed === 0;

    var todayIso = window.DFIRStorage.getTodayISO();
    var activeTrack = getActiveTrack();
    var todaySeconds = (state.studySessions || []).reduce(function (acc, item) {
      var itemTrack = window.DFIRStorage.normalizeTrack(item && item.track);
      if (item && item.date === todayIso && itemTrack === activeTrack) {
        return acc + (Number(item.durationSeconds) || 0);
      }
      return acc;
    }, 0);
    var todayMin = Math.round(todaySeconds / 60);
    todaySum.textContent = 'Hari ini (' + (activeTrack === 'osint' ? 'OSINT' : 'CHFI') + '): ' + todayMin + ' / ' + (state.dailyGoalMinutes || 30) + ' menit';
  }

  function syncStopwatchDayOptions() {
    var select = document.getElementById('sw-day-select');
    if (!select) return;
    var activeTrack = getActiveTrack();
    var swTrack = window.DFIRStorage.normalizeTrack(state.stopwatch.track || activeTrack);
    var curriculum = getCurriculum(swTrack);
    var bucket = getTrackBucket(swTrack);
    var selectedDay = Number(state.stopwatch.day) || bucket.activeDay || 1;
    var prefix = swTrack === 'osint' ? 'OSINT ' : 'CHFI ';
    select.innerHTML = curriculum
      .map(function (l) {
        return '<option value="' + l.day + '"' + (l.day === selectedDay ? ' selected' : '') + '>' + prefix + 'Hari ' + String(l.day).padStart(2, '0') + ': ' + escapeHTML(l.title) + '</option>';
      })
      .join('');
  }

  function startStopwatchTicker() {
    if (swIntervalId) clearInterval(swIntervalId);
    if (state.stopwatch.running) {
      swIntervalId = setInterval(updateStopwatchUI, 250);
    }
  }

  function toggleStopwatch() {
    var sw = state.stopwatch;
    var feedback = document.getElementById('sw-feedback');
    if (!sw.track) sw.track = getActiveTrack();
    if (sw.running) {
      sw.accumulatedMs = getElapsedStopwatchMs();
      sw.running = false;
      sw.startedAtMs = null;
      if (swIntervalId) clearInterval(swIntervalId);
      feedback.textContent = 'Stopwatch dijeda. Tekan Simpan Sesi kapan saja untuk mencatat ke grafik.';
    } else {
      if (getElapsedStopwatchMs() === 0) {
        sw.track = getActiveTrack();
        sw.day = getTrackBucket(sw.track).activeDay || 1;
      }
      sw.startedAtMs = Date.now();
      sw.running = true;
      startStopwatchTicker();
      var label = sw.track === 'osint' ? 'OSINT' : 'CHFI';
      feedback.textContent = 'Stopwatch berjalan untuk ' + label + ' Hari ' + sw.day + '.';
    }
    persistState(feedback);
    syncStopwatchDayOptions();
    updateStopwatchUI();
  }

  function resetStopwatch() {
    var activeTrack = getActiveTrack();
    state.stopwatch.running = false;
    state.stopwatch.startedAtMs = null;
    state.stopwatch.accumulatedMs = 0;
    state.stopwatch.track = activeTrack;
    state.stopwatch.day = getTrackBucket(activeTrack).activeDay || 1;
    if (swIntervalId) clearInterval(swIntervalId);
    document.getElementById('sw-feedback').textContent = 'Stopwatch direset ke 00:00:00.';
    persistState();
    syncStopwatchDayOptions();
    updateStopwatchUI();
  }

  function openModal(title, bodyHtml, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement;
    var overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    overlay.hidden = false;
    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var overlay = document.getElementById('modal-overlay');
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.getElementById('modal-body').innerHTML = '';
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  function openSaveSessionModal(triggerEl) {
    var elapsedMs = getElapsedStopwatchMs();
    var durationSec = Math.max(1, Math.round(elapsedMs / 1000));
    var mins = Math.round((durationSec / 60) * 10) / 10;
    var targetTrack = window.DFIRStorage.normalizeTrack(state.stopwatch.track || getActiveTrack());
    var targetDay = Number(state.stopwatch.day) || getTrackBucket(targetTrack).activeDay || 1;
    var trackName = getTrackMeta(targetTrack).shortLabel;

    var html =
      '<form id="save-session-form" class="form-stack">' +
        '<p>Durasi terekam: <strong>' + formatHMS(elapsedMs) + '</strong> (' + mins + ' menit) untuk <strong>' + escapeHTML(trackName) + ' - Hari ' + targetDay + '</strong>.</p>' +
        '<div class="field-group">' +
          '<label for="session-note-input" class="field-label">Catatan singkat sesi ini (opsional)</label>' +
          '<input id="session-note-input" type="text" class="field-input" placeholder="Contoh: Selesai latihan &amp; kuis hari ini">' +
        '</div>' +
        '<div class="button-row">' +
          '<button type="submit" class="btn btn-accent">Simpan ke Grafik Belajar</button>' +
          '<button type="button" id="cancel-save-session" class="btn btn-secondary">Batal</button>' +
        '</div>' +
      '</form>';

    openModal('Simpan Sesi Stopwatch', html, triggerEl);
    var body = document.getElementById('modal-body');
    body.querySelector('#cancel-save-session').addEventListener('click', closeModal);
    body.querySelector('#save-session-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var noteVal = body.querySelector('#session-note-input').value.trim();
      state.studySessions.push({
        id: 'ses-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        date: window.DFIRStorage.getTodayISO(),
        track: targetTrack,
        day: targetDay,
        durationSeconds: durationSec,
        note: noteVal,
        createdAt: new Date().toISOString()
      });
      state.stopwatch.running = false;
      state.stopwatch.startedAtMs = null;
      state.stopwatch.accumulatedMs = 0;
      state.stopwatch.track = getActiveTrack();
      state.stopwatch.day = getTrackBucket(getActiveTrack()).activeDay || 1;
      if (swIntervalId) clearInterval(swIntervalId);
      persistState(document.getElementById('sw-feedback'));
      closeModal();
      syncStopwatchDayOptions();
      updateStopwatchUI();
      document.getElementById('sw-feedback').textContent = 'Sesi ' + mins + ' menit untuk ' + trackName + ' Hari ' + targetDay + ' berhasil disimpan.';
      if (activeView === 'analytics') renderActiveView();
    });
  }

  function openManualLogModal(triggerEl) {
    var activeTrack = getActiveTrack();
    var bucket = getTrackBucket(activeTrack);
    var curriculum = getCurriculum(activeTrack);
    var trackName = getTrackMeta(activeTrack).shortLabel;
    var html =
      '<form id="manual-log-form" class="form-stack" novalidate>' +
        '<p class="field-hint">Jalur aktif saat ini: <strong>' + escapeHTML(trackName) + '</strong></p>' +
        '<div class="field-group">' +
          '<label for="manual-day" class="field-label">Materi Hari</label>' +
          '<select id="manual-day" class="field-select">' +
            curriculum.map(function (l) {
              return '<option value="' + l.day + '"' + (l.day === bucket.activeDay ? ' selected' : '') + '>Hari ' + l.day + ': ' + escapeHTML(l.title) + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div class="form-grid-2">' +
          '<div class="field-group">' +
            '<label for="manual-date" class="field-label">Tanggal Belajar</label>' +
            '<input id="manual-date" type="date" class="field-input" value="' + window.DFIRStorage.getTodayISO() + '" required>' +
          '</div>' +
          '<div class="field-group">' +
            '<label for="manual-minutes" class="field-label">Durasi (menit)</label>' +
            '<input id="manual-minutes" type="number" min="1" max="600" class="field-input" placeholder="Contoh: 30" required>' +
          '</div>' +
        '</div>' +
        '<div class="field-group">' +
          '<label for="manual-note" class="field-label">Catatan Singkat (opsional)</label>' +
          '<input id="manual-note" type="text" class="field-input" placeholder="Apa yang kamu pelajari atau catat?">' +
        '</div>' +
        '<div id="manual-log-error" class="lab-feedback is-err" hidden></div>' +
        '<div class="button-row">' +
          '<button type="submit" class="btn btn-accent">Tambahkan Sesi</button>' +
          '<button type="button" id="cancel-manual-log" class="btn btn-secondary">Batal</button>' +
        '</div>' +
      '</form>';

    openModal('Catat Sesi Belajar Manual (' + trackName + ')', html, triggerEl);
    var body = document.getElementById('modal-body');
    body.querySelector('#cancel-manual-log').addEventListener('click', closeModal);
    body.querySelector('#manual-log-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var dayVal = Number(body.querySelector('#manual-day').value);
      var dateVal = body.querySelector('#manual-date').value;
      var minVal = Number(body.querySelector('#manual-minutes').value);
      var noteVal = body.querySelector('#manual-note').value.trim();
      var errEl = body.querySelector('#manual-log-error');

      if (!dateVal || !Number.isFinite(minVal) || minVal < 1 || minVal > 600) {
        errEl.hidden = false;
        errEl.textContent = 'Masukkan tanggal yang valid dan durasi antara 1 sampai 600 menit.';
        return;
      }

      state.studySessions.push({
        id: 'ses-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        date: dateVal,
        track: activeTrack,
        day: dayVal,
        durationSeconds: Math.round(minVal * 60),
        note: noteVal,
        createdAt: new Date().toISOString()
      });
      persistState(document.getElementById('sw-feedback'));
      closeModal();
      updateStopwatchUI();
      document.getElementById('sw-feedback').textContent = 'Sesi manual ' + minVal + ' menit (' + trackName + ' Hari ' + dayVal + ') ditambahkan.';
      if (activeView === 'analytics') renderActiveView();
    });
  }

  function switchTrack(nextTrack) {
    var normalized = window.DFIRStorage.normalizeTrack(nextTrack);
    if (normalized === getActiveTrack()) return;

    state.activeTrack = normalized;
    state._editingDayNumber = null;
    state._sessionFilterDay = 'all';

    if (!state.stopwatch.running && getElapsedStopwatchMs() === 0) {
      state.stopwatch.track = normalized;
      state.stopwatch.day = getTrackBucket(normalized).activeDay || 1;
    }

    persistState();
    syncTrackHeaderUI();
    syncStopwatchDayOptions();
    updateStopwatchUI();
    renderActiveView();
  }

  function renderRail() {
    var activeTrack = getActiveTrack();
    var curriculum = getCurriculum(activeTrack);
    var bucket = getTrackBucket(activeTrack);
    var listEl = document.getElementById('curriculum-nav-list');
    var captionEl = document.getElementById('rail-progress-caption');

    var doneCount = curriculum.filter(function (l) { return Boolean(bucket.completedDays[l.day]); }).length;
    captionEl.textContent = doneCount + ' dari ' + curriculum.length + ' hari selesai (' + (activeTrack === 'osint' ? 'OSINT' : 'CHFI') + ')';

    var q = railSearchQuery.trim().toLowerCase();
    var filtered = curriculum.filter(function (l) {
      var isDone = Boolean(bucket.completedDays[l.day]);
      if (railFilter === 'done' && !isDone) return false;
      if (railFilter === 'pending' && isDone) return false;
      if (!q) return true;
      var hay = ('hari ' + l.day + ' ' + l.title + ' ' + l.phase + ' ' + (l.chfiModule || '') + ' ' + (l.summary || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="state-box" style="margin:8px 4px;">' +
          '<h3>Tidak ada materi cocok</h3>' +
          '<p>Coba kata kunci lain atau ubah filter ke Semua.</p>' +
        '</div>';
      return;
    }

    var groups = {};
    var order = [];
    filtered.forEach(function (l) {
      if (!groups[l.phase]) {
        groups[l.phase] = [];
        order.push(l.phase);
      }
      groups[l.phase].push(l);
    });

    listEl.innerHTML = order
      .map(function (phaseName) {
        return (
          '<div>' +
            '<h3 class="phase-group-title">' + escapeHTML(phaseName) + '</h3>' +
            groups[phaseName].map(function (lesson) {
              var isCurrent = lesson.day === bucket.activeDay && activeView === 'learn';
              var isDone = Boolean(bucket.completedDays[lesson.day]);
              return (
                '<button type="button" class="day-nav-btn' + (isCurrent ? ' is-active' : '') + '" data-day="' + lesson.day + '"' + (isCurrent ? ' aria-current="page"' : '') + '>' +
                  '<span class="day-nav-meta">' +
                    '<span class="day-nav-num">HARI ' + String(lesson.day).padStart(2, '0') + (lesson.day > 30 ? ' (LANJUTAN)' : '') + '</span>' +
                    '<span class="day-nav-title">' + escapeHTML(lesson.title) + '</span>' +
                  '</span>' +
                  '<span class="day-nav-status' + (isDone ? ' is-done' : '') + '">' + (isDone ? 'Selesai' : 'Belum') + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>'
        );
      })
      .join('');

    listEl.querySelectorAll('.day-nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectDay(Number(btn.getAttribute('data-day')));
        closeMobileDrawer();
      });
    });
  }

  function selectDay(dayNum) {
    var activeTrack = getActiveTrack();
    var keys = window.DFIRStorage.getTrackKeys(activeTrack);
    state[keys.activeDayKey] = dayNum;
    if (!state.stopwatch.running && getElapsedStopwatchMs() === 0) {
      state.stopwatch.track = activeTrack;
      state.stopwatch.day = dayNum;
    }
    persistState();
    switchView('learn');
    syncStopwatchDayOptions();
    updateStopwatchUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLesson() {
    var activeTrack = getActiveTrack();
    var meta = getTrackMeta(activeTrack);
    var bucket = getTrackBucket(activeTrack);
    var keys = bucket.keys;
    var container = document.getElementById('lesson-container');
    var curriculum = getCurriculum(activeTrack);
    var lesson = curriculum.find(function (l) { return l.day === bucket.activeDay; }) || curriculum[0];
    if (!lesson) {
      container.innerHTML = '<div class="state-box is-error"><h3>Materi tidak ditemukan</h3><p>Belum ada kurikulum termuat.</p></div>';
      return;
    }
    state[keys.activeDayKey] = lesson.day;

    var isDone = Boolean(bucket.completedDays[lesson.day]);
    var noteText = bucket.notes[lesson.day] || '';
    var savedChecks = bucket.checklists[lesson.day] || [];
    var savedQuiz = bucket.quizScores && bucket.quizScores[lesson.day];
    var dailyLab = lesson.day > 30
      ? window[activeTrack === 'osint' ? 'OSINT_ADVANCED_LABS' : 'DFIR_ADVANCED_LABS'] && window[activeTrack === 'osint' ? 'OSINT_ADVANCED_LABS' : 'DFIR_ADVANCED_LABS'][lesson.day - 31]
      : window.DFIR_DAILY_LABS && window.DFIR_DAILY_LABS[activeTrack] && window.DFIR_DAILY_LABS[activeTrack][lesson.day];
    var prevLesson = curriculum.find(function (l) { return l.day === lesson.day - 1; });
    var nextLesson = curriculum.find(function (l) { return l.day === lesson.day + 1; });

    var sectionsHtml = (lesson.sections || []).map(function (sec) {
      var paras = (sec.paragraphs || []).map(function (p) { return '<p>' + escapeHTML(p) + '</p>'; }).join('');
      var bullets = (sec.bullets && sec.bullets.length)
        ? '<ul class="lesson-list">' + sec.bullets.map(function (b) { return '<li>' + escapeHTML(b) + '</li>'; }).join('') + '</ul>'
        : '';
      return '<section class="lesson-section"><h2>' + escapeHTML(sec.heading) + '</h2>' + paras + bullets + '</section>';
    }).join('');

    var glossaryHtml = (lesson.glossary && lesson.glossary.length)
      ? '<section class="lesson-section">' +
          '<h2>Glosarium Istilah Pemula</h2>' +
          '<div class="glossary-grid">' +
            lesson.glossary.map(function (g) {
              return '<div class="glossary-item"><span class="glossary-term">' + escapeHTML(g.term) + '</span><p class="glossary-def">' + escapeHTML(g.def) + '</p></div>';
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    var practiceHtml = lesson.practice
      ? '<section class="lesson-section">' +
          '<h2>' + escapeHTML(lesson.practice.title || 'Latihan Mandiri') + '</h2>' +
          '<div class="practice-box">' +
            '<ol class="lesson-list">' +
              (lesson.practice.steps || []).map(function (st) { return '<li>' + escapeHTML(st) + '</li>'; }).join('') +
            '</ol>' +
            (lesson.practice.command ? '<pre class="code-snippet">' + escapeHTML(lesson.practice.command) + '</pre>' : '') +
          '</div>' +
        '</section>'
      : '';

    var checklistHtml = (lesson.checklist && lesson.checklist.length)
      ? '<section class="lesson-section">' +
          '<h2>Checklist Pemahaman Hari ' + lesson.day + '</h2>' +
          '<div class="checklist-items">' +
            lesson.checklist.map(function (item, idx) {
              var checked = savedChecks[idx] ? ' checked' : '';
              return (
                '<label class="check-row" for="chk-' + activeTrack + '-' + lesson.day + '-' + idx + '">' +
                  '<input type="checkbox" id="chk-' + activeTrack + '-' + lesson.day + '-' + idx + '" class="lesson-check-input" data-idx="' + idx + '"' + checked + '>' +
                  '<span>' + escapeHTML(item) + '</span>' +
                '</label>'
              );
            }).join('') +
          '</div>' +
        '</section>'
      : '';

    var quizHtml = (lesson.quiz && lesson.quiz.length)
      ? '<section class="lesson-section" id="quiz-section">' +
          '<h2>Kuis Cek Paham (' + lesson.quiz.length + ' Soal)</h2>' +
          '<p>Jawab semua soal, lalu periksa untuk melihat pembahasan dan menyimpan skormu.</p>' +
          '<form id="lesson-quiz-form" class="quiz-card">' +
            lesson.quiz.map(function (q, qIdx) {
              return (
                '<div class="quiz-question">' +
                  '<p class="quiz-q-title">' + (qIdx + 1) + '. ' + escapeHTML(q.question) + '</p>' +
                  '<div class="quiz-options">' +
                    q.options.map(function (opt, oIdx) {
                      return (
                        '<label class="quiz-option-label" for="q-' + activeTrack + '-' + lesson.day + '-' + qIdx + '-' + oIdx + '">' +
                          '<input type="radio" name="q-' + qIdx + '" id="q-' + activeTrack + '-' + lesson.day + '-' + qIdx + '-' + oIdx + '" value="' + oIdx + '">' +
                          '<span>' + escapeHTML(opt) + '</span>' +
                        '</label>'
                      );
                    }).join('') +
                  '</div>' +
                  '<div id="quiz-explain-' + qIdx + '" class="quiz-explain" hidden></div>' +
                '</div>'
              );
            }).join('') +
            '<div class="button-row" style="margin-top:16px;">' +
              '<button type="submit" class="btn btn-primary-navy">Periksa Jawaban Kuis</button>' +
              '<span id="quiz-score-badge" class="quiz-score-badge" aria-live="polite">' +
                (savedQuiz ? 'Skor terakhir: ' + Number(savedQuiz.score) + ' / ' + Number(savedQuiz.total) : '') +
              '</span>' +
            '</div>' +
          '</form>' +
        '</section>'
      : '';

    var sourcesHtml = (lesson.sources && lesson.sources.length)
      ? '<section class="lesson-section">' +
          '<h2>Sumber Referensi Materi</h2>' +
          '<div class="sources-box"><ul class="lesson-list">' +
            lesson.sources.map(function (s) { return '<li>' + escapeHTML(s) + '</li>'; }).join('') +
          '</ul></div>' +
        '</section>'
      : '';

    var errorBanner = !loaded.ok
      ? '<div class="state-box is-error" style="margin-bottom:20px;"><h3>Peringatan Penyimpanan</h3><p>' + escapeHTML(loaded.error) + '</p></div>'
      : '';

    container.innerHTML =
      errorBanner +
      '<article>' +
        '<header class="lesson-header">' +
          '<div class="lesson-meta-strip">' +
            '<span class="meta-tag meta-tag-accent">' + escapeHTML(meta.shortLabel.toUpperCase()) + ' - HARI ' + String(lesson.day).padStart(2, '0') + ' / ' + curriculum.length + '</span>' +
            '<span class="meta-tag">' + escapeHTML(lesson.phase) + '</span>' +
            '<span class="meta-tag">' + escapeHTML(lesson.chfiModule || meta.moduleFallback) + '</span>' +
            '<span class="meta-tag">Estimasi ' + (lesson.estimatedMinutes || 30) + ' menit</span>' +
            (isDone ? '<span class="meta-tag meta-tag-done">Status: Selesai</span>' : '') +
          '</div>' +
          '<h1 class="lesson-title">' + escapeHTML(lesson.title) + '</h1>' +
          '<p class="lesson-subtitle">' + escapeHTML(lesson.summary) + '</p>' +
          '<div class="lesson-top-actions">' +
            '<button type="button" id="toggle-complete-btn" class="btn ' + (isDone ? 'btn-secondary' : 'btn-accent') + '">' +
              (isDone ? 'Batal Tandai Selesai' : 'Tandai Hari Ini Selesai') +
            '</button>' +
            '<button type="button" id="focus-stopwatch-day-btn" class="btn btn-secondary">' +
              'Arahkan Stopwatch ke Hari ' + lesson.day +
            '</button>' +
            '<button type="button" id="edit-this-day-btn" class="btn btn-ghost">' +
              'Edit Materi Hari Ini' +
            '</button>' +
            (dailyLab ? '<button type="button" id="jump-lab-btn" class="btn btn-secondary">Buka Lab Harian</button>' : '') +
            (lesson.interactiveLab ? '<button type="button" id="jump-special-lab-btn" class="btn btn-secondary">Buka Lab Khusus</button>' : '') +
            (lesson.quiz && lesson.quiz.length ? '<button type="button" id="jump-quiz-btn" class="btn btn-secondary">Kuis ' + lesson.quiz.length + ' Soal</button>' : '') +
          '</div>' +
        '</header>' +

        (lesson.analogy
          ? '<div class="callout-analogy">' +
              '<h2 class="callout-title">Analogi Pemula (Dari Nol Banget)</h2>' +
              '<p>' + escapeHTML(lesson.analogy) + '</p>' +
            '</div>'
          : ''
        ) +

        sectionsHtml +
        '<div id="daily-lab-slot"></div>' +
        '<div id="interactive-lab-slot"></div>' +
        glossaryHtml +
        practiceHtml +
        checklistHtml +
        quizHtml +

        '<section class="lesson-section">' +
          '<h2>Catatan Belajar Pribadi (' + escapeHTML(activeTrack === 'osint' ? 'OSINT' : 'CHFI') + ' Hari ' + lesson.day + ')</h2>' +
          '<div class="field-group">' +
            '<label for="lesson-personal-note" class="field-label">Tulis ringkasan dengan bahasamu sendiri, istilah baru, atau pertanyaan lanjutan</label>' +
            '<textarea id="lesson-personal-note" class="field-textarea" placeholder="Catatanmu tersimpan otomatis di browser ini...">' + escapeHTML(noteText) + '</textarea>' +
            '<p id="note-save-status" class="field-hint" aria-live="polite"></p>' +
          '</div>' +
        '</section>' +

        sourcesHtml +

        '<nav class="lesson-footer-nav" aria-label="Navigasi antar hari">' +
          (prevLesson
            ? '<button type="button" id="prev-day-btn" class="btn btn-secondary">Sebelumnya: Hari ' + prevLesson.day + '</button>'
            : '<span></span>'
          ) +
          (nextLesson
            ? '<button type="button" id="next-day-btn" class="btn btn-primary-navy">Berikutnya: Hari ' + nextLesson.day + '</button>'
            : '<button type="button" id="goto-manage-btn" class="btn btn-accent">Tambah Materi Lanjutan (Hari ' + (lesson.day + 1) + '+)</button>'
          ) +
        '</nav>' +
      '</article>';

    if (dailyLab) {
      if (lesson.day > 30) {
        window.DFIRLabs.renderCaseLab(activeTrack, lesson.day, container.querySelector('#daily-lab-slot'));
      } else {
        window.DFIRLabs.renderDailyLab(activeTrack, lesson.day, container.querySelector('#daily-lab-slot'));
      }
    }
    if (lesson.interactiveLab) {
      window.DFIRLabs.renderLab(lesson.interactiveLab, container.querySelector('#interactive-lab-slot'));
    }

    [['jump-lab-btn', 'daily-lab-slot'], ['jump-special-lab-btn', 'interactive-lab-slot'], ['jump-quiz-btn', 'quiz-section']]
      .forEach(function (pair) {
        var button = container.querySelector('#' + pair[0]);
        if (button) {
          button.addEventListener('click', function () {
            container.querySelector('#' + pair[1]).scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      });

    container.querySelector('#toggle-complete-btn').addEventListener('click', function () {
      if (state[keys.completedDaysKey][lesson.day]) {
        delete state[keys.completedDaysKey][lesson.day];
      } else {
        state[keys.completedDaysKey][lesson.day] = {
          completedAt: new Date().toISOString()
        };
      }
      persistState();
      renderRail();
      renderLesson();
    });

    container.querySelector('#focus-stopwatch-day-btn').addEventListener('click', function () {
      state.stopwatch.track = activeTrack;
      state.stopwatch.day = lesson.day;
      persistState();
      syncStopwatchDayOptions();
      updateStopwatchUI();
      document.getElementById('sw-feedback').textContent = 'Stopwatch sekarang diarahkan untuk mencatat ' + meta.shortLabel + ' Hari ' + lesson.day + '.';
    });

    container.querySelector('#edit-this-day-btn').addEventListener('click', function () {
      state._editingDayNumber = lesson.day;
      switchView('manage');
    });

    container.querySelectorAll('.lesson-check-input').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var idx = Number(chk.getAttribute('data-idx'));
        if (!Array.isArray(state[keys.checklistsKey][lesson.day])) {
          state[keys.checklistsKey][lesson.day] = [];
        }
        state[keys.checklistsKey][lesson.day][idx] = chk.checked;
        persistState();
      });
    });

    var noteEl = container.querySelector('#lesson-personal-note');
    var noteStatus = container.querySelector('#note-save-status');
    noteEl.addEventListener('input', function () {
      state[keys.notesKey][lesson.day] = noteEl.value;
      persistState();
      noteStatus.textContent = 'Catatan tersimpan otomatis.';
    });

    var quizForm = container.querySelector('#lesson-quiz-form');
    if (quizForm) {
      quizForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var answered = lesson.quiz.every(function (_, qIdx) {
          return Boolean(quizForm.querySelector('input[name="q-' + qIdx + '"]:checked'));
        });
        if (!answered) {
          quizForm.querySelector('#quiz-score-badge').textContent = 'Jawab semua ' + lesson.quiz.length + ' soal dulu.';
          return;
        }
        var correctCount = 0;
        lesson.quiz.forEach(function (q, qIdx) {
          var selected = quizForm.querySelector('input[name="q-' + qIdx + '"]:checked');
          var expEl = quizForm.querySelector('#quiz-explain-' + qIdx);
          expEl.hidden = false;
          var ans = Number(selected.value);
          if (ans === q.answerIndex) {
            correctCount++;
            expEl.className = 'quiz-explain is-correct';
            expEl.textContent = 'Benar. ' + (q.explanation || '');
          } else {
            expEl.className = 'quiz-explain is-wrong';
            expEl.textContent = 'Kurang tepat. Jawaban benar: "' + q.options[q.answerIndex] + '". ' + (q.explanation || '');
          }
        });
        state[keys.quizScoresKey][lesson.day] = { score: correctCount, total: lesson.quiz.length };
        persistState();
        quizForm.querySelector('#quiz-score-badge').textContent = 'Skor: ' + correctCount + ' / ' + lesson.quiz.length;
      });
    }

    var prevBtn = container.querySelector('#prev-day-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { selectDay(prevLesson.day); });
    var nextBtn = container.querySelector('#next-day-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { selectDay(nextLesson.day); });
    var gotoManageBtn = container.querySelector('#goto-manage-btn');
    if (gotoManageBtn) gotoManageBtn.addEventListener('click', function () { switchView('manage'); });
  }

  function renderActiveView() {
    var learnPanel = document.getElementById('panel-learn');
    var analyticsPanel = document.getElementById('panel-analytics');
    var managePanel = document.getElementById('panel-manage');

    learnPanel.hidden = activeView !== 'learn';
    analyticsPanel.hidden = activeView !== 'analytics';
    managePanel.hidden = activeView !== 'manage';

    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      var isSel = btn.getAttribute('data-view') === activeView;
      btn.classList.toggle('is-active', isSel);
      btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });

    var activeTrack = getActiveTrack();
    var keys = window.DFIRStorage.getTrackKeys(activeTrack);
    var curriculum = getCurriculum(activeTrack);
    renderRail();

    if (activeView === 'learn') {
      renderLesson();
    } else if (activeView === 'analytics') {
      window.DFIRCharts.renderAnalytics(
        document.getElementById('analytics-container'),
        state,
        curriculum,
        {
          onGoalChange: function (newGoal) {
            state.dailyGoalMinutes = newGoal;
            persistState();
            updateStopwatchUI();
            renderActiveView();
          },
          onStartStopwatch: function () {
            if (!state.stopwatch.running) toggleStopwatch();
            switchView('learn');
          },
          onJumpToDay: function (d) {
            selectDay(d);
          },
          onFilterSessionDay: function (val) {
            state._sessionFilterDay = val;
            renderActiveView();
          },
          onDeleteSession: function (id) {
            state.studySessions = (state.studySessions || []).filter(function (s) { return s.id !== id; });
            persistState();
            updateStopwatchUI();
            renderActiveView();
          }
        }
      );
    } else if (activeView === 'manage') {
      window.DFIREditor.renderManage(
        document.getElementById('manage-container'),
        state,
        curriculum,
        {
          onSelectEditDay: function (dayNum) {
            state._editingDayNumber = dayNum;
            renderActiveView();
          },
          onSaveLesson: function (lessonObj) {
            var list = state[keys.customDaysKey] || [];
            var idx = list.findIndex(function (x) { return Number(x.day) === Number(lessonObj.day); });
            if (idx >= 0) {
              list[idx] = lessonObj;
            } else {
              list.push(lessonObj);
            }
            state[keys.customDaysKey] = list;
            state._editingDayNumber = null;
            state[keys.activeDayKey] = lessonObj.day;
            persistState();
            syncStopwatchDayOptions();
            switchView('learn');
            document.getElementById('sw-feedback').textContent = 'Materi ' + getTrackMeta(activeTrack).shortLabel + ' Hari ' + lessonObj.day + ' berhasil disimpan.';
          },
          onDeleteCustomLesson: function (dayNum) {
            state[keys.customDaysKey] = (state[keys.customDaysKey] || []).filter(function (x) { return Number(x.day) !== Number(dayNum); });
            if (Number(state[keys.activeDayKey]) === Number(dayNum)) {
              state[keys.activeDayKey] = 1;
            }
            persistState();
            syncStopwatchDayOptions();
            renderActiveView();
          },
          onImportLessons: function (items) {
            var list = state[keys.customDaysKey] || [];
            items.forEach(function (item) {
              var idx = list.findIndex(function (x) { return Number(x.day) === Number(item.day); });
              if (idx >= 0) {
                list[idx] = item;
              } else {
                list.push(item);
              }
            });
            state[keys.customDaysKey] = list;
            persistState();
            syncStopwatchDayOptions();
            renderRail();
          },
          onRestoreFullBackup: function (restoredState) {
            state = Object.assign(window.DFIRStorage.createDefaultState(), restoredState);
            state.activeTrack = window.DFIRStorage.normalizeTrack(state.activeTrack);
            persistState();
            syncTrackHeaderUI();
            syncStopwatchDayOptions();
            updateStopwatchUI();
            startStopwatchTicker();
            renderActiveView();
          }
        }
      );
    }
  }

  function switchView(viewName) {
    activeView = viewName;
    renderActiveView();
  }

  function openMobileDrawer() {
    var rail = document.getElementById('curriculum-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var btn = document.getElementById('mobile-menu-btn');
    rail.classList.add('is-open');
    backdrop.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    var closeBtn = document.getElementById('rail-close-mobile-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeMobileDrawer() {
    var rail = document.getElementById('curriculum-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var btn = document.getElementById('mobile-menu-btn');
    if (!rail.classList.contains('is-open')) return;
    rail.classList.remove('is-open');
    backdrop.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }

  function syncThemeButton() {
    var current = window.DFIRStorage.getTheme();
    var btn = document.getElementById('theme-toggle-btn');
    var label = document.getElementById('theme-toggle-label');
    if (current === 'dark') {
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Ubah tema tampilan ke mode terang');
      label.textContent = 'Mode Terang';
    } else {
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Ubah tema tampilan ke mode gelap');
      label.textContent = 'Mode Gelap';
    }
  }

  function init() {
    window.DFIRStorage.setTheme(window.DFIRStorage.getTheme());
    syncThemeButton();
    syncTrackHeaderUI();
    syncStopwatchDayOptions();
    updateStopwatchUI();
    startStopwatchTicker();
    renderActiveView();

    document.querySelectorAll('.track-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTrack(btn.getAttribute('data-track'));
      });
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', function () {
      var next = window.DFIRStorage.getTheme() === 'dark' ? 'light' : 'dark';
      window.DFIRStorage.setTheme(next);
      syncThemeButton();
    });

    var tabs = Array.from(document.querySelectorAll('.tab-btn'));
    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        switchView(tab.getAttribute('data-view'));
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var nextTab = tabs[(idx + dir + tabs.length) % tabs.length];
          nextTab.focus();
          switchView(nextTab.getAttribute('data-view'));
        }
      });
    });

    document.getElementById('sw-day-select').addEventListener('change', function (e) {
      state.stopwatch.day = Number(e.target.value);
      persistState();
    });
    document.getElementById('sw-toggle-btn').addEventListener('click', toggleStopwatch);
    document.getElementById('sw-save-btn').addEventListener('click', function (e) {
      openSaveSessionModal(e.currentTarget);
    });
    document.getElementById('sw-reset-btn').addEventListener('click', resetStopwatch);
    document.getElementById('open-manual-log-btn').addEventListener('click', function (e) {
      openManualLogModal(e.currentTarget);
    });

    document.getElementById('desktop-rail-toggle').addEventListener('click', function (e) {
      var shell = document.getElementById('workspace-shell');
      var collapsed = shell.classList.toggle('is-rail-collapsed');
      e.currentTarget.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });

    document.getElementById('mobile-menu-btn').addEventListener('click', openMobileDrawer);
    document.getElementById('rail-close-mobile-btn').addEventListener('click', closeMobileDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeMobileDrawer);

    document.getElementById('rail-search-input').addEventListener('input', function (e) {
      railSearchQuery = e.target.value;
      renderRail();
    });

    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        railFilter = chip.getAttribute('data-rail-filter');
        document.querySelectorAll('.filter-chip').forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        renderRail();
      });
    });

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', function (e) {
      if (e.target.id === 'modal-overlay') closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        closeMobileDrawer();
      }
    });

    setupPwaSupport();
  }

  function setupPwaSupport() {
    var installBtn = document.getElementById('install-pwa-btn');
    var deferredPrompt = null;

    if (installBtn) {
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        installBtn.hidden = false;
      });

      installBtn.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(function () {
          deferredPrompt = null;
          installBtn.hidden = true;
        });
      });

      window.addEventListener('appinstalled', function () {
        deferredPrompt = null;
        installBtn.hidden = true;
      });
    }

    if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

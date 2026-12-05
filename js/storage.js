(function () {
  var STORAGE_KEY = 'dfir_notebook_state_v1';
  var THEME_KEY = 'dfir_notebook_theme';
  var VALID_TRACKS = { dfir: true, osint: true };

  function normalizeTrack(track) {
    return VALID_TRACKS[track] ? track : 'dfir';
  }

  function getTodayISO() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function createDefaultState() {
    return {
      version: 2,
      activeTrack: 'dfir',
      activeDay: 1,
      activeDay_osint: 1,
      dailyGoalMinutes: 30,
      completedDays: {},
      completedDays_osint: {},
      notes: {},
      notes_osint: {},
      checklists: {},
      checklists_osint: {},
      quizScores: {},
      quizScores_osint: {},
      studySessions: [],
      customDays: [],
      customDays_osint: [],
      stopwatch: {
        running: false,
        startedAtMs: null,
        accumulatedMs: 0,
        day: 1,
        track: 'dfir'
      }
    };
  }

  function ensureObject(val) {
    return val && typeof val === 'object' && !Array.isArray(val) ? val : {};
  }

  function loadState() {
    var defaults = createDefaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { ok: true, state: defaults, error: null };
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return {
          ok: false,
          state: defaults,
          error: 'Data tersimpan tidak berbentuk objek valid. Menggunakan kondisi awal agar aplikasi tetap berjalan.'
        };
      }
      var merged = Object.assign({}, defaults, parsed);
      merged.activeTrack = normalizeTrack(parsed.activeTrack);
      merged.activeDay = Number(parsed.activeDay) >= 1 ? Number(parsed.activeDay) : 1;
      merged.activeDay_osint = Number(parsed.activeDay_osint) >= 1 ? Number(parsed.activeDay_osint) : 1;
      merged.stopwatch = Object.assign({}, defaults.stopwatch, parsed.stopwatch || {});
      merged.stopwatch.track = normalizeTrack(merged.stopwatch.track);
      merged.completedDays = ensureObject(parsed.completedDays);
      merged.completedDays_osint = ensureObject(parsed.completedDays_osint);
      merged.notes = ensureObject(parsed.notes);
      merged.notes_osint = ensureObject(parsed.notes_osint);
      merged.checklists = ensureObject(parsed.checklists);
      merged.checklists_osint = ensureObject(parsed.checklists_osint);
      merged.quizScores = ensureObject(parsed.quizScores);
      merged.quizScores_osint = ensureObject(parsed.quizScores_osint);
      merged.studySessions = Array.isArray(parsed.studySessions) ? parsed.studySessions : [];
      merged.customDays = Array.isArray(parsed.customDays) ? parsed.customDays : [];
      merged.customDays_osint = Array.isArray(parsed.customDays_osint) ? parsed.customDays_osint : [];
      return { ok: true, state: merged, error: null };
    } catch (err) {
      return {
        ok: false,
        state: defaults,
        error: 'Gagal membaca penyimpanan lokal (' + (err && err.message ? err.message : 'JSON rusak') + ').'
      };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true, error: null };
    } catch (err) {
      return {
        ok: false,
        error: 'Gagal menyimpan ke browser (' + (err && err.message ? err.message : 'Penyimpanan penuh') + '). Segera ekspor cadangan JSON.'
      };
    }
  }

  function getTheme() {
    try {
      var t = localStorage.getItem(THEME_KEY);
      return t === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function setTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (e) {}
    return normalized;
  }

  function getTrackKeys(track) {
    var t = normalizeTrack(track);
    if (t === 'osint') {
      return {
        track: 'osint',
        activeDayKey: 'activeDay_osint',
        completedDaysKey: 'completedDays_osint',
        notesKey: 'notes_osint',
        checklistsKey: 'checklists_osint',
        quizScoresKey: 'quizScores_osint',
        customDaysKey: 'customDays_osint'
      };
    }
    return {
      track: 'dfir',
      activeDayKey: 'activeDay',
      completedDaysKey: 'completedDays',
      notesKey: 'notes',
      checklistsKey: 'checklists',
      quizScoresKey: 'quizScores',
      customDaysKey: 'customDays'
    };
  }

  function getTrackBucket(state, track) {
    var t = normalizeTrack(track || (state && state.activeTrack));
    var keys = getTrackKeys(t);
    return {
      track: t,
      keys: keys,
      activeDay: Number(state[keys.activeDayKey]) || 1,
      completedDays: ensureObject(state[keys.completedDaysKey]),
      notes: ensureObject(state[keys.notesKey]),
      checklists: ensureObject(state[keys.checklistsKey]),
      quizScores: ensureObject(state[keys.quizScoresKey]),
      customDays: Array.isArray(state[keys.customDaysKey]) ? state[keys.customDaysKey] : []
    };
  }

  function getMergedCurriculum(state, track) {
    var t = normalizeTrack(track || (state && state.activeTrack));
    var keys = getTrackKeys(t);
    var base1 = t === 'osint'
      ? (Array.isArray(window.OSINT_CURRICULUM_PART1) ? window.OSINT_CURRICULUM_PART1 : [])
      : (Array.isArray(window.DFIR_CURRICULUM_PART1) ? window.DFIR_CURRICULUM_PART1 : []);
    var base2 = t === 'osint'
      ? (Array.isArray(window.OSINT_CURRICULUM_PART2) ? window.OSINT_CURRICULUM_PART2 : [])
      : (Array.isArray(window.DFIR_CURRICULUM_PART2) ? window.DFIR_CURRICULUM_PART2 : []);
    var advanced = t === 'osint'
      ? (Array.isArray(window.OSINT_ADVANCED_DAYS) ? window.OSINT_ADVANCED_DAYS : [])
      : (Array.isArray(window.DFIR_ADVANCED_DAYS) ? window.DFIR_ADVANCED_DAYS : []);
    var customList = Array.isArray(state[keys.customDaysKey]) ? state[keys.customDaysKey] : [];
    var byDay = {};

    base1.concat(base2, advanced).forEach(function (item) {
      byDay[item.day] = Object.assign({}, item, { isCustom: false });
    });

    customList.forEach(function (item) {
      if (item && Number.isInteger(Number(item.day)) && Number(item.day) >= 1) {
        var dNum = Number(item.day);
        var existedBase = Boolean(byDay[dNum] && !byDay[dNum].isCustom);
        byDay[dNum] = Object.assign({}, item, {
          day: dNum,
          isCustom: true,
          overridesBase: existedBase
        });
      }
    });

    return Object.keys(byDay)
      .map(function (k) { return byDay[k]; })
      .sort(function (a, b) { return a.day - b.day; });
  }

  function validateLessonObject(obj) {
    var errors = [];
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      return ['Setiap item materi harus berupa objek JSON.'];
    }
    var dayNum = Number(obj.day);
    if (!Number.isInteger(dayNum) || dayNum < 1) {
      errors.push('Kolom "day" wajib bilangan bulat minimal 1.');
    }
    if (!obj.title || String(obj.title).trim().length < 3) {
      errors.push('Kolom "title" wajib diisi minimal 3 karakter.');
    }
    if (!obj.phase || String(obj.phase).trim().length < 2) {
      errors.push('Kolom "phase" wajib diisi (misal: Fase 6: Lanjutan).');
    }
    if (!obj.summary || String(obj.summary).trim().length < 5) {
      errors.push('Kolom "summary" wajib diisi.');
    }
    if (!Array.isArray(obj.sections) || obj.sections.length === 0) {
      errors.push('Kolom "sections" wajib berisi minimal 1 bagian materi.');
    }
    return errors;
  }

  window.DFIRStorage = {
    normalizeTrack: normalizeTrack,
    getTodayISO: getTodayISO,
    createDefaultState: createDefaultState,
    loadState: loadState,
    saveState: saveState,
    getTheme: getTheme,
    setTheme: setTheme,
    getTrackKeys: getTrackKeys,
    getTrackBucket: getTrackBucket,
    getMergedCurriculum: getMergedCurriculum,
    validateLessonObject: validateLessonObject
  };
})();

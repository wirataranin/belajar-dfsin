(function () {
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDurationShort(totalSeconds) {
    var sec = Math.max(0, Math.round(totalSeconds || 0));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    if (h > 0) return h + ' jam ' + m + ' mnt';
    if (m > 0) return m + ' menit';
    return sec + ' detik';
  }

  function getLastNDaysKeys(n) {
    var out = [];
    var now = new Date();
    for (var i = n - 1; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var iso =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');
      var label = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
      out.push({ iso: iso, label: label });
    }
    return out;
  }

  function computeStreak(sessions) {
    var datesSet = {};
    (sessions || []).forEach(function (s) {
      if (s && s.date && Number(s.durationSeconds) > 0) {
        datesSet[s.date] = true;
      }
    });
    var today = window.DFIRStorage.getTodayISO();
    var streak = 0;
    var startOffset = datesSet[today] ? 0 : 1;
    var now = new Date();
    for (var i = startOffset; i < 365; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var iso =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');
      if (datesSet[iso]) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  function renderAnalytics(container, state, curriculum, callbacks) {
    var activeTrack = window.DFIRStorage.normalizeTrack(state && state.activeTrack);
    var trackName = activeTrack === 'osint' ? 'OSINT' : 'CHFI / Digital Forensik';
    var bucket = window.DFIRStorage.getTrackBucket(state, activeTrack);
    var sessions = (state.studySessions || []).filter(function (s) {
      return window.DFIRStorage.normalizeTrack(s && s.track) === activeTrack;
    });
    var completedDays = bucket.completedDays;
    var totalSeconds = sessions.reduce(function (acc, s) {
      return acc + (Number(s.durationSeconds) || 0);
    }, 0);
    var completedCount = curriculum.filter(function (d) {
      return Boolean(completedDays[d.day]);
    }).length;
    var totalDays = curriculum.length;
    var pct = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;
    var streak = computeStreak(sessions);
    var goalMin = Math.max(5, Number(state.dailyGoalMinutes) || 30);

    // Aggregate minutes per date for last 14 days
    var days14 = getLastNDaysKeys(14);
    var minutesByDate = {};
    sessions.forEach(function (s) {
      if (!s || !s.date) return;
      minutesByDate[s.date] = (minutesByDate[s.date] || 0) + (Number(s.durationSeconds) || 0) / 60;
    });

    var series14 = days14.map(function (d) {
      return {
        iso: d.iso,
        label: d.label,
        minutes: Math.round((minutesByDate[d.iso] || 0) * 10) / 10
      };
    });

    var maxMin = Math.max(
      goalMin + 10,
      series14.reduce(function (m, x) { return Math.max(m, x.minutes); }, 0)
    );

    // Phase breakdown
    var phaseMap = {};
    var phaseOrder = [];
    curriculum.forEach(function (lesson) {
      if (!phaseMap[lesson.phase]) {
        phaseMap[lesson.phase] = { phase: lesson.phase, total: 0, done: 0 };
        phaseOrder.push(lesson.phase);
      }
      phaseMap[lesson.phase].total++;
      if (completedDays[lesson.day]) {
        phaseMap[lesson.phase].done++;
      }
    });

    // Minutes per lesson day
    var secondsByLessonDay = {};
    sessions.forEach(function (s) {
      var d = Number(s.day);
      if (d) {
        secondsByLessonDay[d] = (secondsByLessonDay[d] || 0) + (Number(s.durationSeconds) || 0);
      }
    });

    // Build SVG bar chart (680 x 240 viewBox)
    var svgW = 680;
    var svgH = 240;
    var padL = 44;
    var padR = 16;
    var padT = 20;
    var padB = 36;
    var plotW = svgW - padL - padR;
    var plotH = svgH - padT - padB;
    var barStep = plotW / series14.length;
    var barW = Math.max(16, barStep - 12);
    var goalY = padT + plotH - (goalMin / maxMin) * plotH;

    var yTicks = [0, Math.round(maxMin / 2), Math.round(maxMin)];
    var svgBars = series14
      .map(function (pt, idx) {
        var barH = pt.minutes > 0 ? Math.max(4, (pt.minutes / maxMin) * plotH) : 2;
        var x = padL + idx * barStep + (barStep - barW) / 2;
        var y = padT + plotH - barH;
        var fillColor = pt.minutes >= goalMin ? 'var(--success)' : pt.minutes > 0 ? 'var(--accent)' : 'var(--border-subtle)';
        return (
          '<g class="chart-bar-group">' +
            '<rect class="chart-bar-rect" tabindex="0" role="button" ' +
              'aria-label="Tanggal ' + escapeHTML(pt.iso) + ': ' + pt.minutes + ' menit" ' +
              'data-iso="' + escapeHTML(pt.iso) + '" data-min="' + pt.minutes + '" ' +
              'x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + barH.toFixed(1) + '" ' +
              'rx="3" fill="' + fillColor + '"></rect>' +
            '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (svgH - 12) + '" text-anchor="middle" font-size="11" fill="var(--text-secondary)">' + escapeHTML(pt.label) + '</text>' +
          '</g>'
        );
      })
      .join('');

    var yAxisLines = yTicks
      .map(function (val) {
        var y = padT + plotH - (val / maxMin) * plotH;
        return (
          '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (svgW - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-subtle)" stroke-width="1"></line>' +
          '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--text-secondary)">' + val + 'm</text>'
        );
      })
      .join('');

    var svgHtml =
      '<div class="chart-svg-wrap">' +
        '<svg class="chart-svg" viewBox="0 0 ' + svgW + ' ' + svgH + '" role="img" aria-label="Grafik batang menit belajar harian 14 hari terakhir">' +
          yAxisLines +
          '<line x1="' + padL + '" y1="' + goalY.toFixed(1) + '" x2="' + (svgW - padR) + '" y2="' + goalY.toFixed(1) + '" stroke="var(--core-navy)" stroke-width="1.5" stroke-dasharray="5 4"></line>' +
          '<text x="' + (svgW - padR) + '" y="' + Math.max(12, goalY - 5).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="700" fill="var(--core-navy)">Target: ' + goalMin + 'm</text>' +
          svgBars +
        '</svg>' +
      '</div>';

    var hasAnyTime = sessions.length > 0;

    // Session history filter options
    var filterDay = state._sessionFilterDay || 'all';
    var filteredSessions = sessions
      .slice()
      .sort(function (a, b) {
        return (b.createdAt || '').localeCompare(a.createdAt || '');
      })
      .filter(function (s) {
        return filterDay === 'all' || String(s.day) === String(filterDay);
      });

    container.innerHTML =
      '<h1 class="page-heading">Grafik &amp; Progres Belajar (' + escapeHTML(trackName) + ')</h1>' +
      '<p class="page-lead">Seluruh angka di halaman ini dihitung langsung dari sesi stopwatch dan checklist hari untuk jalur <strong>' + escapeHTML(trackName) + '</strong>.</p>' +

      '<div class="summary-strip">' +
        '<div class="summary-box"><span class="summary-label">Total Waktu Belajar</span><span class="summary-value">' + escapeHTML(formatDurationShort(totalSeconds)) + '</span></div>' +
        '<div class="summary-box"><span class="summary-label">Materi Selesai</span><span class="summary-value">' + completedCount + ' / ' + totalDays + ' (' + pct + '%)</span></div>' +
        '<div class="summary-box"><span class="summary-label">Sesi Tercatat</span><span class="summary-value">' + sessions.length + ' sesi</span></div>' +
        '<div class="summary-box"><span class="summary-label">Konsistensi (Streak)</span><span class="summary-value">' + streak + ' hari</span></div>' +
      '</div>' +

      '<section class="chart-card" aria-labelledby="chart-daily-title">' +
        '<div class="chart-header">' +
          '<h2 id="chart-daily-title" class="chart-title">Berapa menit kamu belajar setiap hari? (14 hari terakhir)</h2>' +
          '<div class="field-group" style="flex-direction:row;align-items:center;gap:8px;">' +
            '<label for="daily-goal-select" class="field-label" style="white-space:nowrap;">Target Harian:</label>' +
            '<select id="daily-goal-select" class="field-select" style="width:auto;">' +
              [15, 30, 45, 60, 90, 120].map(function (g) {
                return '<option value="' + g + '"' + (g === goalMin ? ' selected' : '') + '>' + g + ' menit</option>';
              }).join('') +
            '</select>' +
          '</div>' +
        '</div>' +
        (hasAnyTime
          ? svgHtml + '<div id="chart-bar-readout" class="chart-readout">Klik atau fokuskan salah satu batang tanggal di atas untuk melihat rincian menitnya.</div>'
          : '<div class="state-box">' +
              '<h3>Belum ada durasi belajar tercatat</h3>' +
              '<p>Grafik 14 hari akan terisi otomatis setelah kamu menyalakan stopwatch di bagian atas lalu menekan tombol Simpan Sesi (atau Catat Manual).</p>' +
              '<button type="button" id="empty-start-sw-btn" class="btn btn-accent">Mulai Stopwatch Sekarang</button>' +
            '</div>'
        ) +
      '</section>' +

      '<section class="chart-card" aria-labelledby="chart-domain-title">' +
        '<div class="chart-header">' +
          '<h2 id="chart-domain-title" class="chart-title">Seberapa jauh progres per fase kurikulum ' + escapeHTML(activeTrack === 'osint' ? 'OSINT' : 'CHFI') + '?</h2>' +
        '</div>' +
        '<div class="domain-bars">' +
          phaseOrder.map(function (pName) {
            var item = phaseMap[pName];
            var pPct = item.total > 0 ? Math.round((item.done / item.total) * 100) : 0;
            return (
              '<div class="domain-bar-row">' +
                '<div class="domain-bar-top">' +
                  '<span>' + escapeHTML(item.phase) + '</span>' +
                  '<span>' + item.done + ' / ' + item.total + ' hari (' + pPct + '%)</span>' +
                '</div>' +
                '<div class="domain-track" role="progressbar" aria-valuenow="' + pPct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + escapeHTML(item.phase) + '">' +
                  '<div class="domain-fill" style="width:' + pPct + '%;"></div>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="chart-card" aria-labelledby="chart-grid-title">' +
        '<div class="chart-header">' +
          '<h2 id="chart-grid-title" class="chart-title">Hari mana saja yang sudah selesai &amp; total waktunya?</h2>' +
        '</div>' +
        '<div class="heatmap-grid">' +
          curriculum.map(function (lesson) {
            var isDone = Boolean(completedDays[lesson.day]);
            var sec = secondsByLessonDay[lesson.day] || 0;
            var statusWord = isDone ? 'Selesai' : sec > 0 ? 'Proses' : 'Belum';
            var cls = isDone ? 'is-done' : sec > 0 ? 'has-time' : '';
            return (
              '<button type="button" class="heatmap-cell ' + cls + '" data-jump-day="' + lesson.day + '">' +
                '<span class="day-nav-num">Hari ' + String(lesson.day).padStart(2, '0') + '</span>' +
                '<span style="font-size:0.8rem;font-weight:700;">' + statusWord + '</span>' +
                '<span style="font-size:0.78rem;color:var(--text-secondary);">' + escapeHTML(formatDurationShort(sec)) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="chart-card" aria-labelledby="session-log-title">' +
        '<div class="chart-header">' +
          '<h2 id="session-log-title" class="chart-title">Riwayat Sesi Belajar</h2>' +
          '<div class="field-group" style="flex-direction:row;align-items:center;gap:8px;">' +
            '<label for="session-filter-day" class="field-label" style="white-space:nowrap;">Filter Hari:</label>' +
            '<select id="session-filter-day" class="field-select" style="width:auto;">' +
              '<option value="all"' + (filterDay === 'all' ? ' selected' : '') + '>Semua Hari</option>' +
              curriculum.map(function (l) {
                return '<option value="' + l.day + '"' + (String(filterDay) === String(l.day) ? ' selected' : '') + '>Hari ' + l.day + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
        '</div>' +
        (filteredSessions.length === 0
          ? '<div class="state-box">' +
              '<h3>' + (sessions.length === 0 ? 'Belum ada riwayat sesi belajar' : 'Tidak ada sesi di hari yang dipilih') + '</h3>' +
              '<p>' + (sessions.length === 0 ? 'Mulai stopwatch belajar atau catat waktu secara manual untuk membangun riwayat belajarmu.' : 'Ubah filter hari di atas ke "Semua Hari" untuk melihat seluruh catatan sesi.') + '</p>' +
            '</div>'
          : '<div class="table-wrap"><table class="data-table">' +
              '<thead><tr><th>Tanggal</th><th>Materi</th><th>Durasi</th><th>Catatan Sesi</th><th>Aksi</th></tr></thead>' +
              '<tbody>' +
                filteredSessions.map(function (s) {
                  var lessonObj = curriculum.find(function (l) { return l.day === Number(s.day); });
                  var dayTitle = lessonObj ? 'Hari ' + lessonObj.day + ': ' + lessonObj.title : 'Hari ' + s.day;
                  return (
                    '<tr>' +
                      '<td>' + escapeHTML(s.date) + '</td>' +
                      '<td>' + escapeHTML(dayTitle) + '</td>' +
                      '<td>' + escapeHTML(formatDurationShort(s.durationSeconds)) + '</td>' +
                      '<td>' + escapeHTML(s.note || '-') + '</td>' +
                      '<td><button type="button" class="btn btn-danger delete-session-btn" data-session-id="' + escapeHTML(s.id) + '" style="min-height:36px;padding:4px 10px;">Hapus</button></td>' +
                    '</tr>'
                  );
                }).join('') +
              '</tbody>' +
            '</table></div>'
        ) +
      '</section>';

    // Wire events
    var goalSelect = container.querySelector('#daily-goal-select');
    if (goalSelect) {
      goalSelect.addEventListener('change', function () {
        callbacks.onGoalChange(Number(goalSelect.value));
      });
    }

    var emptyStartBtn = container.querySelector('#empty-start-sw-btn');
    if (emptyStartBtn) {
      emptyStartBtn.addEventListener('click', callbacks.onStartStopwatch);
    }

    var readout = container.querySelector('#chart-bar-readout');
    if (readout) {
      container.querySelectorAll('.chart-bar-rect').forEach(function (rect) {
        function announceBar() {
          var iso = rect.getAttribute('data-iso');
          var min = rect.getAttribute('data-min');
          readout.textContent = 'Tanggal ' + iso + ': tercatat ' + min + ' menit belajar (target harian ' + goalMin + ' menit).';
        }
        rect.addEventListener('click', announceBar);
        rect.addEventListener('focus', announceBar);
        rect.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            announceBar();
          }
        });
      });
    }

    container.querySelectorAll('[data-jump-day]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onJumpToDay(Number(btn.getAttribute('data-jump-day')));
      });
    });

    var filterSelect = container.querySelector('#session-filter-day');
    if (filterSelect) {
      filterSelect.addEventListener('change', function () {
        callbacks.onFilterSessionDay(filterSelect.value);
      });
    }

    container.querySelectorAll('.delete-session-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onDeleteSession(btn.getAttribute('data-session-id'));
      });
    });
  }

  window.DFIRCharts = {
    renderAnalytics: renderAnalytics,
    formatDurationShort: formatDurationShort
  };
})();

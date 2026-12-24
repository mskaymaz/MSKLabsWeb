// Ramazan Ajandası — Dil (TR/EN/AR), Tema ve Sekme UI Yönetimi
(function () {
  var SUPPORTED = ['tr', 'en', 'ar'];

  function getLang() {
    var p = new URLSearchParams(window.location.search).get('lang');
    if (p && SUPPORTED.indexOf(p.toLowerCase()) !== -1) return p.toLowerCase();
    return 'tr';
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'tr';
    var shell = document.querySelector('.rmz-shell');
    if (shell) {
      shell.setAttribute('data-lang', lang);
      shell.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    }

    document.querySelectorAll('[data-i18n-tr]').forEach(function (el) {
      var val = el.getAttribute('data-i18n-' + lang) || el.getAttribute('data-i18n-tr');
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('.rmz-lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-choice') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Sekme linklerinde aktif dili koru
    document.querySelectorAll('.rmz-tab[href]').forEach(function (link) {
      var base = link.getAttribute('data-base-href') || link.getAttribute('href').split('?')[0];
      link.setAttribute('data-base-href', base);
      link.setAttribute('href', lang === 'tr' ? base : base + '?lang=' + lang);
    });

    // Okuyucu iframe kaynağını ve tam ekran linkini güncelle
    var frame = document.getElementById('rmzReaderFrame');
    if (frame) {
      var target = '/ramazan/kitap/' + lang + '.html';
      if (frame.getAttribute('src') !== target) {
        frame.setAttribute('src', target);
      }
      var fullBtn = document.getElementById('rmzOpenFullBook');
      if (fullBtn) fullBtn.setAttribute('href', target);
      var printBtn = document.getElementById('rmzPrintBook');
      if (printBtn) printBtn.setAttribute('href', target + '?mode=print');
    }

    // URL'de dili koru (sayfa yenilenmeden)
    var url = new URL(window.location.href);
    if (lang === 'tr') url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);

    document.dispatchEvent(new CustomEvent('rmz:langchange', { detail: { lang: lang } }));
  }

  var SELECTED_KEY = 'rmz_selected_city_2027';

  function formatDateForBook(iso, lang) {
    if (!iso || typeof iso !== 'string') return '';
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    var trM = ['', 'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var enM = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var m = Number(p[1]);
    var name = lang === 'en' ? enM[m] : (lang === 'ar' ? p[1] : trM[m]);
    return lang === 'ar' ? (p[2] + '/' + p[1] + '/' + p[0]) : (Number(p[2]) + ' ' + name + ' ' + p[0]);
  }

  function applySelectedCityToFrame(frame, lang) {
    if (!frame) return;
    try {
      var raw = localStorage.getItem(SELECTED_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.days) || saved.days.length !== 29) return;
      var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
      if (!doc) return;
      var sec = doc.querySelector('section#s3.times');
      if (!sec) return;
      var setField = function (name, val) {
        var inp = sec.querySelector('input[data-field="' + name + '"]');
        if (inp) inp.value = val || '';
      };
      setField('calendar.place', saved.label || '');
      setField('calendar.year', saved.year || '2027 / 1448');
      setField('calendar.source', saved.source || 'Haydi Namaza R2');
      var cols = ['date', 'imsak', 'sunrise', 'dhuhr', 'asr', 'iftar', 'isha'];
      saved.days.forEach(function (row, idx) {
        var day = String(idx + 1).padStart(2, '0');
        var vals = Array.isArray(row)
          ? [row[0], row[1], row[2], row[3], row[4], row[5], row[6]]
          : [row.date, row.imsak, row.gunes, row.ogle, row.ikindi, row.aksam, row.yatsi];
        setField('calendar.' + day + '.date', formatDateForBook(vals[0], lang));
        for (var c = 1; c < cols.length; c++) {
          setField('calendar.' + day + '.' + cols[c], vals[c] || '');
        }
      });
      doc.dispatchEvent(new Event('agenda:restored'));
    } catch (_e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.rmz-lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-choice'));
      });
    });
    var frame = document.getElementById('rmzReaderFrame');
    if (frame) {
      frame.addEventListener('load', function () {
        applySelectedCityToFrame(frame, getLang());
      });
    }
    var helpBtn = document.getElementById('rmzHelpBtn');
    var helpModal = document.getElementById('rmzHelpModal');
    var helpClose = document.getElementById('rmzHelpClose');
    if (helpBtn && helpModal) {
      var closeHelp = function () {
        helpModal.hidden = true;
        helpBtn.setAttribute('aria-expanded', 'false');
      };
      helpBtn.addEventListener('click', function () {
        helpModal.hidden = false;
        helpBtn.setAttribute('aria-expanded', 'true');
      });
      if (helpClose) helpClose.addEventListener('click', closeHelp);
      helpModal.addEventListener('click', function (e) {
        if (e.target === helpModal) closeHelp();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !helpModal.hidden) closeHelp();
      });
    }
    applyLang(getLang());
  });

  window.rmzGetLang = getLang;
  window.rmzApplyLang = applyLang;
})();

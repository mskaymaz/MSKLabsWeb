// Ramazan Ajandası — Ortak 3'lü Konum Seçici, Boş İmsakiye & Bayram Namazı Modülü
(function () {
  var GLOBAL_INDEX_URL = '/ramazan/data/global-2027-index.json';
  var R2_BASE = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? '/__r2_prayer/'
    : 'https://media.msklabs.org/prayer/2027/cities/';
  var RAMAZAN_START = '2027-02-08';
  var RAMAZAN_END = '2027-03-08'; // 29 gün (9 Mart Ramazan Bayramı)
  var CACHE_PREFIX = 'rmz_imsakiye_2027_v1_';
  var SELECTED_KEY = 'rmz_selected_city_2027';
  var EMPTY_KEY = 'rmz_imsakiye_empty_2027';
  var CACHE_NAME = 'rmz-imsakiye-2027-v1';

  var I18N = {
    ar: { months: ['', 'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], src: 'هيكل مواقيت ديانت', country: 'الدولة', countryEmpty: 'الدولة / إمساكية فارغة', emptyHint: 'للحصول على إمساكية فارغة، اختر «الدولة / إمساكية فارغة» من القائمة.', prov: 'الولاية / المنطقة', dist: 'المدينة', empty: 'إمساكية فارغة', loading: 'جارٍ تحميل المواقيت...', err: 'تعذر تحميل المواقيت', cleared: 'الإمساكية فارغة.', ready: 'تم التحديث', eidLabel: 'صلاة عيد الفطر', eidDate: '9 مارس 2027' },
    de: { months: ['', 'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], src: 'Diyanet Gebetszeiten', country: 'Land', countryEmpty: 'Land / Leerer Plan', emptyHint: 'Für leere Zeiten wählen Sie oben „Land / Leerer Plan“.', prov: 'Provinz / Region', dist: 'Stadt / Bezirk', empty: 'Leerer Zeitplan', loading: 'Zeiten werden geladen...', err: 'Zeiten nicht geladen', cleared: 'Zeitplan ist leer.', ready: 'Aktualisiert', eidLabel: 'Eid-Gebet (Ramadanfest)', eidDate: '9. März 2027' },
    en: { months: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], src: 'Diyanet Prayer Times', country: 'Country', countryEmpty: 'Country / Blank Timetable', emptyHint: 'For a blank timetable, select “Country / Blank Timetable” from the list.', prov: 'Province / Region', dist: 'District / City', empty: 'Blank timetable', loading: 'Loading prayer times...', err: 'Failed to load times', cleared: 'Timetable is blank.', ready: 'Updated', eidLabel: 'Eid al-Fitr Prayer', eidDate: '9 Mar 2027' },
    es: { months: ['', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], src: 'Horarios Diyanet', country: 'País', countryEmpty: 'País / Horario vacío', emptyHint: 'Si desea un horario vacío, seleccione «País / Horario vacío» en la lista.', prov: 'Provincia / Región', dist: 'Ciudad / Distrito', empty: 'Horario en blanco', loading: 'Cargando horarios...', err: 'Error al cargar horarios', cleared: 'El horario está vacío.', ready: 'Actualizado', eidLabel: 'Oración de Eid al-Fitr', eidDate: '9 mar 2027' },
    fr: { months: ['', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'], src: 'Horaires Diyanet', country: 'Pays', countryEmpty: 'Pays / Calendrier vierge', emptyHint: 'Pour un calendrier vierge, sélectionnez « Pays / Calendrier vierge ».', prov: 'Région / Province', dist: 'Ville / District', empty: 'Calendrier vierge', loading: 'Chargement...', err: 'Échec du chargement', cleared: 'Calendrier vierge.', ready: 'Mis à jour', eidLabel: 'Prière de l’Aïd el-Fitr', eidDate: '9 mars 2027' },
    id: { months: ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'], src: 'Struktur Jadwal Diyanet', country: 'Negara', countryEmpty: 'Negara / Jadwal kosong', emptyHint: 'Untuk jadwal kosong, pilih “Negara / Jadwal kosong” di daftar.', prov: 'Provinsi / Wilayah', dist: 'Kota / Kecamatan', empty: 'Jadwal kosong', loading: 'Memuat jadwal...', err: 'Gagal memuat jadwal', cleared: 'Jadwal kosong.', ready: 'Diperbarui', eidLabel: 'Salat Idulfitri', eidDate: '9 Mar 2027' },
    ms: { months: ['', 'Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'], src: 'Struktur Waktu Diyanet', country: 'Negara', countryEmpty: 'Negara / Jadual kosong', emptyHint: 'Untuk jadual kosong, pilih “Negara / Jadual kosong” dalam senarai.', prov: 'Negeri / Wilayah', dist: 'Bandar / Daerah', empty: 'Jadual kosong', loading: 'Memuatkan waktu...', err: 'Gagal memuatkan waktu', cleared: 'Jadual kosong.', ready: 'Dikemas kini', eidLabel: 'Solat Aidilfitri', eidDate: '9 Mac 2027' },
    ru: { months: ['', 'янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'], src: 'Расписание Диянет', country: 'Страна', countryEmpty: 'Страна / Пустое расп.', emptyHint: 'Для пустого расписания выберите «Страна / Пустое расп.» в списке.', prov: 'Регион / Область', dist: 'Город / Район', empty: 'Пустое расписание', loading: 'Загрузка времени...', err: 'Ошибка загрузки', cleared: 'Расписание пустое.', ready: 'Обновлено', eidLabel: 'Праздничный намаз (Ид аль-Фитр)', eidDate: '9 мар 2027' },
    tr: { months: ['', 'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], src: 'Diyanet Namaz Vakitleri Yapısı', country: 'Ülke', countryEmpty: 'Ülke Seç / Boş İmsakiye', emptyHint: 'Vakitlerin boş olmasını istiyorsanız listeyi Ülke Seç / Boş İmsakiye yapısına getiriniz.', prov: 'İl / Bölge', dist: 'İlçe', empty: 'İmsakiye boş olsun', loading: 'Vakitler yükleniyor...', err: 'Vakitler alınamadı', cleared: 'İmsakiye boş şablon.', ready: 'Uygulandı', eidLabel: 'Ramazan Bayramı Namazı', eidDate: '9 Mart 2027' }
  };

  var countriesCache = null;
  var countriesPromise = null;

  function activeLang() {
    var m = (window.location.pathname || '').match(/^\/(ar|de|en|es|fr|id|ms|ru|tr)\//i);
    if (m) return m[1].toLowerCase();
    var h = (document.documentElement.getAttribute('lang') || 'tr').toLowerCase().slice(0, 2);
    return I18N[h] ? h : 'tr';
  }

  function t(lang) { return I18N[lang || activeLang()] || I18N.tr; }

  function formatDate(iso, lang) {
    if (!iso || typeof iso !== 'string') return '';
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    var lng = lang || activeLang();
    if (lng === 'ar') return p[2] + '/' + p[1] + '/' + p[0];
    var months = t(lng).months;
    return Number(p[2]) + ' ' + (months[Number(p[1])] || p[1]) + ' ' + p[0];
  }

  function validateDays(data, expectedId) {
    if (!data || String(data.id) !== String(expectedId) || Number(data.year) !== 2027 || !Array.isArray(data.days)) {
      return null;
    }
    var filtered = data.days.filter(function (row) {
      var d = Array.isArray(row) ? row[0] : (row && row.date);
      return typeof d === 'string' && d >= RAMAZAN_START && d <= RAMAZAN_END;
    });
    return filtered.length === 29 ? filtered : null;
  }

  function extractEidTime(data) {
    if (!data) return '';
    if (data.eid && data.eid.fitrTime) return String(data.eid.fitrTime).slice(0, 5);
    if (data.eidFitrTime) return String(data.eidFitrTime).slice(0, 5);
    return '';
  }

  function loadCountries() {
    if (countriesCache) return Promise.resolve(countriesCache);
    if (countriesPromise) return countriesPromise;
    countriesPromise = fetch(GLOBAL_INDEX_URL)
      .then(function (r) { return r.json(); })
      .then(function (idx) {
        countriesCache = idx.c || [];
        return countriesCache;
      })
      .catch(function (err) {
        countriesPromise = null;
        throw err;
      });
    return countriesPromise;
  }

  function readLocalCache(cityId) {
    try {
      var raw = localStorage.getItem(CACHE_PREFIX + cityId);
      if (raw) return JSON.parse(raw);
    } catch (_e) {}
    return null;
  }

  function writeLocalCache(cityId, payload) {
    try { localStorage.setItem(CACHE_PREFIX + cityId, JSON.stringify(payload)); } catch (_e) {}
  }

  async function fetchCityData(cityId) {
    var cached = readLocalCache(cityId);
    if (cached && validateDays(cached, cityId)) {
      return { data: cached, source: 'cache' };
    }
    var url = R2_BASE + encodeURIComponent(cityId) + '.json';
    if ('caches' in window) {
      try {
        var cache = await caches.open(CACHE_NAME);
        var match = await cache.match(url);
        if (match) {
          var j = await match.json();
          if (validateDays(j, cityId)) {
            writeLocalCache(cityId, j);
            return { data: j, source: 'cache' };
          }
        }
      } catch (_e) {}
    }
    var res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var json = await res.json();
    if (!validateDays(json, cityId)) throw new Error('invalid');
    writeLocalCache(cityId, json);
    if ('caches' in window) {
      try {
        var c = await caches.open(CACHE_NAME);
        await c.put(url, new Response(JSON.stringify(json), { headers: { 'Content-Type': 'application/json' } }));
      } catch (_e) {}
    }
    return { data: json, source: 'r2' };
  }

  function getSavedCity() {
    try {
      var s = JSON.parse(localStorage.getItem(SELECTED_KEY) || 'null');
      return (s && s.id && Array.isArray(s.days) && s.days.length === 29) ? s : null;
    } catch (_e) { return null; }
  }

  function saveCity(obj) {
    try {
      if (!obj) localStorage.removeItem(SELECTED_KEY);
      else localStorage.setItem(SELECTED_KEY, JSON.stringify(obj));
    } catch (_e) {}
  }

  function isEmptyMode() {
    try { return localStorage.getItem(EMPTY_KEY) === '1'; } catch (_e) { return false; }
  }

  function setEmptyMode(flag) {
    try { localStorage.setItem(EMPTY_KEY, flag ? '1' : '0'); } catch (_e) {}
  }

  function syncLocationToAccount(cityId) {
    try {
      fetch('/api/agenda', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          season: '2027-1448',
          location_id: cityId ? String(cityId) : '',
          client_op_id: 'loc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          fields: {}
        })
      }).catch(function () {});
    } catch (_e) {}
  }

  function setInput(doc, name, val) {
    var nodes = doc.querySelectorAll('input[data-field="' + name + '"]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].value = val || '';
      nodes[i].setAttribute('value', val || '');
    }
  }

  function setEidPlaceText(doc, placeText) {
    var nodes = doc.querySelectorAll('[data-rmz-eid-place]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = placeText ? '(' + placeText + ')' : '(........................)';
    }
    var titled = doc.querySelectorAll('[data-title*="{place}"]');
    for (var j = 0; j < titled.length; j++) {
      var tpl = titled[j].getAttribute('data-title') || '';
      titled[j].textContent = tpl.replace('{place}', placeText || '……');
    }
  }

  function applyToBookDoc(doc, lang, savedOrNull, emptyFlag) {
    if (!doc) return;
    var sec = doc.querySelector('section#s3.times');
    if (!sec) return;
    var lng = lang || activeLang();
    var dict = t(lng);
    var isBlank = !!emptyFlag || !savedOrNull || !Array.isArray(savedOrNull.days) || savedOrNull.days.length !== 29;
    var cols = ['date', 'imsak', 'sunrise', 'dhuhr', 'asr', 'iftar', 'isha'];

    if (isBlank) {
      setInput(doc, 'calendar.place', '');
      setInput(doc, 'calendar.year', '2027 / 1448');
      setInput(doc, 'calendar.source', '');
      for (var d = 1; d <= 29; d++) {
        var day = String(d).padStart(2, '0');
        for (var c = 0; c < cols.length; c++) setInput(doc, 'calendar.' + day + '.' + cols[c], '');
      }
      setEidPlaceText(doc, '');
      setInput(doc, 'calendar.eid_fitr_time', '');
      setInput(doc, 'calendar.eid', '');
    } else {
      setInput(doc, 'calendar.place', savedOrNull.label || '');
      setInput(doc, 'calendar.year', savedOrNull.year || '2027 / 1448');
      setInput(doc, 'calendar.source', dict.src);
      savedOrNull.days.forEach(function (row, idx) {
        var dayNum = String(idx + 1).padStart(2, '0');
        var vals = Array.isArray(row)
          ? [row[0], row[1], row[2], row[3], row[4], row[5], row[6]]
          : [row.date, row.imsak, row.gunes, row.ogle, row.ikindi, row.aksam, row.yatsi];
        setInput(doc, 'calendar.' + dayNum + '.date', formatDate(vals[0], lng));
        for (var c = 1; c < cols.length; c++) {
          setInput(doc, 'calendar.' + dayNum + '.' + cols[c], vals[c] || '');
        }
      });
      setEidPlaceText(doc, savedOrNull.label || '');
      if (savedOrNull.eidFitrTime) {
        setInput(doc, 'calendar.eid_fitr_time', savedOrNull.eidFitrTime);
        setInput(doc, 'calendar.eid', savedOrNull.eidFitrTime);
      } else {
        var existingEid = doc.querySelector('input[data-field="calendar.eid"], input[data-field="calendar.eid_fitr_time"]');
        if (existingEid && !existingEid.value) {
          setInput(doc, 'calendar.eid_fitr_time', '');
          setInput(doc, 'calendar.eid', '');
        }
      }
    }
    doc.dispatchEvent(new Event('agenda:restored'));
  }

  function applyToFrame(frame, lang) {
    if (!frame) return;
    try {
      var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
      if (!doc) return;
      applyToBookDoc(doc, lang || activeLang(), getSavedCity(), isEmptyMode());
    } catch (_e) {}
  }

  async function buildAndDownloadBook(bookUrl, filename, lang, emptyFlag) {
    var res = await fetch(bookUrl, { method: 'GET' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var html = await res.text();
    var parser = new DOMParser();
    var doc = parser.parseFromString(html, 'text/html');
    var saved = emptyFlag ? null : getSavedCity();
    applyToBookDoc(doc, lang || activeLang(), saved, !!emptyFlag);
    var out = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
    var blob = new Blob([out], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    var objUrl = URL.createObjectURL(blob);
    a.href = objUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(objUrl);
    }, 1000);
  }

  function locateCityById(countries, targetId) {
    var tid = String(targetId);
    for (var ci = 0; ci < countries.length; ci++) {
      var states = countries[ci].s || [];
      for (var si = 0; si < states.length; si++) {
        var dists = states[si].d || [];
        for (var di = 0; di < dists.length; di++) {
          if (String(dists[di][0]) === tid) {
            return { ci: ci, stateName: states[si].n, distId: tid, distName: String(dists[di][1]) };
          }
        }
      }
    }
    return null;
  }

  async function mountInlinePicker(opts) {
    var cSel = opts.countryEl;
    var pSel = opts.provEl;
    var dSel = opts.distEl;
    var emptyChk = opts.emptyEl;
    var statusEl = opts.statusEl;
    var onChange = opts.onChange || function () {};
    if (!cSel || !pSel || !dSel) return;

    var lng = activeLang();
    var dict = t(lng);
    var useEn = lng !== 'tr';
    var setMsg = function (m) { if (statusEl) statusEl.textContent = m || ''; };

    var countries;
    try {
      countries = await loadCountries();
    } catch (_e) {
      setMsg(dict.err);
      return;
    }

    var currentProvs = [];
    var populateDists = function (provName, selectId) {
      dSel.innerHTML = '';
      var prov = currentProvs.find(function (p) { return p.n === provName; });
      if (!prov) {
        var ph = document.createElement('option');
        ph.value = '';
        ph.textContent = dict.dist;
        dSel.appendChild(ph);
        dSel.disabled = true;
        return;
      }
      dSel.disabled = false;
      var def = document.createElement('option');
      def.value = '';
      def.textContent = dict.dist;
      dSel.appendChild(def);
      (prov.d || []).forEach(function (pair) {
        var o = document.createElement('option');
        o.value = String(pair[0]);
        o.textContent = String(pair[1]);
        if (selectId && String(pair[0]) === String(selectId)) o.selected = true;
        dSel.appendChild(o);
      });
    };

    var applyCountry = function (idx, selectProv, selectDist) {
      var co = countries[idx];
      currentProvs = (co && co.s) || [];
      pSel.innerHTML = '<option value="">' + dict.prov + '</option>';
      currentProvs.forEach(function (st) {
        var o = document.createElement('option');
        o.value = st.n;
        o.textContent = st.n;
        if (selectProv && st.n === selectProv) o.selected = true;
        pSel.appendChild(o);
      });
      pSel.disabled = currentProvs.length === 0;
      populateDists(selectProv || '', selectDist);
    };

    cSel.innerHTML = '<option value="">' + (dict.countryEmpty || dict.country) + '</option>';
    countries.forEach(function (c, i) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = useEn ? (c.e || c.n) : c.n;
      cSel.appendChild(o);
    });

    var bindEmptyEl = function (chk) {
      if (!chk || chk.__rmzEmptyBound) return;
      chk.__rmzEmptyBound = true;
      chk.checked = isEmptyMode();
      chk.addEventListener('change', function () {
        setEmptyMode(chk.checked);
        setMsg(chk.checked ? dict.cleared : (getSavedCity() ? getSavedCity().label : ''));
        onChange(chk.checked ? null : getSavedCity(), chk.checked);
      });
    };
    bindEmptyEl(emptyChk);
    if (opts.frameEl) {
      var syncFrameEmpty = function () {
        try {
          var fdoc = opts.frameEl.contentDocument || (opts.frameEl.contentWindow && opts.frameEl.contentWindow.document);
          if (!fdoc) return;
          var fchk = fdoc.getElementById('rmzEmptyImsakiye');
          bindEmptyEl(fchk);
          if (fchk) fchk.checked = isEmptyMode();
        } catch (_e) {}
      };
      opts.frameEl.addEventListener('load', syncFrameEmpty);
      syncFrameEmpty();
    }

    cSel.addEventListener('change', function () {
      if (cSel.value === '') {
        pSel.innerHTML = '<option value="">' + dict.prov + '</option>';
        pSel.disabled = true;
        populateDists('');
        setEmptyMode(true);
        if (emptyChk) emptyChk.checked = true;
        setMsg(dict.cleared);
        onChange(null, true);
        return;
      }
      setEmptyMode(false);
      if (emptyChk) emptyChk.checked = false;
      applyCountry(Number(cSel.value));
    });

    pSel.addEventListener('change', function () {
      populateDists(pSel.value);
    });

    dSel.addEventListener('change', async function () {
      var cityId = dSel.value;
      if (!cityId) return;
      var prov = currentProvs.find(function (p) { return p.n === pSel.value; });
      var pair = prov && (prov.d || []).find(function (x) { return String(x[0]) === String(cityId); });
      if (!prov || !pair) return;
      if (emptyChk && emptyChk.checked) {
        emptyChk.checked = false;
        setEmptyMode(false);
      }
      setMsg(dict.loading);
      try {
        var res = await fetchCityData(cityId);
        var days = validateDays(res.data, cityId);
        if (!days) throw new Error('missing');
        var saved = {
          id: String(cityId),
          label: prov.n + ' / ' + String(pair[1]),
          year: '2027 / 1448',
          source: dict.src,
          days: days,
          eidFitrTime: extractEidTime(res.data)
        };
        saveCity(saved);
        syncLocationToAccount(cityId);
        setMsg(saved.label);
        onChange(saved, false);
      } catch (_e) {
        setMsg(dict.err);
      }
    });

    // Başlangıç seçimi: ?city= -> kayıtlı localStorage
    var cityParam = new URLSearchParams(window.location.search).get('city');
    if (!cityParam) {
      var prev = getSavedCity();
      if (prev && prev.id) cityParam = prev.id;
    }
    if (cityParam) {
      var loc = locateCityById(countries, cityParam);
      if (loc) {
        cSel.value = String(loc.ci);
        applyCountry(loc.ci, loc.stateName, loc.distId);
        if (!isEmptyMode()) {
          var existing = getSavedCity();
          if (existing && String(existing.id) === String(loc.distId)) {
            setMsg(existing.label);
            onChange(existing, false);
          } else {
            dSel.dispatchEvent(new Event('change'));
          }
        }
      }
    } else {
      // Varsayılan Türkiye açık değilse bile kullanıcı seçebilsin
      pSel.disabled = true;
      dSel.disabled = true;
    }
  }

  function bindStickyNav(frame) {
    if (!frame) return;
    var getDoc = function () {
      try { return frame.contentDocument || (frame.contentWindow && frame.contentWindow.document); } catch (_e) { return null; }
    };
    var prevBtn = document.getElementById('rmzNavPrev');
    var nextBtn = document.getElementById('rmzNavNext');
    var folioSel = document.getElementById('rmzNavFolio');
    var printBtn = document.getElementById('rmzNavPrint');
    var locToggleBtn = document.getElementById('rmzLocToggleBtn');
    var toolbar = document.querySelector('.rmz-reader-toolbar');
    var locLbl = locToggleBtn ? locToggleBtn.querySelector('.rmz-loc-btn-lbl') : null;
    var defaultLocTxt = locLbl ? locLbl.textContent : '';
    var stickyBar = document.getElementById('rmzStickyCtrl');
    if (stickyBar) {
      stickyBar.querySelectorAll('.rmz-btn').forEach(function (btn) {
        var lbl = btn.querySelector('.rmz-btn-lbl');
        if (lbl && !btn.getAttribute('title')) {
          var txt = lbl.textContent.trim();
          if (txt) {
            btn.setAttribute('title', txt);
            if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', txt);
          }
        }
      });
    }
    var syncLocBtnLabel = function () {
      if (!locLbl) return;
      var saved = getSavedCity();
      locLbl.textContent = (!isEmptyMode() && saved && saved.label) ? saved.label : defaultLocTxt;
    };
    syncLocBtnLabel();
    document.addEventListener('rmz:citychange', syncLocBtnLabel);

    if (locToggleBtn && toolbar && !locToggleBtn.__rmzBound) {
      locToggleBtn.__rmzBound = true;
      var closeToolbar = function () {
        toolbar.classList.remove('is-open');
        locToggleBtn.setAttribute('aria-expanded', 'false');
      };
      if (!toolbar.querySelector('.rmz-loc-footer')) {
        var foot = document.createElement('div');
        foot.className = 'rmz-loc-footer';
        var hint = document.createElement('span');
        hint.className = 'rmz-loc-hint';
        hint.textContent = t().emptyHint || '';
        var okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.className = 'rmz-btn rmz-loc-ok-btn';
        okBtn.setAttribute('aria-label', 'OK');
        okBtn.textContent = '✓';
        okBtn.addEventListener('click', closeToolbar);
        foot.appendChild(hint);
        foot.appendChild(okBtn);
        toolbar.appendChild(foot);
      }
      locToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = toolbar.classList.toggle('is-open');
        locToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('pointerdown', function (e) {
        if (toolbar.classList.contains('is-open') && !toolbar.contains(e.target) && !locToggleBtn.contains(e.target)) {
          closeToolbar();
        }
      });
      var bindFrameClose = function () {
        var d = getDoc();
        if (d && !d.__rmzLocCloseBound) {
          d.__rmzLocCloseBound = true;
          d.addEventListener('pointerdown', closeToolbar);
        }
      };
      frame.addEventListener('load', bindFrameClose);
      bindFrameClose();
    }
    if (!prevBtn && !nextBtn && !folioSel && !printBtn) return;

    var updateHeaderOffset = function () {
      var hdr = document.querySelector('.site-header-sticky');
      var h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--rmz-header-h', h + 'px');
    };
    updateHeaderOffset();
    window.addEventListener('resize', updateHeaderOffset);

    var syncFromFrame = function () {
      var d = getDoc();
      if (!d) return;
      var fp = d.getElementById('prev');
      var fn = d.getElementById('next');
      var ff = d.getElementById('folio');
      if (prevBtn && fp) prevBtn.disabled = !!fp.disabled;
      if (nextBtn && fn) nextBtn.disabled = !!fn.disabled;
      if (folioSel && ff && String(folioSel.value) !== String(ff.value)) folioSel.value = String(ff.value);
    };

    if (prevBtn) prevBtn.addEventListener('click', function () {
      var d = getDoc();
      var b = d && d.getElementById('prev');
      if (b) { b.click(); setTimeout(syncFromFrame, 60); }
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      var d = getDoc();
      var b = d && d.getElementById('next');
      if (b) { b.click(); setTimeout(syncFromFrame, 60); }
    });
    if (folioSel) folioSel.addEventListener('change', function () {
      var d = getDoc();
      var f = d && d.getElementById('folio');
      if (f) {
        f.value = folioSel.value;
        f.dispatchEvent(new Event('change', { bubbles: true }));
        setTimeout(syncFromFrame, 60);
      }
    });
    if (printBtn) printBtn.addEventListener('click', function () {
      var d = getDoc();
      var b = d && d.getElementById('print');
      if (b) b.click();
    });

    frame.addEventListener('load', function () {
      syncFromFrame();
      var d = getDoc();
      if (!d) return;
      var ff = d.getElementById('folio');
      if (ff) ff.addEventListener('change', syncFromFrame);
      setTimeout(syncFromFrame, 200);
    });
  }

  window.RMZCityPicker = {
    activeLang: activeLang,
    t: t,
    loadCountries: loadCountries,
    fetchCityData: fetchCityData,
    validateDays: validateDays,
    extractEidTime: extractEidTime,
    getSavedCity: getSavedCity,
    saveCity: saveCity,
    isEmptyMode: isEmptyMode,
    setEmptyMode: setEmptyMode,
    applyToBookDoc: applyToBookDoc,
    applyToFrame: applyToFrame,
    buildAndDownloadBook: buildAndDownloadBook,
    mountInlinePicker: mountInlinePicker,
    bindStickyNav: bindStickyNav
  };
})();

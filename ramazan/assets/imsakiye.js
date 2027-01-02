// Ramazan Ajandası — İmsakiye Seçici, 3 Kademeli Önbellek ve R2 Entegrasyonu
(function () {
  var GLOBAL_INDEX_URL = '/ramazan/data/global-2027-index.json';
  var R2_BASE = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? '/__r2_prayer/'
    : 'https://media.msklabs.org/prayer/2027/cities/';
  var RAMAZAN_START = '2027-02-08';
  var RAMAZAN_END = '2027-03-08'; // 29 gün (9 Mart bayram dahil edilmez)
  var CACHE_PREFIX = 'rmz_imsakiye_2027_v1_';
  var SELECTED_KEY = 'rmz_selected_city_2027';
  var CACHE_NAME = 'rmz-imsakiye-2027-v1';

  var countries = [];
  var provinces = [];
  var selectedDistrict = null;

  var $country = function () { return document.getElementById('rmzCountry'); };
  var $prov = function () { return document.getElementById('rmzProvince'); };
  var $dist = function () { return document.getElementById('rmzDistrict'); };
  var $status = function () { return document.getElementById('rmzImsStatus'); };
  var $tbody = function () { return document.getElementById('rmzCalBody'); };

  function setStatus(msg) {
    var el = $status();
    if (el) el.textContent = msg;
  }

  function setEidStrip(placeLabel, eidTime) {
    var pl = document.getElementById('rmzImsEidPlace');
    var tm = document.getElementById('rmzImsEidTime');
    if (pl) pl.textContent = placeLabel ? '(' + placeLabel + ')' : '(...........)';
    if (tm) tm.value = eidTime || '';
  }

  function renderEmptyRows() {
    var tb = $tbody();
    if (!tb) return;
    var rows = tb.querySelectorAll('tr');
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].querySelectorAll('td');
      for (var c = 1; c < cells.length; c++) cells[c].textContent = '';
    }
    setMeta('', '', '');
    setEidStrip('', '');
  }

  function setMeta(locText, _yearText, _srcText) {
    var tEl = document.getElementById('rmzSheetTitle');
    if (tEl) {
      var cSel = $country();
      var countryTxt = (cSel && cSel.selectedIndex > 0) ? (cSel.options[cSel.selectedIndex].text || '') : '';
      var full = locText ? (countryTxt ? countryTxt + ' / ' + locText : locText) : '';
      tEl.textContent = full;
      tEl.hidden = !full;
    }
  }

  function validateDays(data, expectedId) {
    if (!data || String(data.id) !== String(expectedId) || Number(data.year) !== 2027 || !Array.isArray(data.days)) {
      return null;
    }
    var filtered = data.days.filter(function (row) {
      var d = Array.isArray(row) ? row[0] : (row && row.date);
      return typeof d === 'string' && d >= RAMAZAN_START && d <= RAMAZAN_END;
    });
    if (filtered.length !== 29) return null;
    return filtered;
  }

  var IMS_I18N = {
    ar: { months: ['','يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'], src: 'المصدر: هيكل مواقيت ديانت', loading: 'جارٍ تحميل المواقيت...', errVerify: 'فشل التحقق من البيانات.', errMissing: 'بيانات أيام ناقصة.', cacheOk: ' (تم التحميل من الذاكرة المؤقتة، 29 يومًا).', r2Ok: ' (تم التحميل من المصدر، 29 يومًا).', errLoad: 'تعذر جلب المواقيت', pickCountry: 'اختر الدولة', pickProv: 'اختر الولاية / المنطقة', pickDist: 'اختر المدينة / المنطقة', errPick: 'يرجى اختيار الولاية والمدينة.' },
    de: { months: ['','Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'], src: 'Quelle: Diyanet Gebetszeiten', loading: 'Zeiten werden geladen...', errVerify: 'Datenprüfung fehlgeschlagen.', errMissing: 'Unvollständige Tagesdaten.', cacheOk: ' (aus Cache geladen, 29 Tage).', r2Ok: ' (von Quelle geladen, 29 Tage).', errLoad: 'Zeiten konnten nicht geladen werden', pickCountry: 'Land wählen', pickProv: 'Provinz / Region wählen', pickDist: 'Stadt / Bezirk wählen', errPick: 'Bitte Region und Stadt wählen.' },
    en: { months: ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], src: 'Source: Diyanet Prayer Times', loading: 'Loading prayer times...', errVerify: 'Data verification failed.', errMissing: 'Missing day data.', cacheOk: ' (loaded from cache, 29 days).', r2Ok: ' (loaded from source, 29 days).', errLoad: 'Failed to load times', pickCountry: 'Select country', pickProv: 'Select province / region', pickDist: 'Select district / city', errPick: 'Please select a province and district.' },
    es: { months: ['','Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'], src: 'Fuente: Horarios Diyanet', loading: 'Cargando horarios...', errVerify: 'Falló la verificación.', errMissing: 'Faltan datos de días.', cacheOk: ' (cargado de caché, 29 días).', r2Ok: ' (cargado de fuente, 29 días).', errLoad: 'No se pudieron cargar los horarios', pickCountry: 'Seleccionar país', pickProv: 'Seleccionar provincia / región', pickDist: 'Seleccionar ciudad / distrito', errPick: 'Por favor, elige provincia y ciudad.' },
    fr: { months: ['','Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'], src: 'Source : Horaires Diyanet', loading: 'Chargement des horaires...', errVerify: 'Échec de vérification.', errMissing: 'Données incomplètes.', cacheOk: ' (chargé du cache, 29 jours).', r2Ok: ' (chargé depuis la source, 29 jours).', errLoad: 'Impossible de charger les horaires', pickCountry: 'Choisir le pays', pickProv: 'Choisir la région', pickDist: 'Choisir la ville', errPick: 'Veuillez choisir une région et une ville.' },
    id: { months: ['','Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'], src: 'Sumber: Struktur Jadwal Diyanet', loading: 'Memuat jadwal...', errVerify: 'Verifikasi data gagal.', errMissing: 'Data hari tidak lengkap.', cacheOk: ' (dimuat dari cache, 29 hari).', r2Ok: ' (dimuat dari sumber, 29 hari).', errLoad: 'Gagal memuat jadwal', pickCountry: 'Pilih negara', pickProv: 'Pilih provinsi / wilayah', pickDist: 'Pilih kota / kecamatan', errPick: 'Silakan pilih provinsi dan kota.' },
    ms: { months: ['','Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'], src: 'Sumber: Struktur Waktu Diyanet', loading: 'Memuatkan waktu...', errVerify: 'Pengesahan data gagal.', errMissing: 'Data hari tidak lengkap.', cacheOk: ' (dimuatkan dari cache, 29 hari).', r2Ok: ' (dimuatkan dari sumber, 29 hari).', errLoad: 'Gagal memuatkan waktu', pickCountry: 'Pilih negara', pickProv: 'Pilih negeri / wilayah', pickDist: 'Pilih bandar / daerah', errPick: 'Sila pilih negeri dan bandar.' },
    ru: { months: ['','янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'], src: 'Источник: Расписание Диянет', loading: 'Загрузка времени...', errVerify: 'Ошибка проверки данных.', errMissing: 'Неполные данные дней.', cacheOk: ' (из кэша, 29 дней).', r2Ok: ' (с сервера, 29 дней).', errLoad: 'Не удалось загрузить время', pickCountry: 'Выберите страну', pickProv: 'Выберите регион / область', pickDist: 'Выберите город / район', errPick: 'Пожалуйста, выберите регион и город.' },
    tr: { months: ['','Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'], src: 'İmsakiye Kaynağı: Diyanet Namaz Vakitleri Yapısı', loading: 'Vakitler yükleniyor...', errVerify: 'Veri doğrulaması başarısız.', errMissing: 'Eksik gün verisi.', cacheOk: ' (önbellekten yüklendi, 29 gün).', r2Ok: ' (R2 kaynağından yüklendi, 29 gün).', errLoad: 'Vakitler alınamadı', pickCountry: 'Ülke seçiniz', pickProv: 'İl / Bölge seçiniz', pickDist: 'İlçe seçiniz', errPick: 'Lütfen il ve ilçe seçiniz.' }
  };

  function activeLang() {
    var m = (window.location.pathname || '').match(/^\/(ar|de|en|es|fr|id|ms|ru|tr)\//i);
    if (m) return m[1].toLowerCase();
    var h = (document.documentElement.getAttribute('lang') || 'tr').toLowerCase().slice(0, 2);
    return IMS_I18N[h] ? h : 'tr';
  }

  function imsT() { return IMS_I18N[activeLang()] || IMS_I18N.tr; }

  function formatDateTR(iso) {
    var p = iso.split('-');
    var months = imsT().months;
    return Number(p[2]) + ' ' + (months[Number(p[1])] || p[1]) + ' ' + p[0];
  }

  function renderDays(days, locLabel) {
    var tb = $tbody();
    if (!tb) return;
    var rows = tb.querySelectorAll('tr');
    days.forEach(function (row, idx) {
      var tr = rows[idx];
      if (!tr) return;
      var vals = Array.isArray(row)
        ? [row[0], row[1], row[2], row[3], row[4], row[5], row[6]]
        : [row.date, row.imsak, row.gunes, row.ogle, row.ikindi, row.aksam, row.yatsi];
      var cells = [String(idx + 1), formatDateTR(vals[0]), vals[1], vals[2], vals[3], vals[4], vals[5], vals[6]];
      var tds = tr.querySelectorAll('td');
      for (var cIdx = 0; cIdx < tds.length && cIdx < cells.length; cIdx++) {
        tds[cIdx].textContent = cells[cIdx] || '';
      }
    });
    setMeta(locLabel, '2027 / 1448', imsT().src);
  }

  function readLocalCache(cityId) {
    try {
      var raw = localStorage.getItem(CACHE_PREFIX + cityId);
      if (raw) return JSON.parse(raw);
    } catch (_e) {}
    return null;
  }

  function writeLocalCache(cityId, payload) {
    try {
      localStorage.setItem(CACHE_PREFIX + cityId, JSON.stringify(payload));
    } catch (_e) {}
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
    if (!validateDays(json, cityId)) throw new Error('Veri doğrulaması başarısız.');
    writeLocalCache(cityId, json);
    if ('caches' in window) {
      try {
        var c = await caches.open(CACHE_NAME);
        await c.put(url, new Response(JSON.stringify(json), { headers: { 'Content-Type': 'application/json' } }));
      } catch (_e) {}
    }
    return { data: json, source: 'r2' };
  }

  async function syncLocationToAccount(cityId) {
    try {
      await fetch('/api/agenda', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          season: '2027-1448',
          location_id: cityId ? String(cityId) : '',
          client_op_id: 'loc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          fields: {}
        })
      });
    } catch (_e) {}
  }

  async function applyCity(provName, distObj, skipAccountSync) {
    if (!distObj) return;
    selectedDistrict = distObj;
    var t = imsT();
    setStatus(t.loading);
    try {
      var result = await fetchCityData(distObj.id);
      var days = validateDays(result.data, distObj.id);
      if (!days) throw new Error(t.errMissing);
      var label = provName + ' / ' + distObj.name;
      var eidTime = '';
      if (result.data && result.data.eid && result.data.eid.fitrTime) eidTime = String(result.data.eid.fitrTime).slice(0, 5);
      else if (result.data && result.data.eidFitrTime) eidTime = String(result.data.eidFitrTime).slice(0, 5);
      renderDays(days, label);
      setEidStrip(label, eidTime);
      var emptyChk = document.getElementById('rmzEmptyImsakiye');
      if (emptyChk) emptyChk.checked = false;
      try {
        localStorage.setItem(SELECTED_KEY, JSON.stringify({
          id: distObj.id,
          label: label,
          year: '2027 / 1448',
          source: t.src,
          days: days,
          eidFitrTime: eidTime
        }));
      } catch (_e) {}
      if (!skipAccountSync) syncLocationToAccount(distObj.id);
      var openBtn = document.getElementById('rmzOpenInBook');
      if (openBtn) {
        var lang = activeLang();
        openBtn.href = '/' + lang + '/ramazan/kitap/?only=3&city=' + encodeURIComponent(distObj.id);
      }
      var url = new URL(window.location.href);
      url.searchParams.set('city', distObj.id);
      window.history.replaceState({}, '', url.pathname + url.search);
      document.dispatchEvent(new CustomEvent('rmz:citychange', { detail: { id: distObj.id } }));
      setStatus(t.src);
    } catch (err) {
      setStatus(t.errLoad + ' (' + err.message + ').');
    }
  }

  function populateDistricts(provId, selectCityId) {
    var dSel = $dist();
    if (!dSel) return;
    dSel.innerHTML = '';
    var prov = provinces.find(function (p) { return p.id === provId; });
    if (!prov) {
      var opt = document.createElement('option');
      opt.value = '';
      opt.textContent = imsT().pickDist;
      dSel.appendChild(opt);
      dSel.disabled = true;
      return;
    }
    dSel.disabled = false;
    prov.districts.forEach(function (d) {
      var o = document.createElement('option');
      o.value = d.id;
      o.textContent = d.name;
      if (selectCityId && String(d.id) === String(selectCityId)) o.selected = true;
      dSel.appendChild(o);
    });
  }

  function applyCountryToSelect(countryIdx, pSel) {
    var c = countries[countryIdx] || countries[0];
    pSel.innerHTML = '<option value="">' + imsT().pickProv + '</option>';
    populateDistricts('');
    provinces = ((c && c.s) || []).map(function (st) {
      return {
        id: st.n,
        name: st.n,
        districts: (st.d || []).map(function (pair) {
          return { id: String(pair[0]), name: String(pair[1]) };
        })
      };
    });
    provinces.forEach(function (p) {
      var o = document.createElement('option');
      o.value = p.id;
      o.textContent = p.name;
      pSel.appendChild(o);
    });
    pSel.disabled = provinces.length === 0;
  }

  async function init() {
    renderEmptyRows();
    var cSel = $country();
    var pSel = $prov();
    var dSel = $dist();
    var applyBtn = document.getElementById('rmzApplyCity');
    var clearBtn = document.getElementById('rmzClearCity');
    var printA4 = document.getElementById('rmzPrintA4');
    var printA5 = document.getElementById('rmzPrintA5');

    try {
      var res = await fetch(GLOBAL_INDEX_URL);
      var idx = await res.json();
      countries = idx.c || [];
    } catch (_e) {
      setStatus(imsT().errLoad);
      return;
    }

    if (cSel) {
      cSel.innerHTML = '';
      var ph = document.createElement('option');
      ph.value = '';
      ph.textContent = imsT().pickCountry;
      ph.selected = true;
      cSel.appendChild(ph);
      var useEnName = activeLang() !== 'tr';
      countries.forEach(function (c, i) {
        var o = document.createElement('option');
        o.value = String(i);
        o.textContent = useEnName ? (c.e || c.n) : c.n;
        cSel.appendChild(o);
      });
      cSel.addEventListener('change', function () {
        if (cSel.value === '') {
          pSel.innerHTML = '<option value="">' + imsT().pickProv + '</option>';
          pSel.disabled = true;
          populateDistricts('');
          return;
        }
        applyCountryToSelect(Number(cSel.value), pSel);
      });
    }

    pSel.innerHTML = '<option value="">' + imsT().pickProv + '</option>';
    populateDistricts('');

    pSel.addEventListener('change', function () {
      populateDistricts(pSel.value);
    });

    dSel.addEventListener('change', function () {
      var prov = provinces.find(function (p) { return p.id === pSel.value; });
      var dist = prov && prov.districts.find(function (d) { return d.id === dSel.value; });
      if (prov && dist) applyCity(prov.name, dist);
    });

    var emptyChk = document.getElementById('rmzEmptyImsakiye');
    if (emptyChk) {
      emptyChk.addEventListener('change', function () {
        if (emptyChk.checked) {
          renderEmptyRows();
          setStatus('');
        } else {
          var prov = provinces.find(function (p) { return p.id === pSel.value; });
          var dist = prov && prov.districts.find(function (d) { return d.id === dSel.value; });
          if (prov && dist) applyCity(prov.name, dist);
        }
      });
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        var prov = provinces.find(function (p) { return p.id === pSel.value; });
        var dist = prov && prov.districts.find(function (d) { return d.id === dSel.value; });
        if (!prov || !dist) {
          setStatus(imsT().errPick);
          return;
        }
        applyCity(prov.name, dist);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        pSel.value = '';
        populateDistricts('');
        renderEmptyRows();
        selectedDistrict = null;
        try { localStorage.removeItem(SELECTED_KEY); } catch (_e) {}
        syncLocationToAccount('');
        var openBtn = document.getElementById('rmzOpenInBook');
        if (openBtn) openBtn.href = '/' + activeLang() + '/ramazan/kitap/?only=3';
        var url = new URL(window.location.href);
        url.searchParams.delete('city');
        window.history.replaceState({}, '', url.pathname + url.search);
        document.dispatchEvent(new CustomEvent('rmz:citychange', { detail: { id: '' } }));
        setStatus(imsT().src);
      });
    }

    if (printA4) {
      printA4.addEventListener('click', function () {
        document.body.classList.remove('rmz-print-a5');
        window.print();
      });
    }
    if (printA5) {
      printA5.addEventListener('click', function () {
        document.body.classList.add('rmz-print-a5');
        window.print();
        window.setTimeout(function () { document.body.classList.remove('rmz-print-a5'); }, 500);
      });
    }

    // URL'de ?city= varsa onu, yoksa giriş yapılmış hesaptaki location_id'yi, yoksa localStorage kaydını yükle
    var cityParam = new URLSearchParams(window.location.search).get('city');
    if (!cityParam) {
      try {
        var accRes = await fetch('/api/agenda?season=2027-1448', { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
        if (accRes.ok) {
          var accData = await accRes.json();
          if (accData && accData.location_id) cityParam = String(accData.location_id);
        }
      } catch (_e) {}
    }
    if (!cityParam) {
      try {
        var localSaved = JSON.parse(localStorage.getItem(SELECTED_KEY) || 'null');
        if (localSaved && localSaved.id) cityParam = String(localSaved.id);
      } catch (_e) {}
    }
    if (cityParam) {
      var targetId = String(cityParam);
      outer: for (var ci = 0; ci < countries.length; ci++) {
        var states = countries[ci].s || [];
        for (var si = 0; si < states.length; si++) {
          var dists = states[si].d || [];
          for (var di = 0; di < dists.length; di++) {
            if (String(dists[di][0]) === targetId) {
              if (cSel) cSel.value = String(ci);
              applyCountryToSelect(ci, pSel);
              pSel.value = states[si].n;
              populateDistricts(states[si].n, targetId);
              applyCity(states[si].n, { id: String(dists[di][0]), name: String(dists[di][1]) }, true);
              break outer;
            }
          }
        }
      }
    }
  }

  function bindImsLocToggle() {
    var locToggleBtn = document.getElementById('rmzLocToggleBtn');
    var toolbar = document.querySelector('.rmz-reader-toolbar');
    var locLbl = locToggleBtn ? locToggleBtn.querySelector('.rmz-loc-btn-lbl') : null;
    var defaultLocTxt = locLbl ? locLbl.textContent : '';
    var syncLocBtnLabel = function () {
      if (!locLbl) return;
      try {
        var saved = JSON.parse(localStorage.getItem(SELECTED_KEY) || 'null');
        locLbl.textContent = (saved && saved.label) ? saved.label : defaultLocTxt;
      } catch (_e) {
        locLbl.textContent = defaultLocTxt;
      }
    };
    syncLocBtnLabel();
    document.addEventListener('rmz:citychange', syncLocBtnLabel);

    var hdr = document.querySelector('.site-header-sticky');
    var updateHdr = function () {
      document.documentElement.style.setProperty('--rmz-header-h', (hdr ? Math.round(hdr.getBoundingClientRect().height) : 0) + 'px');
    };
    updateHdr();
    window.addEventListener('resize', updateHdr);

    if (locToggleBtn && toolbar && !locToggleBtn.__rmzBound) {
      locToggleBtn.__rmzBound = true;
      var closeToolbar = function () {
        toolbar.classList.remove('is-open');
        locToggleBtn.setAttribute('aria-expanded', 'false');
      };
      if (!toolbar.querySelector('.rmz-loc-footer')) {
        var foot = document.createElement('div');
        foot.className = 'rmz-loc-footer';
        var okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.className = 'rmz-btn rmz-loc-ok-btn';
        okBtn.setAttribute('aria-label', 'OK');
        okBtn.textContent = '✓';
        okBtn.addEventListener('click', closeToolbar);
        foot.style.justifyContent = 'flex-end';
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
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindImsLocToggle();
    init();
  });
})();

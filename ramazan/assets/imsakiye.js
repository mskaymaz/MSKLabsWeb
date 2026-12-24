// Ramazan Ajandası — İmsakiye Seçici, 3 Kademeli Önbellek ve R2 Entegrasyonu
(function () {
  var COUNTRIES = [
    { code: 'TR', name: 'Türkiye', indexUrl: '/ramazan/data/tr-2027-index.json' }
  ];
  var INDEX_URL = COUNTRIES[0].indexUrl;
  var R2_BASE = 'https://media.msklabs.org/prayer/2027/cities/';
  var RAMAZAN_START = '2027-02-08';
  var RAMAZAN_END = '2027-03-08'; // 29 gün (9 Mart bayram dahil edilmez)
  var CACHE_PREFIX = 'rmz_imsakiye_2027_v1_';
  var SELECTED_KEY = 'rmz_selected_city_2027';
  var CACHE_NAME = 'rmz-imsakiye-2027-v1';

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

  function renderEmptyRows() {
    var tb = $tbody();
    if (!tb) return;
    var rows = tb.querySelectorAll('tr');
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].querySelectorAll('td');
      for (var c = 1; c < cells.length; c++) cells[c].textContent = '';
    }
    setMeta('', '', '');
  }

  function setMeta(locText, yearText, srcText) {
    var l = document.getElementById('rmzMetaLoc');
    var y = document.getElementById('rmzMetaYear');
    var s = document.getElementById('rmzMetaSrc');
    if (l) l.textContent = locText;
    if (y) y.textContent = yearText;
    if (s) s.textContent = srcText;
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

  function formatDateTR(iso) {
    var p = iso.split('-');
    var months = ['', 'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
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
    setMeta(locLabel, '2027 / 1448', 'Haydi Namaza R2 (Europe/Istanbul)');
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

  async function applyCity(provName, distObj) {
    if (!distObj) return;
    selectedDistrict = distObj;
    setStatus('Vakitler yükleniyor...');
    try {
      var result = await fetchCityData(distObj.id);
      var days = validateDays(result.data, distObj.id);
      if (!days) throw new Error('Eksik gün verisi.');
      var label = provName + ' / ' + distObj.name;
      renderDays(days, label);
      try {
        localStorage.setItem(SELECTED_KEY, JSON.stringify({
          id: distObj.id,
          label: label,
          year: '2027 / 1448',
          source: 'Haydi Namaza R2 (Europe/Istanbul)',
          days: days
        }));
      } catch (_e) {}
      var openBtn = document.getElementById('rmzOpenInBook');
      if (openBtn) {
        var lang = (window.rmzGetLang && window.rmzGetLang()) || 'tr';
        openBtn.href = '/ramazan/?city=' + encodeURIComponent(distObj.id) + (lang === 'tr' ? '' : '&lang=' + lang);
      }
      var url = new URL(window.location.href);
      url.searchParams.set('city', distObj.id);
      window.history.replaceState({}, '', url.pathname + url.search);
      document.dispatchEvent(new CustomEvent('rmz:citychange', { detail: { id: distObj.id } }));
      setStatus(result.source === 'cache'
        ? label + ' (önbellekten yüklendi, 29 gün).'
        : label + ' (R2 kaynağından yüklendi, 29 gün).');
    } catch (err) {
      setStatus('Vakitler alınamadı (' + err.message + '). Yanlış şehir veya yıl ikame edilmedi.');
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
      opt.textContent = 'İlçe seçiniz';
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

  async function loadCountryIndex(countryCode, pSel) {
    var country = COUNTRIES.find(function (c) { return c.code === countryCode; }) || COUNTRIES[0];
    INDEX_URL = country.indexUrl;
    pSel.innerHTML = '<option value="">İl seçiniz</option>';
    populateDistricts('');
    var res = await fetch(INDEX_URL);
    var idx = await res.json();
    provinces = idx.provinces || [];
    provinces.forEach(function (p) {
      var o = document.createElement('option');
      o.value = p.id;
      o.textContent = p.name;
      pSel.appendChild(o);
    });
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

    if (cSel) {
      cSel.innerHTML = '';
      COUNTRIES.forEach(function (c) {
        var o = document.createElement('option');
        o.value = c.code;
        o.textContent = c.name;
        cSel.appendChild(o);
      });
      cSel.value = 'TR';
      cSel.addEventListener('change', function () {
        loadCountryIndex(cSel.value, pSel).catch(function () {
          setStatus('Yerleşim listesi yüklenemedi.');
        });
      });
    }

    try {
      await loadCountryIndex(cSel ? cSel.value : 'TR', pSel);
    } catch (_e) {
      setStatus('Yerleşim listesi yüklenemedi.');
      return;
    }

    pSel.addEventListener('change', function () {
      populateDistricts(pSel.value);
    });

    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        var prov = provinces.find(function (p) { return p.id === pSel.value; });
        var dist = prov && prov.districts.find(function (d) { return d.id === dSel.value; });
        if (!prov || !dist) {
          setStatus('Lütfen il ve ilçe seçiniz.');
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
        var openBtn = document.getElementById('rmzOpenInBook');
        if (openBtn) openBtn.href = '/ramazan/';
        var url = new URL(window.location.href);
        url.searchParams.delete('city');
        window.history.replaceState({}, '', url.pathname + url.search);
        document.dispatchEvent(new CustomEvent('rmz:citychange', { detail: { id: '' } }));
        setStatus('Şablon temizlendi. Konum seçebilirsiniz.');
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

    // URL'de ?city= varsa otomatik yerleştir
    var cityParam = new URLSearchParams(window.location.search).get('city');
    if (cityParam) {
      for (var i = 0; i < provinces.length; i++) {
        var found = provinces[i].districts.find(function (d) { return String(d.id) === String(cityParam); });
        if (found) {
          pSel.value = provinces[i].id;
          populateDistricts(provinces[i].id, found.id);
          applyCity(provinces[i].name, found);
          break;
        }
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

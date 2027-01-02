// Ramazan Ajandası — 2.623 data-field Bağlayıcı, Misafir Bellek & IndexedDB Eşitleme Köprüsü
// Kural: GEMINI_UYELIK.md — Programatik yükleme `agenda:restored` olayıyla yapılır, yeni düzenleme sayılmaz.
(function () {
  var SEASON = '2027-1448';
  var GUEST_STORE_KEY = 'guest:' + SEASON;
  var SELECTED_CITY_KEY = 'rmz_selected_city_2027';
  var DB_NAME = 'rmz_personal_store_v1';
  var STORE_NAME = 'agendas';

  var isAuthenticated = false;
  var accountRevision = 0;
  var accountLocationId = '';
  var memFields = {};       // Aktif alan değerleri (misafirde cihazda IndexedDB'de saklanır)
  var pendingDelta = {};    // Üye: sunucuya gönderilmemiş farklar (false / '' silme anlamına gelir)
  var baseValues = {};      // Çatışma denetimi için son sunucu değerleri
  var isRestoring = false;
  var syncInFlight = false;
  var autoSyncTimer = null;

  function getLocalCityId() {
    try {
      var raw = localStorage.getItem(SELECTED_CITY_KEY);
      if (!raw) return '';
      var parsed = JSON.parse(raw);
      return (parsed && parsed.id) ? String(parsed.id) : '';
    } catch (_e) { return ''; }
  }

  function scheduleAutoSync(frame) {
    if (!isAuthenticated) return;
    if (autoSyncTimer) window.clearTimeout(autoSyncTimer);
    autoSyncTimer = window.setTimeout(function () {
      autoSyncTimer = null;
      flushSync(frame);
    }, 2000);
  }

  async function restoreLocationFromAccount(locId, frame) {
    if (!locId) return;
    if (getLocalCityId() === String(locId)) return;
    try {
      var idxRes = await fetch('/ramazan/data/global-2027-index.json');
      var idx = await idxRes.json();
      var label = '';
      var list = idx.c || [];
      outer: for (var ci = 0; ci < list.length; ci++) {
        var states = list[ci].s || [];
        for (var si = 0; si < states.length; si++) {
          var dists = states[si].d || [];
          for (var di = 0; di < dists.length; di++) {
            if (String(dists[di][0]) === String(locId)) {
              label = states[si].n + ' / ' + dists[di][1];
              break outer;
            }
          }
        }
      }
      var cityRes = await fetch('https://media.msklabs.org/prayer/2027/cities/' + encodeURIComponent(locId) + '.json');
      if (!cityRes.ok) return;
      var cityData = await cityRes.json();
      var days = (cityData.days || []).filter(function (row) {
        var d = Array.isArray(row) ? row[0] : (row && row.date);
        return typeof d === 'string' && d >= '2027-02-08' && d <= '2027-03-08';
      });
      if (days.length !== 29) return;
      localStorage.setItem(SELECTED_CITY_KEY, JSON.stringify({
        id: String(locId),
        label: label || String(locId),
        year: '2027 / 1448',
        source: 'Diyanet Namaz Vakitleri Yapısı',
        days: days
      }));
      if (frame && frame.contentWindow) {
        frame.dispatchEvent(new Event('load'));
      }
    } catch (_e) {}
  }

  function setStatusBadge(text) {
    var el = document.getElementById('rmzSyncState');
    if (el) el.textContent = text;
  }

  function toggleGuestNote(show) {
    var note = document.getElementById('guest-note');
    if (note) note.hidden = !show;
    var syncBtn = document.getElementById('rmzSyncNowBtn');
    if (syncBtn) syncBtn.hidden = show;
  }

  // GEMINI_UYELIK.md sözleşmesi — tam durum geri yükleme
  function restoreAgenda(root, fields) {
    if (!root) return;
    isRestoring = true;
    try {
      var list = root.querySelectorAll('input[data-field]');
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        var key = el.dataset.field;
        var has = Object.prototype.hasOwnProperty.call(fields, key);
        if (key && key.indexOf('calendar.') === 0 && !has) continue;
        var val = has ? fields[key] : undefined;
        if (el.type === 'checkbox') el.checked = val === true;
        else el.value = typeof val === 'string' ? val : el.defaultValue;
      }
      root.dispatchEvent(new Event('agenda:restored'));
    } finally {
      isRestoring = false;
    }
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB yok'));
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  async function saveLocal(payload, storeKey) {
    try {
      var db = await openDb();
      return await new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(payload, storeKey || SEASON);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    } catch (_e) {
      setStatusBadge('Yerel kayıt başarısız');
      return false;
    }
  }

  async function loadLocal(storeKey) {
    try {
      var db = await openDb();
      return await new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var req = tx.objectStore(STORE_NAME).get(storeKey || SEASON);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      });
    } catch (_e) {
      return null;
    }
  }

  async function clearLocal(storeKey) {
    try {
      var db = await openDb();
      return await new Promise(function (resolve) {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(storeKey || SEASON);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    } catch (_e) {
      return false;
    }
  }

  function updateBookGuestNote(frame) {
    if (!frame) return;
    var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
    if (!doc) return;
    var el = doc.getElementById('guest-note');
    if (el) el.style.display = 'none';
  }

  function bindFrameInputs(frame) {
    if (!frame) return;
    var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
    if (!doc) return;

    restoreAgenda(doc, memFields);
    updateBookGuestNote(frame);

    if (doc.__rmzSyncBound) return;
    doc.__rmzSyncBound = true;

    doc.addEventListener('input', function (ev) {
      if (isRestoring) return;
      var el = ev.target;
      if (!el || !el.matches || !el.matches('input[data-field]')) return;
      var key = el.dataset.field;
      var val = el.type === 'checkbox' ? Boolean(el.checked) : String(el.value || '');

      if (val === false || val === '') delete memFields[key];
      else memFields[key] = val;

      if (isAuthenticated) {
        if (!Object.prototype.hasOwnProperty.call(baseValues, key)) {
          baseValues[key] = null;
        }
        pendingDelta[key] = (val === false || val === '') ? null : val;
        saveLocal({ revision: accountRevision, fields: memFields, pending: pendingDelta }, SEASON);
        setStatusBadge('Kaydediliyor...');
        scheduleAutoSync(frame);
      } else {
        saveLocal({ fields: memFields, updated_at: Date.now() }, GUEST_STORE_KEY);
        setStatusBadge('Bu cihazda kaydedildi');
      }
    });
  }

  async function checkAndLoadAccount(frame) {
    try {
      var res = await fetch('/api/agenda?season=' + encodeURIComponent(SEASON), {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!res.ok) {
        isAuthenticated = false;
        toggleGuestNote(true);
        var guestLocal = await loadLocal(GUEST_STORE_KEY);
        if (guestLocal && guestLocal.fields) {
          memFields = Object.assign({}, guestLocal.fields);
          if (frame) bindFrameInputs(frame);
        }
        var mLang = (window.location.pathname || '').match(/^\/(ar|de|en|es|fr|id|ms|ru|tr)\//i);
        var l = mLang ? mLang[1].toLowerCase() : ((window.rmzGetLang && window.rmzGetLang()) || 'tr');
        var GUEST_MAP = { ar: 'ضيف', de: 'Gast', en: 'Guest', es: 'Invitado', fr: 'Invité', id: 'Tamu', ms: 'Tetamu', ru: 'Гость', tr: 'Misafir' };
        setStatusBadge(GUEST_MAP[l] || GUEST_MAP.tr);
        return;
      }
      isAuthenticated = true;
      toggleGuestNote(false);
      var data = await res.json();
      var serverFields = data.fields || {};
      accountRevision = Number(data.revision || 0);
      accountLocationId = String(data.location_id || '');
      if (accountLocationId) {
        restoreLocationFromAccount(accountLocationId, frame);
      }

      var guestKeys = Object.keys(memFields);
      if (guestKeys.length > 0 && Object.keys(pendingDelta).length === 0) {
        var mLang2 = (window.location.pathname || '').match(/^\/(ar|de|en|es|fr|id|ms|ru|tr)\//i);
        var l2 = mLang2 ? mLang2[1].toLowerCase() : 'tr';
        var MIGRATE_MSG = {
          ar: 'هل تريد نقل ملاحظات جلسة الضيف إلى حسابك؟',
          de: 'Möchten Sie Ihre Gast-Notizen in Ihr Konto übertragen?',
          en: 'Do you want to transfer your guest session notes to your account?',
          es: '¿Quieres transferir tus notas de invitado a tu cuenta?',
          fr: 'Voulez-vous transférer vos notes d’invité vers votre compte ?',
          id: 'Apakah Anda ingin memindahkan catatan tamu ke akun Anda?',
          ms: 'Adakah anda mahu memindahkan nota tetamu ke akaun anda?',
          ru: 'Перенести заметки гостевой сессии в ваш аккаунт?',
          tr: 'Misafir oturumundaki notlarınızı hesabınıza aktarmak ister misiniz?'
        };
        if (window.confirm(MIGRATE_MSG[l2] || MIGRATE_MSG.tr)) {
          guestKeys.forEach(function (k) {
            baseValues[k] = Object.prototype.hasOwnProperty.call(serverFields, k) ? serverFields[k] : null;
            pendingDelta[k] = memFields[k];
            serverFields[k] = memFields[k];
          });
        }
      }

      var local = await loadLocal();
      if (local && local.pending && Object.keys(local.pending).length > 0) {
        pendingDelta = Object.assign({}, local.pending, pendingDelta);
      }

      memFields = Object.assign({}, serverFields, pendingDelta);
      Object.keys(memFields).forEach(function (k) {
        if (memFields[k] === null) delete memFields[k];
      });
      baseValues = Object.assign({}, serverFields);
      if (frame) bindFrameInputs(frame);
      setStatusBadge(data.username || (Object.keys(pendingDelta).length > 0 ? 'Bekleyen değişiklik' : 'Üye'));
    } catch (_e) {
      setStatusBadge('Çevrimdışı');
    }
  }

  async function flushSync(frame) {
    if (!isAuthenticated || syncInFlight || Object.keys(pendingDelta).length === 0) return;
    if (!navigator.onLine) {
      setStatusBadge('Çevrimdışı (yerelde bekliyor)');
      return;
    }
    syncInFlight = true;
    setStatusBadge('Eşitleniyor...');
    var deltaCopy = Object.assign({}, pendingDelta);
    var opId = 'op_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    var effectiveLocId = getLocalCityId() || accountLocationId || '';
    try {
      var res = await fetch('/api/agenda', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          season: SEASON,
          revision: accountRevision,
          location_id: effectiveLocId,
          client_op_id: opId,
          fields: deltaCopy,
          base_values: baseValues,
        }),
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.status === 409) {
        setStatusBadge('Çatışma algılandı (' + ((data.conflicts && data.conflicts.length) || 0) + ' alan)');
        return;
      }
      if (!res.ok) {
        setStatusBadge(data.error || 'Eşitleme hatası');
        return;
      }
      accountRevision = Number(data.revision || accountRevision + 1);
      Object.keys(deltaCopy).forEach(function (k) {
        if (pendingDelta[k] === deltaCopy[k]) delete pendingDelta[k];
        baseValues[k] = deltaCopy[k];
      });
      await saveLocal({ revision: accountRevision, fields: memFields, pending: pendingDelta });
      setStatusBadge('Eşitlendi (rev ' + accountRevision + ')');
      if (frame) bindFrameInputs(frame);
    } catch (_e) {
      setStatusBadge('Çevrimdışı (yerelde bekliyor)');
    } finally {
      syncInFlight = false;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var frame = document.getElementById('rmzReaderFrame');
    if (!frame) return;

    frame.addEventListener('load', function () {
      bindFrameInputs(frame);
    });

    var syncBtn = document.getElementById('rmzSyncNowBtn');
    if (syncBtn) syncBtn.addEventListener('click', function () {
      if (autoSyncTimer) { window.clearTimeout(autoSyncTimer); autoSyncTimer = null; }
      flushSync(frame);
    });

    var clearBtn = document.getElementById('rmzClearLocalBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', async function () {
        if (!window.confirm('Bu cihazda kayıtlı tüm not ve işaretler temizlenecek. Onaylıyor musunuz?')) return;
        memFields = {};
        pendingDelta = {};
        await clearLocal(GUEST_STORE_KEY);
        if (isAuthenticated) await clearLocal(SEASON);
        bindFrameInputs(frame);
        setStatusBadge('Bu cihazdaki notlar temizlendi');
      });
    }

    checkAndLoadAccount(frame);
    window.addEventListener('pageshow', function () { checkAndLoadAccount(frame); });
    window.addEventListener('pagehide', function () {
      // Kural: Kapanışta sunucuya ağ isteği atılmaz. Misafir verisi cihazda (IndexedDB) korunur.
    });
  });

  window.rmzRestoreAgenda = restoreAgenda;
})();

// MSK Labs — Ortak Sosyal Medya Paylaşım Bileşeni (9 Dil, Kişisel veri içermez)
(function () {
  var COPIED_TEXT = {
    ar: 'تم نسخ الرابط',
    de: 'Link kopiert',
    en: 'Link copied',
    es: 'Enlace copiado',
    fr: 'Lien copié',
    id: 'Tautan disalin',
    ms: 'Pautan disalin',
    ru: 'Ссылка скопирована',
    tr: 'Bağlantı kopyalandı',
  };

  function getLang() {
    var htmlLang = (document.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (COPIED_TEXT[htmlLang]) return htmlLang;
    var seg = (window.location.pathname.split('/')[1] || '').toLowerCase();
    return COPIED_TEXT[seg] ? seg : 'tr';
  }

  function getShareUrl() {
    var url = new URL(window.location.href);
    var safe = new URL(url.origin + url.pathname);
    var city = url.searchParams.get('city');
    if (city && /^\d+$/.test(city)) safe.searchParams.set('city', city);
    return safe.toString();
  }

  function getShareTitle() {
    var og = document.querySelector('meta[property="og:title"]');
    if (og && og.content && og.content.trim()) return og.content.trim();
    return (document.title || 'MSK Labs').trim();
  }

  function showStatus(el, msg) {
    if (!el) return;
    el.textContent = msg;
    window.setTimeout(function () {
      if (el.textContent === msg) el.textContent = '';
    }, 2800);
  }

  function copyFallback(link, statusEl, msg) {
    try {
      var ta = document.createElement('textarea');
      ta.value = link;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) { showStatus(statusEl, msg); return; }
    } catch (_e) {}
    window.prompt('', link);
  }

  function bindGroup(root) {
    if (!root || root.dataset.shareBound === '1') return;
    root.dataset.shareBound = '1';

    var waBtn = root.querySelector('[data-share="wa"], #rmzShareWa');
    var xBtn = root.querySelector('[data-share="x"], #rmzShareX');
    var tgBtn = root.querySelector('[data-share="tg"], #rmzShareTg');
    var copyBtn = root.querySelector('[data-share="copy"], #rmzShareCopy');
    var nativeBtn = root.querySelector('[data-share="native"], #rmzShareNative');
    var statusEl = root.querySelector('[data-share-status], #rmzShareStatus');

    function syncLinks() {
      var u = encodeURIComponent(getShareUrl());
      var t = encodeURIComponent(getShareTitle());
      if (waBtn) waBtn.href = 'https://wa.me/?text=' + t + '%20' + u;
      if (xBtn) xBtn.href = 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u;
      if (tgBtn) tgBtn.href = 'https://t.me/share/url?url=' + u + '&text=' + t;
    }

    syncLinks();
    document.addEventListener('rmz:langchange', syncLinks);
    document.addEventListener('rmz:citychange', syncLinks);

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var link = getShareUrl();
        var msg = COPIED_TEXT[getLang()] || COPIED_TEXT.tr;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link)
            .then(function () { showStatus(statusEl, msg); })
            .catch(function () { copyFallback(link, statusEl, msg); });
        } else {
          copyFallback(link, statusEl, msg);
        }
      });
    }

    if (nativeBtn) {
      if (navigator.share) {
        nativeBtn.hidden = false;
        nativeBtn.addEventListener('click', function () {
          navigator.share({ title: getShareTitle(), url: getShareUrl() }).catch(function () {});
        });
      } else {
        nativeBtn.hidden = true;
      }
    }
  }

  function init() {
    var groups = document.querySelectorAll('.msk-share-icons, .rmz-share-icons');
    for (var i = 0; i < groups.length; i++) bindGroup(groups[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

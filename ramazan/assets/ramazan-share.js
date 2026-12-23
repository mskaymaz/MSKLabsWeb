// Ramazan Ajandası — Sosyal Medya Paylaşım (Kişisel veri içermez)
(function () {
  function getShareUrl() {
    var url = new URL(window.location.href);
    var safe = new URL(url.origin + url.pathname);
    var lang = url.searchParams.get('lang');
    var city = url.searchParams.get('city');
    if (lang && ['tr', 'en', 'ar'].indexOf(lang) !== -1) safe.searchParams.set('lang', lang);
    if (city && /^\d+$/.test(city)) safe.searchParams.set('city', city);
    return safe.toString();
  }

  function getShareTitle() {
    var lang = (window.rmzGetLang && window.rmzGetLang()) || 'tr';
    if (lang === 'en') return 'Ramadan Journal 2027 — MSK Labs';
    if (lang === 'ar') return 'مفكرة رمضان 2027 — MSK Labs';
    return 'Ramazan Ajandası 2027 — MSK Labs';
  }

  function showStatus(msg) {
    var el = document.getElementById('rmzShareStatus');
    if (!el) return;
    el.textContent = msg;
    window.setTimeout(function () {
      if (el.textContent === msg) el.textContent = '';
    }, 2800);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var copyBtn = document.getElementById('rmzShareCopy');
    var nativeBtn = document.getElementById('rmzShareNative');
    var waBtn = document.getElementById('rmzShareWa');
    var xBtn = document.getElementById('rmzShareX');
    var tgBtn = document.getElementById('rmzShareTg');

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
        var lang = (window.rmzGetLang && window.rmzGetLang()) || 'tr';
        var okMsg = lang === 'en' ? 'Link copied' : (lang === 'ar' ? 'تم نسخ الرابط' : 'Bağlantı kopyalandı');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).then(function () { showStatus(okMsg); }).catch(function () {});
        } else {
          window.prompt('', link);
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
  });
})();

/* Yalnızca manuel dil seçiminde msk_lang çerezini kaydeder (içerik/metin basmaz). */
(function () {
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[data-msk-lang]') : null;
    if (link) {
      var lang = link.getAttribute('data-msk-lang');
      if (lang) {
        document.cookie = 'msk_lang=' + encodeURIComponent(lang) + '; path=/; max-age=31536000; SameSite=Lax';
      }
    }
    var dd = document.querySelectorAll('details.msk-lang-dd[open]');
    for (var i = 0; i < dd.length; i++) {
      if (!dd[i].contains(e.target)) dd[i].removeAttribute('open');
    }
  });
})();

// MSK Labs — Ramazan Ajandası Sosyal Medya Paylaşım (9 Dil, ortak share.js ile uyumlu)
(function () {
  if (window.__mskShareLoaded) return;
  window.__mskShareLoaded = true;
  if (!document.querySelector('link[href*="/assets/css/share.css"]')) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = '/assets/css/share.css?v=3';
    document.head.appendChild(l);
  }
  var s = document.createElement('script');
  s.src = '/assets/js/share.js?v=2';
  s.defer = true;
  document.head.appendChild(s);
})();

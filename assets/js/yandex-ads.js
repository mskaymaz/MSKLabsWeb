/**
 * MSK Labs - Yandex Advertising Network (RTB) Loader
 * - Sol Dikey  : R-A-20739662-1 (desktop >= 1250px)
 * - Sag Dikey  : R-A-20739662-2 (desktop >= 1250px)
 * - Alt Yatay  : R-A-20739662-3 (footer ustu)
 * - Orta Yatay : R-A-20739662-4 ([data-yandex-slot="middle"] varsa)
 * Not: hesap.html ve baski/PDF sayfalari (kitap/*.html) haric tutulur.
 * Cerez rizasi: msk_cookie_consent (marketing === true) ve msk_cookie_consent_updated dinlenir.
 */
(function () {
  'use strict';

  var path = (window.location.pathname || '').toLowerCase();
  if (path.indexOf('/ramazan/kitap/') !== -1 || path.indexOf('/ramazan/hesap') !== -1) {
    return;
  }

  var BLOCKS = {
    left: 'R-A-20739662-1',
    right: 'R-A-20739662-2',
    bottom: 'R-A-20739662-3',
    middle: 'R-A-20739662-4'
  };

  var LABELS = {
    ar: 'إعلان',
    de: 'Anzeige',
    en: 'Sponsored',
    es: 'Patrocinado',
    fr: 'Sponsorisé',
    id: 'Bersponsor',
    ms: 'Ditaja',
    ru: 'Реклама',
    tr: 'Sponsorlu'
  };

  var CONSENT_KEY = 'msk_cookie_consent';
  var mounted = false;

  function getActiveLang() {
    var htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase().split('-')[0];
    if (LABELS[htmlLang]) return htmlLang;
    var seg = (path.split('/')[1] || '').toLowerCase();
    return LABELS[seg] ? seg : 'tr';
  }

  function isDarkTheme() {
    var root = document.documentElement;
    var theme = (root.getAttribute('data-theme') || '').toLowerCase();
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    if (root.classList.contains('dark') || (document.body && document.body.classList.contains('dark'))) return true;
    return false;
  }

  function hasMarketingConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      return !!(parsed && parsed.marketing === true);
    } catch (_) {
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById('msk-yandex-ads-style')) return;
    var style = document.createElement('style');
    style.id = 'msk-yandex-ads-style';
    style.textContent = [
      '.msk-ya-rail{display:none;position:fixed;top:160px;width:160px;min-height:480px;max-height:calc(100vh - 176px);z-index:20;overflow:hidden}',
      '.msk-ya-rail-left{right:calc(50% + 465px)}',
      '.msk-ya-rail-right{left:calc(50% + 465px)}',
      '.msk-ya-bottom{width:100%;max-width:994px;min-height:90px;max-height:90px;margin:28px auto 16px;padding:0 12px;text-align:center;box-sizing:border-box;overflow:hidden}',
      '.msk-ya-middle{width:100%;max-width:728px;min-height:90px;margin:24px auto;padding:0 12px;text-align:center;box-sizing:border-box}',
      '.msk-ya-hidden{display:none!important}',
      '@media (min-width:1250px){.msk-ya-rail{display:block}}',
      '@media print{.msk-ya-rail,.msk-ya-bottom,.msk-ya-middle{display:none!important}}'
    ].join('');
    document.head.appendChild(style);
  }

  function loadContextScript() {
    window.yaContextCb = window.yaContextCb || [];
    if (document.querySelector('script[src*="yandex.ru/ads/system/context.js"]')) return;
    var s = document.createElement('script');
    s.src = 'https://yandex.ru/ads/system/context.js';
    s.async = true;
    document.head.appendChild(s);
  }

  function renderBlock(blockId, containerId) {
    var dark = isDarkTheme();
    window.yaContextCb.push(function () {
      if (!window.Ya || !window.Ya.Context || !window.Ya.Context.AdvManager) return;
      var opts = { blockId: blockId, renderTo: containerId };
      if (dark) opts.darkTheme = true;
      window.Ya.Context.AdvManager.render(opts);
    });
  }

  function positionRails() {
    var header = document.querySelector('header.site-header-sticky, header');
    var headerH = header ? Math.ceil(header.getBoundingClientRect().height) : 130;
    var topPx = headerH + 30;
    var rails = document.querySelectorAll('.msk-ya-rail');
    for (var i = 0; i < rails.length; i++) {
      rails[i].style.top = topPx + 'px';
      rails[i].style.maxHeight = 'calc(100vh - ' + (topPx + 16) + 'px)';
    }
  }

  function setHidden(hidden) {
    var nodes = document.querySelectorAll('.msk-ya-rail,.msk-ya-bottom,.msk-ya-middle');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle('msk-ya-hidden', hidden);
    }
  }

  function mount() {
    if (mounted) {
      setHidden(false);
      return;
    }
    mounted = true;
    var label = LABELS[getActiveLang()];

    injectStyles();
    loadContextScript();

    // Yan dikey reklamlar (900px orta panel + bosluk + 160px reklam = 1250px)
    if (window.matchMedia && window.matchMedia('(min-width: 1250px)').matches) {
      var leftWrap = document.createElement('aside');
      leftWrap.className = 'msk-ya-rail msk-ya-rail-left';
      leftWrap.setAttribute('aria-label', label);
      leftWrap.innerHTML = '<div id="yandex_rtb_' + BLOCKS.left + '"></div>';
      document.body.appendChild(leftWrap);
      renderBlock(BLOCKS.left, 'yandex_rtb_' + BLOCKS.left);

      var rightWrap = document.createElement('aside');
      rightWrap.className = 'msk-ya-rail msk-ya-rail-right';
      rightWrap.setAttribute('aria-label', label);
      rightWrap.innerHTML = '<div id="yandex_rtb_' + BLOCKS.right + '"></div>';
      document.body.appendChild(rightWrap);
      renderBlock(BLOCKS.right, 'yandex_rtb_' + BLOCKS.right);

      positionRails();
      window.addEventListener('resize', positionRails);
      window.addEventListener('load', positionRails);
    }

    // Alt yatay reklam (footer ustu)
    var bottomWrap = document.createElement('div');
    bottomWrap.className = 'msk-ya-bottom';
    bottomWrap.setAttribute('aria-label', label);
    bottomWrap.innerHTML = '<div id="yandex_rtb_' + BLOCKS.bottom + '"></div>';
    var footer = document.querySelector('footer');
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(bottomWrap, footer);
    } else {
      document.body.appendChild(bottomWrap);
    }
    renderBlock(BLOCKS.bottom, 'yandex_rtb_' + BLOCKS.bottom);

    // Orta yatay reklam (yalnizca acik yuva varsa: [data-yandex-slot="middle"])
    var middleSlot = document.querySelector('[data-yandex-slot="middle"]');
    if (middleSlot) {
      middleSlot.className = (middleSlot.className ? middleSlot.className + ' ' : '') + 'msk-ya-middle';
      middleSlot.setAttribute('aria-label', label);
      middleSlot.innerHTML = '<div id="yandex_rtb_' + BLOCKS.middle + '"></div>';
      renderBlock(BLOCKS.middle, 'yandex_rtb_' + BLOCKS.middle);
    }
  }

  function evaluateConsent() {
    if (hasMarketingConsent()) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
      } else {
        mount();
      }
    } else if (mounted) {
      setHidden(true);
    }
  }

  window.addEventListener('msk_cookie_consent_updated', function (ev) {
    var allowed = ev && ev.detail && ev.detail.marketing === true;
    if (allowed) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
      } else {
        mount();
      }
    } else if (mounted) {
      setHidden(true);
    }
  });

  evaluateConsent();
})();

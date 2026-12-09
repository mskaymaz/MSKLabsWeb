/**
 * Google Analytics 4 (GA4) + Google Consent Mode v2 + Event Tracker
 * Ölçüm Kimliği: G-WZES84LTL3
 * Tüm sayfalarda tek merkezden onay varsayılanlarını uygular ve GA4'ü başlatır.
 */
(function() {
  var GA_ID = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.gaMeasurementId) || 'G-WZES84LTL3';
  var CONSENT_KEY = 'msk_cookie_consent';

  function readSavedConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function buildConsentPayload(consentObj) {
    var analyticsGranted = !!(consentObj && consentObj.analytics === true);
    var marketingGranted = !!(consentObj && consentObj.marketing === true);
    return {
      analytics_storage: analyticsGranted ? 'granted' : 'denied',
      ad_storage: marketingGranted ? 'granted' : 'denied',
      ad_user_data: marketingGranted ? 'granted' : 'denied',
      ad_personalization: marketingGranted ? 'granted' : 'denied'
    };
  }

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function() { window.dataLayer.push(arguments); };
    }

    if (!window.__ga4_initialized) {
      window.__ga4_initialized = true;
      var saved = readSavedConsent();
      var defaultPayload = buildConsentPayload(saved);
      if (!saved) {
        defaultPayload.wait_for_update = 500;
      }
      window.gtag('consent', 'default', defaultPayload);
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true });

      if (!document.querySelector('script[src*="googletagmanager.com/gtag/js?id="]')) {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
        document.head.appendChild(s);
      }
    }

    window.addEventListener('msk_cookie_consent_updated', function(e) {
      var detail = e && e.detail ? e.detail : readSavedConsent();
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', buildConsentPayload(detail));
      }
    });
  }
})();

/**
 * MSK Labs - Lightweight Web Analytics & Event Tracker
 */
(function() {
  const STORAGE_KEY = 'msklabs_analytics_v1';

  function getTodayKey() {
    return new Date().toISOString().split('T')[0];
  }

  function getStats() {
    let data = {};
    try {
      data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch(e) {}
    return data;
  }

  function saveStats(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch(e) {}
  }

  function isAnalyticsConsented() {
    try {
      var raw = localStorage.getItem('msk_cookie_consent');
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      return !!(parsed && parsed.analytics === true);
    } catch(_) {
      return false;
    }
  }

  function trackPageView(isSpaTransition) {
    // Initial page_view is sent by gtag('config', GA_ID). Only manual SPA transitions emit page_view.
    if (isSpaTransition && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_location: window.location.origin + window.location.pathname,
        page_title: document.title,
        page_path: window.location.pathname
      });
    }

    if (isSpaTransition) {
      bindBlogReadObserver(window.location.pathname || '');
    }

    if (!isAnalyticsConsented()) return;

    const data = getStats();
    const today = getTodayKey();
    if (!data[today]) {
      data[today] = { views: 0, unique: 0, downloads: 0, tickets: 0, apps: {} };
    }
    data[today].views = (data[today].views || 0) + 1;

    if (!sessionStorage.getItem('msklabs_session_tracked')) {
      data[today].unique = (data[today].unique || 0) + 1;
      sessionStorage.setItem('msklabs_session_tracked', '1');
    }

    saveStats(data);
  }

  function trackEvent(eventName, appId, extraParams) {
    if (typeof window.gtag === 'function') {
      var payload = {
        app_id: appId || 'web',
        page_path: window.location.pathname,
        page_title: document.title
      };
      if (extraParams && typeof extraParams === 'object') {
        Object.keys(extraParams).forEach(function(k) {
          if (k !== 'email' && k !== 'name' && k !== 'message') {
            payload[k] = extraParams[k];
          }
        });
      }
      window.gtag('event', eventName, payload);
    }

    if (!isAnalyticsConsented()) return;

    const data = getStats();
    const today = getTodayKey();
    if (!data[today]) {
      data[today] = { views: 0, unique: 0, downloads: 0, tickets: 0, apps: {} };
    }

    if (eventName === 'download_click' || eventName === 'download') {
      data[today].downloads = (data[today].downloads || 0) + 1;
      if (appId) {
        data[today].apps[appId] = (data[today].apps[appId] || 0) + 1;
      }
    } else if (eventName === 'ticket') {
      data[today].tickets = (data[today].tickets || 0) + 1;
    }

    saveStats(data);
  }

  var blogReadObserver = null;
  var completedReadPaths = {};

  function isBlogArticlePath(p) {
    return /^\/(?:(?:en|ar)\/)?blog\/.+/i.test(p) && !/^\/(?:(?:en|ar)\/)?blog\/(?:index\.html)?$/i.test(p);
  }

  function bindBlogReadObserver(rawPath) {
    if (blogReadObserver) {
      blogReadObserver.disconnect();
      blogReadObserver = null;
    }
    var path = rawPath || window.location.pathname || '';
    if (!isBlogArticlePath(path) || completedReadPaths[path]) return;

    var targetEl = document.getElementById('postPrevNextBox') || document.querySelector('.blog-post-content') || document.getElementById('readContent');
    if (targetEl && 'IntersectionObserver' in window) {
      blogReadObserver = new IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting && !completedReadPaths[path]) {
            completedReadPaths[path] = true;
            trackEvent('blog_read_complete', 'blog', { article_path: path });
            if (blogReadObserver) {
              blogReadObserver.disconnect();
              blogReadObserver = null;
            }
            break;
          }
        }
      }, { threshold: 0.25 });
      blogReadObserver.observe(targetEl);
    }
  }

  function bindInteractionTracking() {
    // 1. Blog yazısı sonuna ulaşma ölçümü (TR/EN/AR ve SPA geçişleri dahil)
    bindBlogReadObserver(window.location.pathname || '');

    // 2. Uygulama sayfası geçişi ve indirme bağlantısı tıklamaları
    document.addEventListener('click', function(e) {
      var anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!anchor) return;
      var href = anchor.getAttribute('href') || '';
      if (!href || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
      var currentPath = window.location.pathname || '';

      var isDownloadLink =
        href.indexOf('play.google.com/store/apps') !== -1 ||
        href.indexOf('/dl/') !== -1 ||
        /\.(apk|exe|msi|zip)(\?|$)/i.test(href) ||
        anchor.hasAttribute('download');

      if (isDownloadLink) {
        var slugMatch = href.match(/\/dl\/([^\/?#]+)|id=org\.msklabs\.([^&]+)|\/apps\/([^\/?#]+)/i);
        var appId = (slugMatch && (slugMatch[1] || slugMatch[2] || slugMatch[3])) || currentPath.split('/').pop().replace('.html', '') || 'app';
        trackEvent('download_click', appId, { link_domain: anchor.hostname || window.location.hostname });
        return;
      }

      if (href.indexOf('/apps/') !== -1 && href !== currentPath) {
        var targetApp = href.split('/').pop().replace('.html', '') || 'apps';
        trackEvent('app_page_click', targetApp, { target_path: href.split('?')[0] });
      }
    });
  }

  const ARCHIVE_KEY = 'msklabs_analytics_archive_v1';

  function getArchive() {
    let archive = [];
    try {
      archive = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || '[]');
    } catch(e) {}
    return archive;
  }

  function resetStatsWithArchive(summaryMetrics) {
    const currentStats = getStats();
    const now = new Date();
    const dateStr = now.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const archiveItem = {
      id: Date.now(),
      timestamp: dateStr,
      summary: summaryMetrics || {},
      raw: currentStats
    };
    const archive = getArchive();
    archive.unshift(archiveItem);
    try {
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive));
      localStorage.removeItem(STORAGE_KEY);
    } catch(e) {}
    return archiveItem;
  }

  function clearArchive() {
    try {
      localStorage.removeItem(ARCHIVE_KEY);
    } catch(e) {}
  }

  window.MSK_Analytics = {
    trackPageView: trackPageView,
    trackEvent: trackEvent,
    isAnalyticsConsented: isAnalyticsConsented,
    getStats: getStats,
    getArchive: getArchive,
    resetStatsWithArchive: resetStatsWithArchive,
    clearArchive: clearArchive
  };

  trackPageView();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindInteractionTracking);
  } else {
    bindInteractionTracking();
  }
})();

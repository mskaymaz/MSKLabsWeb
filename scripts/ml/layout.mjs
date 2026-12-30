import {
  LANGS, SITE_URL, NO_YANDEX, NO_ADSENSE, NO_ANALYTICS, NO_SEO_META,
  pageUrlPath, neutralXDefaultPath,
} from './config.mjs';
import { escapeHtml } from './md.mjs';

export function buildHreflangTags(pageKey) {
  const lines = LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l}" href="${SITE_URL}${pageUrlPath(l, pageKey)}">`,
  );
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${neutralXDefaultPath(pageKey)}">`);
  return lines.join('\n');
}

export function buildLangSwitcher(activeLang, pageKey, ui) {
  const cur = ui[activeLang];
  const links = LANGS.map((l) => {
    const item = ui[l];
    const href = pageUrlPath(l, pageKey);
    const current = l === activeLang ? ' aria-current="true"' : '';
    return `<a href="${href}" data-msk-lang="${l}" hreflang="${l}" lang="${l}"${current}><span>${escapeHtml(item.name)}</span><span class="code">${item.code}</span></a>`;
  }).join('');
  return `<details class="msk-lang-dd" aria-label="${escapeHtml(cur.ui.langLabel)}">
          <summary title="${escapeHtml(cur.ui.langLabel)}">${cur.code} ▾</summary>
          <div class="msk-lang-dd-list">${links}</div>
        </details>`;
}

export function buildHead({ lang, pageKey, title, description, ui, extraCss = [], ogImage = `${SITE_URL}/img/MSKLabsLogo.svg`, ogType = 'website', jsonLd = null }) {
  const canonical = `${SITE_URL}${pageUrlPath(lang, pageKey)}`;
  const includeYandex = !NO_YANDEX.has(pageKey);
  const includeAdsense = !NO_ADSENSE.has(pageKey);
  const includeAnalytics = !NO_ANALYTICS.has(pageKey);
  const includeSeo = !NO_SEO_META.has(pageKey);
  const cssLinks = ['/assets/css/global.css?v=57', '/assets/css/lang-switcher.css?v=1', ...extraCss]
    .map((href) => `  <link rel="stylesheet" href="${href}">`)
    .join('\n');

  const seoBlock = includeSeo ? `  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${ogImage}">
${jsonLd ? `  <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>\n` : ''}` : '';

  const adsBlock = [
    includeAnalytics ? `  <script src="/assets/js/analytics.js"></script>` : '',
    includeAdsense ? `  <meta name="google-adsense-account" content="ca-pub-2352990136419931">\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2352990136419931" crossorigin="anonymous"></script>` : '',
    includeYandex ? `  <script src="/assets/js/yandex-ads.js?v=5" defer></script>` : '',
  ].filter(Boolean).join('\n');

  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <script>!function(){var t=localStorage.getItem("user_theme")||(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");"dark"===t&&document.documentElement.setAttribute("data-theme","dark")}()</script>
  <link rel="canonical" href="${canonical}">
${buildHreflangTags(pageKey)}
${seoBlock}  <link rel="icon" type="image/png" href="/img/favicon-96x96.png" sizes="96x96">
  <link rel="shortcut icon" href="/img/favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
${cssLinks}
  <script src="/assets/js/lang-cookie.js?v=1" defer></script>
${adsBlock}
</head>`;
}

export function buildHeader({ lang, pageKey, sectionLabel, activeNav, ui }) {
  const t = ui[lang];
  const n = t.nav;
  const cls = (k) => (activeNav === k ? ' class="active-nav-link"' : '');
  const navItems = [
    ['home', `/${lang}/`, n.home, '🏠'],
    ['ramazan', `/${lang}/ramazan/`, n.ramazan, '🌙'],
    ['blog', `/${lang}/blog/`, n.blog, '✍️'],
    ['apps', `/${lang}/apps.html`, n.apps, '📱'],
    ['about', `/${lang}/about.html`, n.about, 'ℹ️'],
    ['destek', `/${lang}/destek.html`, n.support, '🎫'],
    ['contact', `/${lang}/contact.html`, n.contact, '📞'],
  ];
  const deskNav = navItems.map(([k, href, label]) => `<a href="${href}"${cls(k)}>${escapeHtml(label)}</a>`).join('\n        <span class="nav-divider">|</span>\n        ');
  const mobNav = navItems.map(([k, href, label, icon]) => `<a href="${href}"${cls(k)}>${icon} ${escapeHtml(label)}</a>`).join('\n    ');

  return `<header class="site-header-sticky" data-static="true">
  <div class="header-sticky-container">
    <div class="header-top-row">
      <div class="header-page-title" id="stickyHeaderTitle"><span>${escapeHtml(sectionLabel)}</span></div>
      <div class="header-logo-center">
        <a href="/${lang}/" title="MSK Labs">
          <img src="/img/MSKLabsLogo.svg" alt="MSK Labs Logo" class="header-logo-img logo-light">
          <img src="/img/MSKLabsType_white.svg" alt="MSK Labs Logo" class="header-logo-img logo-dark">
        </a>
      </div>
      <div class="header-actions-right">
        <div class="lang-switcher" style="display:inline-flex;align-items:center;">
          ${buildLangSwitcher(lang, pageKey, ui)}
          <button id="themeToggleBtn" class="theme-toggle-btn" onclick="toggleTheme()" title="${escapeHtml(t.ui.theme)}">🌙</button>
        </div>
        <div class="header-action-toggles">
          <button type="button" class="hamburger-toggle-btn" id="hamburgerToggleBtn" aria-label="${escapeHtml(t.ui.menu)}" onclick="toggleMobileMenu()">☰</button>
        </div>
      </div>
    </div>
    <div class="header-nav-row" style="position:relative;display:flex;align-items:center;justify-content:center;width:100%;">
      <nav class="top-main-nav" style="width:100%;text-align:center;">
        ${deskNav}
      </nav>
    </div>
  </div>
  <div class="mobile-drawer-menu" id="mobileDrawerMenu">
    ${mobNav}
  </div>
</header>`;
}

export function buildFooter({ lang, ui }) {
  const n = ui[lang].nav;
  const row1 = [
    [`/${lang}/`, n.home],
    [`/${lang}/ramazan/`, n.ramazan],
    [`/${lang}/blog/`, n.blog],
    [`/${lang}/apps.html`, n.apps],
    [`/${lang}/about.html`, n.about],
    [`/${lang}/bizkimiz.html`, n.bizkimiz],
    [`/${lang}/contact.html`, n.contact],
  ].map(([h, l]) => `<a href="${h}" style="color:#475569;text-decoration:none;margin:0 0.35rem;">${escapeHtml(l)}</a>`).join(' | ');
  const row2 = [
    [`/${lang}/vitrin.html`, n.showcase],
    [`/${lang}/destek.html`, n.support],
    [`/${lang}/faq.html`, n.faq],
    [`/${lang}/privacy.html`, n.privacy],
    [`/${lang}/cookies.html`, n.cookies],
    [`/${lang}/kvkk.html`, n.kvkk],
    [`/${lang}/terms.html`, n.terms],
  ].map(([h, l]) => `<a href="${h}" style="color:#64748b;text-decoration:none;margin:0 0.35rem;">${escapeHtml(l)}</a>`).join(' | ');

  return `<footer class="site-footer" id="site-footer" data-static="true" style="text-align:center;padding:1.5rem 1rem;border-top:1px solid #cbd5e1;margin-top:2.5rem;">
  <div class="footer-links-row1" style="margin-bottom:0.4rem;font-weight:600;">${row1}</div>
  <div class="footer-links-row2" style="margin-bottom:0.75rem;font-weight:500;font-size:0.8rem;">${row2}</div>
  <p class="copyright-line" style="margin:0;font-size:0.85rem;color:#64748b;">${escapeHtml(ui[lang].ui.copyright)}</p>
</footer>
<script>
function toggleTheme(){var r=document.documentElement,n=r.getAttribute('data-theme')==='dark'?'light':'dark';n==='dark'?r.setAttribute('data-theme','dark'):r.removeAttribute('data-theme');localStorage.setItem('user_theme',n);}
function toggleMobileMenu(){var d=document.getElementById('mobileDrawerMenu'),b=document.getElementById('hamburgerToggleBtn');if(!d)return;d.classList.toggle('is-active');if(b)b.textContent=d.classList.contains('is-active')?'✕':'☰';}
</script>`;
}

export function buildSeriesBox({ lang, currentPost, allPostsMeta, ui }) {
  if (!currentPost.seriesId) return '';
  const items = allPostsMeta
    .filter((p) => p.seriesId === currentPost.seriesId)
    .sort((a, b) => a.seriesOrder - b.seriesOrder);
  const rows = items.map((p) => {
    const active = p.slug === currentPost.slug ? ' style="font-weight:800;color:var(--primary-color,#0284c7);"' : '';
    return `<li><a href="/${lang}/blog/${p.slug}.html"${active}>${escapeHtml(p.title)}</a></li>`;
  }).join('\n    ');
  return `<aside id="postSeriesBox" class="blog-series-box" style="margin-top:2rem;padding:1.1rem 1.25rem;border:1px solid var(--border-color,#cbd5e1);border-radius:12px;background:var(--bg-surface,#f8fafc);">
  <h3 style="margin:0 0 0.6rem;font-size:1rem;">${escapeHtml(ui[lang].blog.series)}</h3>
  <ol style="margin:0;padding-inline-start:1.25rem;display:flex;flex-direction:column;gap:0.35rem;">
    ${rows}
  </ol>
</aside>`;
}

export function buildPrevNextBox({ lang, index, allPostsMeta, ui }) {
  const prev = index > 0 ? allPostsMeta[index - 1] : null;
  const next = index < allPostsMeta.length - 1 ? allPostsMeta[index + 1] : null;
  const t = ui[lang].blog;
  const card = (label, post) => post
    ? `<a href="/${lang}/blog/${post.slug}.html" style="flex:1;padding:0.9rem 1rem;border:1px solid var(--border-color,#cbd5e1);border-radius:10px;text-decoration:none;color:inherit;background:var(--bg-surface,#fff);"><div style="font-size:0.75rem;opacity:0.7;margin-bottom:0.25rem;">${escapeHtml(label)}</div><div style="font-weight:700;">${escapeHtml(post.title)}</div></a>`
    : `<div style="flex:1;"></div>`;
  return `<nav id="postPrevNextBox" style="margin-top:1.5rem;display:flex;gap:1rem;flex-wrap:wrap;">
  ${card(`← ${t.prev}`, prev)}
  ${card(`${t.next} →`, next)}
</nav>`;
}

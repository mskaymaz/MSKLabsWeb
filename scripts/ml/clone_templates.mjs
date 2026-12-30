import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, SITE_URL, KURUMSAL_PAGES, APP_PAGES, BLOG_POSTS, RAMAZAN_PAGES, LANGS } from './config.mjs';
import { buildHreflangTags, buildLangSwitcher } from './layout.mjs';

const ui = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'i18n', 'ui.json'), 'utf8'));

function rewriteInternalLinks(html, lang) {
  return html
    .replace(/href="\/"/g, `href="/${lang}/"`)
    .replace(/href="\/ramazan\/"/g, `href="/${lang}/ramazan/"`)
    .replace(/href="\/ramazan\/(imsakiye|indir|nasil-kullanilir|hesap)\.html"/g, (_m, s) => `href="/${lang}/ramazan/${s}.html"`)
    .replace(/href="\/ramazan\/kitap\/[a-z]+\.html([^"]*)"/g, (_m, q) => `href="/${lang}/ramazan/kitap/${q}"`)
    .replace(/src="\/ramazan\/kitap\/[a-z]+\.html"/g, `src="/${lang}/ramazan/kitap/"`)
    .replace(/href="\/blog\/"/g, `href="/${lang}/blog/"`)
    .replace(/href="\/blog\/([a-z0-9-]+)"/g, (_m, slug) => `href="/${lang}/blog/${slug}.html"`)
    .replace(/href="\/apps"/g, `href="/${lang}/apps.html"`)
    .replace(/href="\/apps\/([a-z0-9_-]+)"/g, (_m, slug) => `href="/${lang}/apps/${slug}.html"`)
    .replace(/href="\/(about|bizkimiz|contact|destek|vitrin|faq|privacy|cookies|kvkk|terms|status)"/g, (_m, p) => `href="/${lang}/${p}.html"`);
}

function injectLangChrome(html, lang, pageKey) {
  const t = ui[lang];
  let out = html;

  out = out.replace(/<html lang="tr">/, `<html lang="${t.htmlLang}" dir="${t.dir}">`);
  out = out.replace(/<body class="lang-tr">/, `<body class="lang-${lang}">`);

  const canonical = `${SITE_URL}${pageKey === 'index' ? `/${lang}/` : pageKey === 'blog/index' ? `/${lang}/blog/` : pageKey === 'ramazan/index' ? `/${lang}/ramazan/` : `/${lang}/${pageKey}.html`}`;
  const hreflangs = buildHreflangTags(pageKey);
  if (/<link rel="canonical" href="[^"]*">/.test(out)) {
    out = out.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">\n${hreflangs}`);
  } else {
    out = out.replace(/<\/head>/, `  <link rel="canonical" href="${canonical}">\n${hreflangs}\n</head>`);
  }

  // Dil açılır listesi CSS + cookie helper (mevcut font ve CSS'lere dokunmaz)
  out = out.replace(
    /<\/head>/,
    `  <link rel="stylesheet" href="/assets/css/lang-switcher.css?v=1">\n  <script src="/assets/js/lang-cookie.js?v=1" defer></script>\n</head>`,
  );

  // Mevcut antet içine dokunmadan tema ikonunun 10px soluna TR ▾ açılır listesi
  const dd = buildLangSwitcher(lang, pageKey, ui);
  out = out.replace(
    /<div class="lang-switcher">\s*<button id="themeToggleBtn"/,
    `<div class="lang-switcher" style="display:inline-flex;align-items:center;">\n          ${dd}\n          <button id="themeToggleBtn"`,
  );

  // Ramazan başlığındaki eski TR | EN | العربية çubuğunu kaldır (tek yerden yönetim)
  if (pageKey.startsWith('ramazan/')) {
    out = out.replace(/<div class="rmz-lang-bar[\s\S]*?<\/div>\s*/m, '');
  }

  return rewriteInternalLinks(out, lang);
}

const cloneJobs = [];
for (const name of KURUMSAL_PAGES) {
  cloneJobs.push({ src: `${name}.html`, dest: name === 'index' ? 'index.html' : `${name}.html`, key: name });
}
for (const slug of APP_PAGES) {
  cloneJobs.push({ src: `apps/${slug}.html`, dest: `apps/${slug}.html`, key: `apps/${slug}` });
}
cloneJobs.push({ src: 'blog/blog.html', dest: 'blog/index.html', key: 'blog/index' });
for (const p of BLOG_POSTS) {
  cloneJobs.push({ src: `blog/${p.slug}.html`, dest: `blog/${p.slug}.html`, key: `blog/${p.slug}` });
}
for (const r of RAMAZAN_PAGES) {
  cloneJobs.push({ src: `ramazan/${r}.html`, dest: `ramazan/${r}.html`, key: `ramazan/${r}` });
}

let copied = 0;
for (const job of cloneJobs) {
  const srcPath = path.join(ROOT_DIR, job.src);
  if (!fs.existsSync(srcPath)) continue;
  const raw = fs.readFileSync(srcPath, 'utf8');
  const out = injectLangChrome(raw, 'tr', job.key);
  const destPath = path.join(ROOT_DIR, 'tr', job.dest);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, out, 'utf8');
  copied++;
}
console.log(`CLONED ${copied} EXACT-DESIGN PAGES INTO /tr/`);

// Diğer 8 dilin fontlarını & header yapısını düzelt (Montserrat + Inter garanti)
let fontFixed = 0;
for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === 'kitap') continue;
        walk(full);
      } else if (ent.name.endsWith('.html')) {
        if (lang === 'ar' && full === path.join(ROOT_DIR, 'ar', 'index.html')) continue;
        let html = fs.readFileSync(full, 'utf8');
        if (!html.includes('Montserrat')) {
          html = html.replace(
            /<link rel="stylesheet" href="\/assets\/css\/global\.css\?v=55">/,
            `  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">\n  <link rel="stylesheet" href="/assets/css/global.css?v=55">`,
          );
          fs.writeFileSync(full, html, 'utf8');
          fontFixed++;
        }
      }
    }
  };
  walk(path.join(ROOT_DIR, lang));
}
console.log(`ADDED Montserrat+Inter FONTS TO ${fontFixed} OTHER-LANG PAGES`);

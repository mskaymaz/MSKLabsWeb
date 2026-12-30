import fs from 'node:fs';
import path from 'node:path';
import {
  ROOT_DIR, BLOGS_DIR, SITE_URL, LANGS,
  KURUMSAL_PAGES, APP_PAGES, BLOG_POSTS, RAMAZAN_PAGES,
} from './config.mjs';
import { stripStatsAndMeta, extractBlogMeta, markdownToHtml, escapeHtml } from './md.mjs';
import { buildHreflangTags, buildLangSwitcher, buildSeriesBox, buildPrevNextBox } from './layout.mjs';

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

function translateChrome(html, lang) {
  const t = ui[lang];
  const n = t.nav;
  const r = t.rmz;
  const pairs = [
    ['title="Tema Değiştir"', `title="${t.ui.theme}"`],
    ['aria-label="Menüyü Aç/Kapat"', `aria-label="${t.ui.menu}"`],
    ['>Ana Sayfa</a>', `>${escapeHtml(n.home)}</a>`],
    ['>Ramazan Ajandası</a>', `>${escapeHtml(n.ramazan)}</a>`],
    ['>Blog</a>', `>${escapeHtml(n.blog)}</a>`],
    ['>Uygulamalarımız</a>', `>${escapeHtml(n.apps)}</a>`],
    ['>Hakkımızda</a>', `>${escapeHtml(n.about)}</a>`],
    ['>Biz Kimiz</a>', `>${escapeHtml(n.bizkimiz)}</a>`],
    ['>Destek &amp; Talep</a>', `>${escapeHtml(n.support)}</a>`],
    ['>İletişim</a>', `>${escapeHtml(n.contact)}</a>`],
    ['>Vitrin</a>', `>${escapeHtml(n.showcase)}</a>`],
    ['>SSS</a>', `>${escapeHtml(n.faq)}</a>`],
    ['>Gizlilik Politikası</a>', `>${escapeHtml(n.privacy)}</a>`],
    ['>Çerez Politikası</a>', `>${escapeHtml(n.cookies)}</a>`],
    ['>KVKK</a>', `>${escapeHtml(n.kvkk)}</a>`],
    ['>Kullanım Koşulları</a>', `>${escapeHtml(n.terms)}</a>`],
    ['>🏠 Ana Sayfa</a>', `>🏠 ${escapeHtml(n.home)}</a>`],
    ['>🌙 Ramazan Ajandası</a>', `>🌙 ${escapeHtml(n.ramazan)}</a>`],
    ['>✍️ Blog</a>', `>✍️ ${escapeHtml(n.blog)}</a>`],
    ['>📱 Uygulamalarımız</a>', `>📱 ${escapeHtml(n.apps)}</a>`],
    ['>ℹ️ Hakkımızda</a>', `>ℹ️ ${escapeHtml(n.about)}</a>`],
    ['>🎫 Destek &amp; Talep</a>', `>🎫 ${escapeHtml(n.support)}</a>`],
    ['>📞 İletişim</a>', `>📞 ${escapeHtml(n.contact)}</a>`],
    ['© 2026 MSK Labs. Tüm hakları saklıdır.', t.ui.copyright],
    // Ramazan kabuk etiketleri
    ['>Ramazan Ajandası 2027</h1>', `>${escapeHtml(r.heading)}</h1>`],
    ['>Online Ramazan Ajandası</a>', `>${escapeHtml(r.tabAgenda)}</a>`],
    ['>İmsakiye</a>', `>${escapeHtml(r.tabTimetable)}</a>`],
    ['>Ajanda İndir</a>', `>${escapeHtml(r.tabDownload)}</a>`],
    ['>Nasıl Kullanılır</a>', `>${escapeHtml(r.tabHelp)}</a>`],
    ['>Giriş Yap</a>', `>${escapeHtml(r.signIn)}</a>`],
    ['>Kayıtları Sil</button>', `>${escapeHtml(r.clearNotes)}</button>`],
    ['>Misafir</span>', `>${escapeHtml(r.guest)}</span>`],
    ['>Ülke / İl / İlçe Seç</a>', `>${escapeHtml(r.pickCity)}</a>`],
    ['>Tam Ekran Aç</a>', `>${escapeHtml(r.fullscreen)}</a>`],
    ['>Yazdır</a>', `>${escapeHtml(r.print)}</a>`],
    ['>Kapat</button>', `>${escapeHtml(r.close)}</button>`],
    ['data-lang="tr" dir="ltr"', `data-lang="${lang}" dir="${t.dir}"`],
  ];
  let out = html;
  for (const [from, to] of pairs) out = out.replaceAll(from, to);
  return out;
}

function injectChrome(html, lang, pageKey) {
  const t = ui[lang];
  let out = html;
  out = out.replace(/<html lang="tr">/, `<html lang="${t.htmlLang}" dir="${t.dir}">`);
  out = out.replace(/<body class="lang-tr">/, `<body class="lang-${lang}">`);

  const canonicalPath = pageKey === 'index' ? `/${lang}/` : pageKey === 'blog/index' ? `/${lang}/blog/` : pageKey === 'ramazan/index' ? `/${lang}/ramazan/` : `/${lang}/${pageKey}.html`;
  const canonical = `${SITE_URL}${canonicalPath}`;
  const hreflangs = buildHreflangTags(pageKey);
  if (/<link rel="canonical" href="[^"]*">/.test(out)) {
    out = out.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">\n${hreflangs}`);
  } else {
    out = out.replace(/<\/head>/, `  <link rel="canonical" href="${canonical}">\n${hreflangs}\n</head>`);
  }

  out = out.replace(
    /<\/head>/,
    `  <link rel="stylesheet" href="/assets/css/lang-switcher.css?v=1">\n  <script src="/assets/js/lang-cookie.js?v=1" defer></script>\n</head>`,
  );

  const dd = buildLangSwitcher(lang, pageKey, ui);
  out = out.replace(
    /<div class="lang-switcher">\s*<button id="themeToggleBtn"/,
    `<div class="lang-switcher" style="display:inline-flex;align-items:center;">\n          ${dd}\n          <button id="themeToggleBtn"`,
  );

  if (pageKey.startsWith('ramazan/')) {
    out = out.replace(/<div class="rmz-lang-bar[\s\S]*?<\/div>\s*/m, '');
  }

  out = rewriteInternalLinks(out, lang);
  out = translateChrome(out, lang);
  return out;
}

const staticJobs = [];
for (const name of KURUMSAL_PAGES) {
  staticJobs.push({ src: `${name}.html`, dest: name === 'index' ? 'index.html' : `${name}.html`, key: name });
}
for (const slug of APP_PAGES) {
  staticJobs.push({ src: `apps/${slug}.html`, dest: `apps/${slug}.html`, key: `apps/${slug}` });
}
staticJobs.push({ src: 'blog/blog.html', dest: 'blog/index.html', key: 'blog/index' });
for (const r of RAMAZAN_PAGES) {
  staticJobs.push({ src: `ramazan/${r}.html`, dest: `ramazan/${r}.html`, key: `ramazan/${r}` });
}

let total = 0;
for (const lang of LANGS) {
  // 1) Kurumsal + Apps + Blog Index + Ramazan Kabukları (mevcut canlı tasarım birebir)
  for (const job of staticJobs) {
    // ar/index.html gövdesi zaten tam Arapça çevrili — koru
    if (lang === 'ar' && job.key === 'index') { total++; continue; }
    const srcPath = path.join(ROOT_DIR, job.src);
    if (!fs.existsSync(srcPath)) continue;
    const raw = fs.readFileSync(srcPath, 'utf8');
    const out = injectChrome(raw, lang, job.key);
    const destPath = path.join(ROOT_DIR, lang, job.dest);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, out, 'utf8');
    total++;
  }

  // 2) 14 Blog yazısı (orijinal HTML şablonu birebir + .md çeviri gövdesi + statik seri/prev-next)
  const postsMeta = BLOG_POSTS.map((p) => {
    const mdPath = path.join(BLOGS_DIR, 'blog', p.dir, `${p.dir}_${lang}.md`);
    const { body } = stripStatsAndMeta(fs.readFileSync(mdPath, 'utf8'));
    return { ...p, ...extractBlogMeta(body) };
  });

  postsMeta.forEach((post, idx) => {
    const tplPath = path.join(ROOT_DIR, 'blog', `${post.slug}.html`);
    if (!fs.existsSync(tplPath)) return;
    let html = injectChrome(fs.readFileSync(tplPath, 'utf8'), lang, `blog/${post.slug}`);

    if (lang !== 'tr') {
      html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(post.title)} | MSK Labs</title>`);
      if (post.excerpt) {
        html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(post.excerpt)}">`);
      }
      html = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, (m) => m.replace(/>[\s\S]*<\/h1>/, `>${escapeHtml(post.title)}</h1>`));
      const contentHtml = markdownToHtml(post.cleanBody);
      html = html.replace(
        /<div id="readContent"[^>]*>[\s\S]*?<\/div>/,
        `<div id="readContent">${contentHtml}</div>`,
      );
      const seriesHtml = buildSeriesBox({ lang, currentPost: post, allPostsMeta: postsMeta, ui });
      const prevNextHtml = buildPrevNextBox({ lang, index: idx, allPostsMeta: postsMeta, ui });
      html = html.replace(/<aside id="postSeriesBox"[\s\S]*?<\/aside>/, seriesHtml);
      html = html.replace(/<nav id="postPrevNextBox"[\s\S]*?<\/nav>/, prevNextHtml);
    }

    const destPath = path.join(ROOT_DIR, lang, 'blog', `${post.slug}.html`);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.writeFileSync(destPath, html, 'utf8');
    total++;
  });
}

console.log(`CLONED ALL 9 LANGUAGES WITH 100% ORIGINAL DESIGN: ${total} FILES`);

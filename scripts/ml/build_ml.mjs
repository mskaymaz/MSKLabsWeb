import fs from 'node:fs';
import path from 'node:path';
import {
  ROOT_DIR, BLOGS_DIR, UCAYLAR_DIR, LANGS, SITE_URL,
  KURUMSAL_PAGES, APP_PAGES, BLOG_POSTS, RAMAZAN_PAGES,
} from './config.mjs';
import { stripStatsAndMeta, extractBlogMeta, markdownToHtml, escapeHtml } from './md.mjs';
import {
  buildHead, buildHeader, buildFooter, buildSeriesBox, buildPrevNextBox,
} from './layout.mjs';

const ui = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'i18n', 'ui.json'), 'utf8'));

function writeFileSafe(outPath, content) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, content, 'utf8');
}

function wrapPage({ lang, pageKey, title, description, sectionLabel, activeNav, extraCss = [], ogImage, ogType = 'website', jsonLd = null, bodyHtml }) {
  const t = ui[lang];
  return `<!DOCTYPE html>
<html lang="${t.htmlLang}" dir="${t.dir}">
${buildHead({ lang, pageKey, title, description, ui, extraCss, ogImage, ogType, jsonLd })}
<body class="lang-${lang}">
${buildHeader({ lang, pageKey, sectionLabel, activeNav, ui })}
<div class="layout-wrapper">
  <main class="portfolio-container">
${bodyHtml}
  </main>
</div>
${buildFooter({ lang, ui })}
</body>
</html>
`;
}

function buildKurumsal(lang) {
  let count = 0;
  for (const name of KURUMSAL_PAGES) {
    const mdPath = path.join(BLOGS_DIR, 'kurumsal', name, `${name}_${lang}.md`);
    if (!fs.existsSync(mdPath)) continue;
    const { title, metaDesc, body } = stripStatsAndMeta(fs.readFileSync(mdPath, 'utf8'));
    const htmlBody = markdownToHtml(body);
    const outFile = name === 'index'
      ? path.join(ROOT_DIR, lang, 'index.html')
      : path.join(ROOT_DIR, lang, `${name}.html`);
    const activeNav = ['apps', 'about', 'destek', 'contact'].includes(name) ? name : (name === 'index' ? 'home' : '');
    const pageTitle = title || `${ui[lang].nav[name] || name} | MSK Labs`;
    const html = wrapPage({
      lang,
      pageKey: name,
      title: pageTitle,
      description: metaDesc || pageTitle,
      sectionLabel: ui[lang].nav[name] || 'MSK LABS',
      activeNav,
      bodyHtml: `    <article class="static-content-card" style="max-width:900px;margin:0 auto;padding:1.25rem;line-height:1.7;">\n${htmlBody}\n    </article>`,
    });
    writeFileSafe(outFile, html);
    count++;
  }
  return count;
}

function buildApps(lang) {
  let count = 0;
  for (const slug of APP_PAGES) {
    const mdPath = path.join(BLOGS_DIR, 'apps', slug, `${slug}_${lang}.md`);
    if (!fs.existsSync(mdPath)) continue;
    const { title, metaDesc, body } = stripStatsAndMeta(fs.readFileSync(mdPath, 'utf8'));
    const htmlBody = markdownToHtml(body);
    const outFile = path.join(ROOT_DIR, lang, 'apps', `${slug}.html`);
    const html = wrapPage({
      lang,
      pageKey: `apps/${slug}`,
      title: title || `${slug} | MSK Labs`,
      description: metaDesc || title || slug,
      sectionLabel: ui[lang].nav.apps,
      activeNav: 'apps',
      bodyHtml: `    <article class="static-content-card" style="max-width:900px;margin:0 auto;padding:1.25rem;line-height:1.7;">\n${htmlBody}\n    </article>`,
    });
    writeFileSafe(outFile, html);
    count++;
  }
  return count;
}

function buildBlogs(lang) {
  const postsMeta = BLOG_POSTS.map((p) => {
    const mdPath = path.join(BLOGS_DIR, 'blog', p.dir, `${p.dir}_${lang}.md`);
    const raw = fs.readFileSync(mdPath, 'utf8');
    const { body } = stripStatsAndMeta(raw);
    const parsed = extractBlogMeta(body);
    return { ...p, ...parsed };
  });

  // 14 yazı sayfası (statik #postSeriesBox + #postPrevNextBox dahil)
  postsMeta.forEach((post, idx) => {
    const contentHtml = markdownToHtml(post.cleanBody);
    const heroHtml = `<figure style="margin:0 0 1.25rem;"><img src="${post.image}" alt="${escapeHtml(post.title)}" style="width:100%;max-height:420px;object-fit:cover;border-radius:12px;"></figure>`;
    const subtitleHtml = post.subtitle ? `<p style="font-size:1.05rem;opacity:0.8;margin:0 0 1.2rem;font-style:italic;">${escapeHtml(post.subtitle)}</p>` : '';
    const seriesHtml = buildSeriesBox({ lang, currentPost: post, allPostsMeta: postsMeta, ui });
    const prevNextHtml = buildPrevNextBox({ lang, index: idx, allPostsMeta: postsMeta, ui });
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt || post.subtitle || post.title,
      image: `${SITE_URL}${post.image}`,
      url: `${SITE_URL}/${lang}/blog/${post.slug}.html`,
      inLanguage: lang,
      publisher: { '@type': 'Organization', name: 'MSK Labs', logo: { '@type': 'ImageObject', url: `${SITE_URL}/img/MSKLabsLogo.svg` } },
    };

    const html = wrapPage({
      lang,
      pageKey: `blog/${post.slug}`,
      title: `${post.title} | MSK Labs`,
      description: post.excerpt || post.subtitle || post.title,
      sectionLabel: `✍️ ${ui[lang].nav.blog.toUpperCase()}`,
      activeNav: 'blog',
      extraCss: ['/assets/css/blog.css?v=55'],
      ogImage: `${SITE_URL}${post.image}`,
      ogType: 'article',
      jsonLd,
      bodyHtml: `    <article class="blog-post-article" style="max-width:820px;margin:0 auto;padding:1.25rem;line-height:1.78;">
      <h1 style="margin:0 0 0.5rem;">${escapeHtml(post.title)}</h1>
      ${subtitleHtml}
      ${heroHtml}
      <div id="readContent">${contentHtml}</div>
      ${seriesHtml}
      ${prevNextHtml}
    </article>`,
    });
    writeFileSafe(path.join(ROOT_DIR, lang, 'blog', `${post.slug}.html`), html);
  });

  // Statik blog liste/indeks sayfası (/<lang>/blog/index.html)
  const cards = postsMeta.map((p) => `<article style="border:1px solid var(--border-color,#cbd5e1);border-radius:12px;overflow:hidden;background:var(--bg-surface,#fff);display:flex;flex-direction:column;">
        <a href="/${lang}/blog/${p.slug}.html"><img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy" style="width:100%;height:190px;object-fit:cover;display:block;"></a>
        <div style="padding:1rem;display:flex;flex-direction:column;gap:0.45rem;flex:1;">
          <h2 style="margin:0;font-size:1.05rem;"><a href="/${lang}/blog/${p.slug}.html" style="color:inherit;text-decoration:none;">${escapeHtml(p.title)}</a></h2>
          ${p.excerpt ? `<p style="margin:0;font-size:0.88rem;opacity:0.82;line-height:1.5;">${escapeHtml(p.excerpt)}…</p>` : ''}
          <a href="/${lang}/blog/${p.slug}.html" style="margin-top:auto;font-weight:700;font-size:0.85rem;color:var(--primary-color,#0284c7);text-decoration:none;">${escapeHtml(ui[lang].blog.readMore)} →</a>
        </div>
      </article>`).join('\n      ');

  const indexHtml = wrapPage({
    lang,
    pageKey: 'blog/index',
    title: ui[lang].blog.title,
    description: ui[lang].blog.title,
    sectionLabel: `✍️ ${ui[lang].nav.blog.toUpperCase()}`,
    activeNav: 'blog',
    extraCss: ['/assets/css/blog.css?v=55'],
    bodyHtml: `    <section style="max-width:980px;margin:0 auto;padding:1.25rem;">
      <h1 style="margin:0 0 1.25rem;">${escapeHtml(ui[lang].nav.blog)}</h1>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:1.15rem;">
      ${cards}
      </div>
    </section>`,
  });
  writeFileSafe(path.join(ROOT_DIR, lang, 'blog', 'index.html'), indexHtml);
  return postsMeta.length + 1;
}

function buildRamazan(lang) {
  const r = ui[lang].rmz;
  const bookSrcName = lang === 'tr' ? 'Ramazan_Ajandası_web.html' : `Ramadan_Journal_${lang.toUpperCase()}.html`;
  const bookSrcPath = path.join(UCAYLAR_DIR, bookSrcName);
  const bookOutPath = path.join(ROOT_DIR, lang, 'ramazan', 'kitap', 'index.html');
  if (fs.existsSync(bookSrcPath)) {
    writeFileSafe(bookOutPath, fs.readFileSync(bookSrcPath, 'utf8'));
  }

  const tabsHtml = (active) => `<div class="rmz-tabs-row">
    <nav class="rmz-tabs" aria-label="${escapeHtml(r.heading)}">
      <a class="rmz-tab" href="/${lang}/ramazan/"${active === 'index' ? ' aria-current="page"' : ''}>${escapeHtml(r.tabAgenda)}</a>
      <a class="rmz-tab" href="/${lang}/ramazan/imsakiye.html"${active === 'imsakiye' ? ' aria-current="page"' : ''}>${escapeHtml(r.tabTimetable)}</a>
      <a class="rmz-tab" href="/${lang}/ramazan/indir.html"${active === 'indir' ? ' aria-current="page"' : ''}>${escapeHtml(r.tabDownload)}</a>
      <a class="rmz-tab" href="/${lang}/ramazan/nasil-kullanilir.html"${active === 'nasil-kullanilir' ? ' aria-current="page"' : ''}>${escapeHtml(r.tabHelp)}</a>
    </nav>
  </div>`;

  // 1) Ana Ramazan Ajandası sayfası (Yandex + AdSense + Analytics + SEO)
  const mainBody = `<div class="rmz-shell" data-lang="${lang}" dir="${ui[lang].dir}">
  <div class="rmz-topbar"><h1 class="rmz-heading">${escapeHtml(r.heading)}</h1></div>
  ${tabsHtml('index')}
  <div class="rmz-reader-toolbar rmz-no-print">
    <div class="rmz-toolbar-left">
      <a id="rmzAccountBtn" class="rmz-btn" href="/${lang}/ramazan/hesap.html">${escapeHtml(r.signIn)}</a>
      <button id="rmzHelpBtn" type="button" class="rmz-btn rmz-help-btn" aria-label="?">?</button>
      <button id="rmzClearLocalBtn" type="button" class="rmz-btn">${escapeHtml(r.clearNotes)}</button>
      <span id="rmzSyncState" class="rmz-muted" style="font-size:0.78rem;font-weight:600;">${escapeHtml(r.guest)}</span>
    </div>
    <div class="rmz-toolbar-center">
      <a id="rmzPickCityBtn" class="rmz-btn" href="/${lang}/ramazan/imsakiye.html">${escapeHtml(r.pickCity)}</a>
    </div>
    <div class="rmz-toolbar-right">
      <a id="rmzOpenFullBook" class="rmz-btn rmz-btn-primary" href="/${lang}/ramazan/kitap/" target="_blank" rel="noopener">${escapeHtml(r.fullscreen)}</a>
      <a id="rmzPrintBook" class="rmz-btn" href="/${lang}/ramazan/kitap/?mode=print" target="_blank" rel="noopener">${escapeHtml(r.print)}</a>
    </div>
  </div>
  <section class="rmz-reader-wrap">
    <iframe id="rmzReaderFrame" class="rmz-reader-frame" src="/${lang}/ramazan/kitap/" title="${escapeHtml(r.heading)}"></iframe>
  </section>
  <p class="rmz-muted" style="text-align:center;margin:6px 0 0;font-size:0.78rem;">${escapeHtml(r.guestNote)}</p>
  <p class="rmz-cal-gift" style="margin:3px 0 0;color:var(--rmz-muted);font-size:0.78rem;">${escapeHtml(r.giftNote)}</p>
</div>
<script src="/ramazan/assets/ramazan-ui.js?v=6"></script>
<script src="/ramazan/assets/ramazan-sync.js?v=5"></script>`;

  writeFileSafe(
    path.join(ROOT_DIR, lang, 'ramazan', 'index.html'),
    wrapPage({
      lang,
      pageKey: 'ramazan/index',
      title: `${r.heading} | MSK Labs`,
      description: r.guestNote,
      sectionLabel: `🌙 ${r.heading.toUpperCase()}`,
      activeNav: 'ramazan',
      extraCss: ['/ramazan/assets/ramazan.css'],
      bodyHtml: mainBody,
    }),
  );

  // Diğer 4 kabuk sayfa (imsakiye, indir, nasil-kullanilir, hesap)
  for (const sub of RAMAZAN_PAGES.filter((x) => x !== 'index')) {
    const labelMap = {
      imsakiye: r.tabTimetable,
      indir: r.tabDownload,
      'nasil-kullanilir': r.tabHelp,
      hesap: r.signIn,
    };
    const body = `<div class="rmz-shell" data-lang="${lang}" dir="${ui[lang].dir}">
  <div class="rmz-topbar"><h1 class="rmz-heading">${escapeHtml(r.heading)}</h1></div>
  ${sub === 'hesap' ? '' : tabsHtml(sub)}
  <section class="rmz-card">
    <h2>${escapeHtml(labelMap[sub])}</h2>
    <p>${escapeHtml(sub === 'indir' ? r.fullscreen : r.helpText)}</p>
    ${sub === 'indir' ? `<p><a class="rmz-btn rmz-btn-primary" href="/${lang}/ramazan/kitap/" target="_blank" rel="noopener">${escapeHtml(r.fullscreen)}</a> <a class="rmz-btn" href="/${lang}/ramazan/kitap/?mode=print" target="_blank" rel="noopener">${escapeHtml(r.print)}</a></p>` : ''}
  </section>
</div>`;
    writeFileSafe(
      path.join(ROOT_DIR, lang, 'ramazan', `${sub}.html`),
      wrapPage({
        lang,
        pageKey: `ramazan/${sub}`,
        title: `${labelMap[sub]} — ${r.heading} | MSK Labs`,
        description: r.guestNote,
        sectionLabel: `🌙 ${r.heading.toUpperCase()}`,
        activeNav: 'ramazan',
        extraCss: ['/ramazan/assets/ramazan.css'],
        bodyHtml: body,
      }),
    );
  }
  return RAMAZAN_PAGES.length + 1;
}

let total = 0;
for (const lang of LANGS) {
  const k = buildKurumsal(lang);
  const a = buildApps(lang);
  const b = buildBlogs(lang);
  const r = buildRamazan(lang);
  total += k + a + b + r;
  console.log(`[${lang}] kurumsal=${k}, apps=${a}, blog=${b}, ramazan=${r}`);
}
console.log(`TOTAL GENERATED STATIC HTML FILES: ${total}`);

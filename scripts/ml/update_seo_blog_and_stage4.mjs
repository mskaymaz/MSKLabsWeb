import fs from 'node:fs';
import path from 'node:path';
import {
  ROOT_DIR, BLOGS_DIR, SITE_URL, LANGS,
  KURUMSAL_PAGES, APP_PAGES, BLOG_POSTS, RAMAZAN_PAGES, pageUrlPath,
} from './config.mjs';
import { stripStatsAndMeta, extractBlogMeta, escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'i18n', 'ui.json'), 'utf8'));

// 1) "Tamamen Ücretsiz Ramazan Ajandası 2027" SEO + OG/Twitter + JSON-LD (9 dil)
const FREE_RMZ = {
  ar: {
    title: 'مفكرة رمضان 2027 مجانية بالكامل | MSK Labs',
    desc: 'مفكرة رمضان 2027 مجانية بالكامل عبر الإنترنت وقابلة للطباعة (52 صفحة). الإمساكية، المتابعة اليومية والملاحظات محفوظة بأمان.',
  },
  de: {
    title: 'Komplett kostenloses Ramadan-Tagebuch 2027 | MSK Labs',
    desc: 'Komplett kostenloses, druckbares Ramadan-Tagebuch 2027 (52 Seiten). Gebetszeiten, tägliche Übersicht und Notizen sicher gespeichert.',
  },
  en: {
    title: 'Completely Free Ramadan Journal 2027 | MSK Labs',
    desc: 'Completely free, online and printable 52-page Ramadan Journal 2027. Prayer timetable, daily tracking, and private notes.',
  },
  es: {
    title: 'Diario de Ramadán 2027 completamente gratis | MSK Labs',
    desc: 'Diario de Ramadán 2027 completamente gratis, en línea e imprimible (52 páginas). Horarios, seguimiento diario y notas.',
  },
  fr: {
    title: 'Journal du Ramadan 2027 entièrement gratuit | MSK Labs',
    desc: 'Journal du Ramadan 2027 entièrement gratuit, en ligne et imprimable (52 pages). Horaires, suivi quotidien et notes.',
  },
  id: {
    title: 'Jurnal Ramadan 2027 Sepenuhnya Gratis | MSK Labs',
    desc: 'Jurnal Ramadan 2027 sepenuhnya gratis, online dan siap cetak (52 halaman). Jadwal imsakiyah, catatan dan evaluasi harian.',
  },
  ms: {
    title: 'Jurnal Ramadan 2027 Percuma Sepenuhnya | MSK Labs',
    desc: 'Jurnal Ramadan 2027 percuma sepenuhnya, dalam talian dan boleh cetak (52 halaman). Imsakiyah, catatan dan semakan harian.',
  },
  ru: {
    title: 'Полностью бесплатный Дневник Рамадана 2027 | MSK Labs',
    desc: 'Полностью бесплатный онлайн и печатный Дневник Рамадана 2027 (52 страницы). Расписание, ежедневный трекер и заметки.',
  },
  tr: {
    title: 'Tamamen Ücretsiz Ramazan Ajandası 2027 | MSK Labs',
    desc: 'Tamamen ücretsiz, online ve yazdırılabilir 52 sayfalık Ramazan Ajandası 2027. İmsakiye, günlük ibadet takibi ve notlar.',
  },
};

function patchRamazanSeo(filePath, lang) {
  if (!fs.existsSync(filePath)) return;
  const f = FREE_RMZ[lang];
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(f.title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(f.desc)}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(f.title)}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(f.desc)}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(f.title)}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(f.desc)}">`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: f.title,
    description: f.desc,
    url: `${SITE_URL}/${lang}/ramazan/`,
    inLanguage: lang,
    isAccessibleForFree: true,
    applicationCategory: 'LifestyleApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'MSK Labs', url: SITE_URL },
  };
  if (/<script type="application\/ld\+json">[\s\S]*?<\/script>/.test(html)) {
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>`);
  } else {
    html = html.replace(/<\/head>/, `  <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>\n</head>`);
  }
  fs.writeFileSync(filePath, html, 'utf8');
}

for (const lang of LANGS) {
  patchRamazanSeo(path.join(ROOT_DIR, lang, 'ramazan', 'index.html'), lang);
}
// Mevcut kök TR ramazan/index.html de güncellensin
patchRamazanSeo(path.join(ROOT_DIR, 'ramazan', 'index.html'), 'tr');
console.log('UPDATED FREE RAMAZAN SEO TAGS ON 9 LANGS + ROOT TR');

// 2) Blog liste sayfası (/<lang>/blog/index.html) başlık ve özetlerini tüm 8 dilde çevir
function getPostMetaForLang(lang) {
  return BLOG_POSTS.map((p) => {
    const mdPath = path.join(BLOGS_DIR, 'blog', p.dir, `${p.dir}_${lang}.md`);
    const { body } = stripStatsAndMeta(fs.readFileSync(mdPath, 'utf8'));
    const parsed = extractBlogMeta(body);
    return { ...p, ...parsed };
  });
}

const trPosts = getPostMetaForLang('tr');
for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const idxPath = path.join(ROOT_DIR, lang, 'blog', 'index.html');
  if (!fs.existsSync(idxPath)) continue;
  let html = fs.readFileSync(idxPath, 'utf8');
  const tgPosts = getPostMetaForLang(lang);

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(ui[lang].blog.title)}</title>`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(ui[lang].blog.title)}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(ui[lang].blog.title)}">`);

  // En uzundan kısaya kart başlık/özet/buton değişimleri
  const pairs = [];
  trPosts.forEach((tp, i) => {
    const gp = tgPosts[i];
    if (tp.title && gp.title && tp.title !== gp.title) pairs.push([tp.title, gp.title]);
    if (tp.subtitle && gp.subtitle && tp.subtitle !== gp.subtitle) pairs.push([tp.subtitle, gp.subtitle]);
    if (tp.excerpt && gp.excerpt && tp.excerpt !== gp.excerpt) pairs.push([tp.excerpt, gp.excerpt]);
  });
  pairs.push(
    ['Devamını Oku →', `${ui[lang].blog.readMore} →`],
    ['Tüm Yazılar', ui[lang].blog.all],
    ['MSK Labs Yayın Platformu', ui[lang].blog.title],
  );
  pairs.sort((a, b) => b[0].length - a[0].length);

  // Kartları doğrudan slug bağlantılı <article> / <a> blokları içinde metin düğümleriyle güncelle
  const tokens = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>|<[^>]+>)/gi);
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok || tok.startsWith('<')) continue;
    const norm = tok.replace(/\s+/g, ' ').trim();
    if (norm.length < 2) continue;
    for (const [src, dst] of pairs) {
      if (norm === src) {
        const lead = tok.match(/^\s*/)[0];
        const trail = tok.match(/\s*$/)[0];
        tokens[i] = lead + escapeHtml(dst) + trail;
        break;
      }
      if (src.length >= 16 && norm.includes(src)) {
        tokens[i] = escapeHtml(norm.split(src).join(dst));
        break;
      }
    }
  }
  html = tokens.join('');

  // Ek garanti: slug bazlı kart başlıklarını (<a href="/<lang>/blog/<slug>.html">...</a>) doğrudan doğrula
  tgPosts.forEach((gp) => {
    const re = new RegExp(`(<h[23][^>]*>\\s*<a[^>]*href="/${lang}/blog/${gp.slug}\\.html"[^>]*>)([\\s\\S]*?)(</a>\\s*</h[23]>)`, 'gi');
    html = html.replace(re, (_m, open, _old, close) => `${open}${escapeHtml(gp.title)}${close}`);
  });

  fs.writeFileSync(idxPath, html, 'utf8');
}
console.log('TRANSLATED BLOG INDEX CARDS FOR ALL 8 LANGUAGES');

// 3) 9 dilli karşılıklı hreflang'li sitemap.xml üretimi
const allKeys = [
  ...KURUMSAL_PAGES.filter((k) => !['404', 'maintenance'].includes(k)),
  ...APP_PAGES.map((s) => `apps/${s}`),
  'blog/index',
  ...BLOG_POSTS.map((p) => `blog/${p.slug}`),
  ...RAMAZAN_PAGES.filter((r) => r !== 'hesap').map((r) => (r === 'index' ? 'ramazan/index' : `ramazan/${r}`)),
];

const today = new Date().toISOString().slice(0, 10);
const urlEntries = [];
for (const key of allKeys) {
  const alts = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${pageUrlPath(l, key)}"/>`,
  );
  alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${key === 'index' ? '/' : pageUrlPath('tr', key)}"/>`);
  for (const lang of LANGS) {
    urlEntries.push(`  <url>\n    <loc>${SITE_URL}${pageUrlPath(lang, key)}</loc>\n    <lastmod>${today}</lastmod>\n${alts.join('\n')}\n  </url>`);
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemap, 'utf8');
console.log(`GENERATED 9-LANG sitemap.xml WITH ${urlEntries.length} URLS`);

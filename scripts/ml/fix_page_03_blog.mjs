import fs from 'node:fs';
import path from 'node:path';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const BLOG_UI = {
  ar: { desc: 'مقالات مدونة MSK Labs: التقنية والإنسان والتعليم والتجارب الواقعية وتحليلات المجتمع.', catAria: 'فئات المدونة', back: '← العودة إلى جميع المقالات', team: 'فريق MSK Labs', months: { Ocak:'يناير', Şubat:'فبراير', Mart:'مارس', Nisan:'أبريل', Mayıs:'مايو', Haziran:'يونيو', Temmuz:'يوليو', Ağustos:'أغسطس', Eylül:'سبتمبر', Ekim:'أكتوبر', Kasım:'نوفمبر', Aralık:'ديسمبر' } },
  de: { desc: 'MSK Labs Blog: Technologie, Mensch, Bildung, Lebenserfahrungen und Gesellschaftsanalysen.', catAria: 'Blog-Kategorien', back: '← Zurück zu allen Beiträgen', team: 'MSK Labs Team', months: { Ocak:'Januar', Şubat:'Februar', Mart:'März', Nisan:'April', Mayıs:'Mai', Haziran:'Juni', Temmuz:'Juli', Ağustos:'August', Eylül:'September', Ekim:'Oktober', Kasım:'November', Aralık:'Dezember' } },
  en: { desc: 'MSK Labs blog posts: technology, humanity, education, lived experiences, and current analyses.', catAria: 'Blog Categories', back: '← Back to All Blog Posts', team: 'MSK Labs Team', months: { Ocak:'January', Şubat:'February', Mart:'March', Nisan:'April', Mayıs:'May', Haziran:'June', Temmuz:'July', Ağustos:'August', Eylül:'September', Ekim:'October', Kasım:'November', Aralık:'December' } },
  es: { desc: 'Artículos del blog de MSK Labs: tecnología, humanidad, educación, experiencias y análisis.', catAria: 'Categorías del blog', back: '← Volver a todos los artículos', team: 'Equipo MSK Labs', months: { Ocak:'enero', Şubat:'febrero', Mart:'marzo', Nisan:'abril', Mayıs:'mayo', Haziran:'junio', Temmuz:'julio', Ağustos:'agosto', Eylül:'septiembre', Ekim:'octubre', Kasım:'noviembre', Aralık:'diciembre' } },
  fr: { desc: 'Articles du blog MSK Labs : technologie, humain, éducation, expériences vécues et analyses.', catAria: 'Catégories du blog', back: '← Retour à tous les articles', team: 'Équipe MSK Labs', months: { Ocak:'janvier', Şubat:'février', Mart:'mars', Nisan:'avril', Mayıs:'mai', Haziran:'juin', Temmuz:'juillet', Ağustos:'août', Eylül:'septembre', Ekim:'octobre', Kasım:'novembre', Aralık:'décembre' } },
  id: { desc: 'Artikel blog MSK Labs: teknologi, manusia, pendidikan, pengalaman nyata, dan analisis terkini.', catAria: 'Kategori Blog', back: '← Kembali ke Semua Artikel', team: 'Tim MSK Labs', months: { Ocak:'Januari', Şubat:'Februari', Mart:'Maret', Nisan:'April', Mayıs:'Mei', Haziran:'Juni', Temmuz:'Juli', Ağustos:'Agustus', Eylül:'September', Ekim:'Oktober', Kasım:'November', Aralık:'Desember' } },
  ms: { desc: 'Artikel blog MSK Labs: teknologi, manusia, pendidikan, pengalaman sebenar dan analisis semasa.', catAria: 'Kategori Blog', back: '← Kembali ke Semua Artikel', team: 'Pasukan MSK Labs', months: { Ocak:'Januari', Şubat:'Februari', Mart:'Mac', Nisan:'April', Mayıs:'Mei', Haziran:'Jun', Temmuz:'Julai', Ağustos:'Ogos', Eylül:'September', Ekim:'Oktober', Kasım:'November', Aralık:'Disember' } },
  ru: { desc: 'Статьи блога MSK Labs: технологии, человек, образование, жизненный опыт и анализ общества.', catAria: 'Категории блога', back: '← Назад ко всем статьям', team: 'Команда MSK Labs', months: { Ocak:'января', Şubat:'февраля', Mart:'марта', Nisan:'апреля', Mayıs:'мая', Haziran:'июня', Temmuz:'июля', Ağustos:'августа', Eylül:'сентября', Ekim:'октября', Kasım:'ноября', Aralık:'декабря' } },
};

const TR_MONTHS_RE = /\b(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\b/g;

// Strip ANY language stats blockquote leaked into HTML (<hr><blockquote><strong>Statistics/Статистика/Statistik/...)
const STATS_RE = /\s*<hr>\s*<blockquote>\s*<strong>(?:İstatistik|Statistics|الإحصائيات|Statistik|Estadísticas|Statistiques|Статистика|Statistika)[\s\S]*?<\/blockquote>/gi;

let statsStripped = 0;
let filesFixed = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const b = BLOG_UI[lang];
  const n = ui[lang].nav;
  const blogDir = `${lang}/blog`;
  if (!fs.existsSync(blogDir)) continue;

  for (const file of fs.readdirSync(blogDir)) {
    if (!file.endsWith('.html')) continue;
    const p = path.join(blogDir, file);
    let h = fs.readFileSync(p, 'utf8');

    // 1. Strip leaked stats blockquotes (AGENTS.md §8)
    const before = h;
    h = h.replace(STATS_RE, '');
    if (h !== before) statsStripped++;

    // 2. Localize common header logo title, back link, author team, dates
    h = h
      .replace(/title="MSK Labs Ana Sayfa"/g, `title="MSK Labs ${escapeHtml(n.home)}"`)
      .replace(/<div class="header-page-title" id="stickyHeaderTitle">\s*<span>[\s\S]*?<\/span>\s*<\/div>/,
        `<div class="header-page-title" id="stickyHeaderTitle"><span>✍️ ${escapeHtml(n.blog.toUpperCase())}</span></div>`)
      .replace(/← Tüm Blog Yazılarına Dön/g, escapeHtml(b.back))
      .replace(/aria-label="Blog Kategorileri"/g, `aria-label="${escapeHtml(b.catAria)}"`)
      .replace(/>MSK Labs Ekibi</g, `>${escapeHtml(b.team)}<`)
      .replace(/"name":\s*"MSK Labs Ekibi"/g, `"name": "${b.team}"`)
      .replace(TR_MONTHS_RE, (m) => b.months[m] || m);

    if (file === 'index.html') {
      h = h
        .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(b.desc)}">`)
        .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(b.desc)}">`)
        .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(b.desc)}">`)
        .replace(/"name": "MSK Labs Yayın Platformu"/g, `"name": "${ui[lang].blog.title}"`)
        .replace(/"description": "Düşünce, anı, teknoloji ve güncel toplum analizleri platformu\."/g, `"description": "${b.desc}"`);
    }

    fs.writeFileSync(p, h, 'utf8');
    filesFixed++;
  }
}

console.log(`3/15 blog/ fixed across ${filesFixed} files. Leaked stats blockquotes stripped: ${statsStripped}`);

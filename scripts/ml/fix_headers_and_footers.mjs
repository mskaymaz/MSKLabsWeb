import fs from 'node:fs';
import path from 'node:path';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const fivePages = new Set(['faq.html', 'privacy.html', 'cookies.html', 'kvkk.html', 'terms.html']);
let fixedPaths = 0;
let updatedFooters = 0;

for (const lang of LANGS) {
  const ramazanLabel = escapeHtml(ui[lang].nav.ramazan);
  const ramazanLink = `<a href="/${lang}/ramazan/" style="color: #475569; text-decoration: none; margin: 0 0.35rem;">${ramazanLabel}</a> |`;
  const files = walkHtml(lang);

  for (const file of files) {
    if (file.replace(/\\/g, '/').includes('/ramazan/kitap/')) continue;
    let html = fs.readFileSync(file, 'utf8');
    const orig = html;

    // 1. Fix relative paths on the 5 broken legal/FAQ pages
    const base = path.basename(file);
    if (fivePages.has(base)) {
      html = html
        .replace(/(href|src)="(assets|img|ramazan|blog)\//g, '$1="/$2/')
        .replace(/\/assets\/css\/global\.css\?v=\d+/g, '/assets/css/global.css?v=55');
      if (html !== orig) fixedPaths++;
    }

    // 2. Add Ramazan Ajandası link in footer-links-row1 between Home and Blog (idempotent)
    if (html.includes('footer-links-row1') && !html.match(/<div class="footer-links-row1"[\s\S]*?\/ramazan\//)) {
      const re = new RegExp(`(<div class="footer-links-row1"[^>]*>[\\s\\S]*?<a href="/${lang}/"[^>]*>[^<]+</a>\\s*\\|\\s*)(<a href="/${lang}/blog/")`);
      const next = html.replace(re, `$1${ramazanLink}\n    $2`);
      if (next !== html) {
        html = next;
        updatedFooters++;
      }
    }

    if (html !== orig) {
      fs.writeFileSync(file, html, 'utf8');
    }
  }
}

console.log(`Done: fixedPaths=${fixedPaths}, updatedFooters=${updatedFooters}`);

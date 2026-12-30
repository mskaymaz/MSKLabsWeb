import fs from 'node:fs';
import path from 'node:path';
import { LANGS } from './config.mjs';

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function getMatchTarget(lang, relPath) {
  const r = relPath.replace(/\\/g, '/');
  if (r === 'index.html') return `/${lang}/`;
  if (r.startsWith('ramazan/')) return `/${lang}/ramazan/`;
  if (r.startsWith('blog/')) return `/${lang}/blog/`;
  if (r === 'apps.html' || r === 'app.html' || r.startsWith('apps/')) return `/${lang}/apps.html`;
  return `/${lang}/${r}`;
}

function markLinksInBlock(blockHtml, targetHref) {
  return blockHtml.replace(/<a\s+([^>]*href="([^"]+)"[^>]*)>/g, (full, attrs, href) => {
    // Strip existing active-nav-link and aria-current="page"
    let clean = attrs
      .replace(/\s*aria-current="page"/g, '')
      .replace(/\s*class="([^"]*)"/, (_m, cls) => {
        const next = cls.replace(/\bactive-nav-link\b/g, '').replace(/\s+/g, ' ').trim();
        return next ? ` class="${next}"` : '';
      });
    if (href === targetHref) {
      if (/class="/.test(clean)) {
        clean = clean.replace(/class="([^"]*)"/, 'class="$1 active-nav-link"');
      } else {
        clean += ' class="active-nav-link"';
      }
      clean += ' aria-current="page"';
    }
    return `<a ${clean}>`;
  });
}

let updated = 0;
const BLOCK_RES = [
  /(<nav class="top-main-nav"[^>]*>)([\s\S]*?)(<\/nav>)/g,
  /(<div class="mobile-drawer-menu"[^>]*>)([\s\S]*?)(<\/div>)/g,
  /(<div class="footer-links-row1"[^>]*>)([\s\S]*?)(<\/div>)/g,
  /(<div class="footer-links-row2"[^>]*>)([\s\S]*?)(<\/div>)/g,
];

for (const lang of LANGS) {
  const files = walkHtml(lang);
  for (const file of files) {
    const norm = file.replace(/\\/g, '/');
    if (norm.includes('/ramazan/kitap/')) continue;
    const rel = norm.slice(lang.length + 1);
    const targetHref = getMatchTarget(lang, rel);
    let html = fs.readFileSync(file, 'utf8');
    const orig = html;
    for (const re of BLOCK_RES) {
      html = html.replace(re, (_, open, inner, close) => `${open}${markLinksInBlock(inner, targetHref)}${close}`);
    }
    if (html !== orig) {
      fs.writeFileSync(file, html, 'utf8');
      updated++;
    }
  }
}

console.log(`Updated active-nav-link & aria-current="page" in ${updated} HTML files.`);

import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, BLOGS_DIR, KURUMSAL_PAGES, APP_PAGES } from './config.mjs';
import { escapeHtml } from './md.mjs';

const TARGET_LANGS = ['ar', 'de', 'en', 'es', 'fr', 'id', 'ms', 'ru'];

function parseMdBlocks(filePath) {
  let raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  // Son istatistik bloğunu dil-bağımsız kaldır (--- + > **...**)
  raw = raw.replace(/\n+---\s*\n+> \*\*[^\n]+\*\*:?[^\n]*\s*$/i, '\n');
  raw = raw.replace(/\n+> \*\*[^\n]+\*\*:?[^\n]*\s*$/i, '\n');

  let title = '';
  let desc = '';
  const hdr = raw.match(/^# ([^\n]+)\n+(> [^\n]+\n+)+---\s*\n+/);
  if (hdr) {
    title = hdr[1].trim();
    const lines = hdr[0].split('\n').filter((l) => l.startsWith('> '));
    const descLine = lines.length >= 2 ? lines[1] : '';
    const dm = descLine.match(/\*\*[^*]+\*\*\s*:?\s*(.+)$/);
    if (dm) desc = dm[1].replace(/^\s*:\s*/, '').trim();
    raw = raw.slice(hdr[0].length);
  }

  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && l !== '---' && !l.startsWith('!['));

  const clean = (s) => s
    .replace(/^#+\s+/, '')
    .replace(/^[-*•]\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/\*\*\*/g, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();

  return { title, desc, lines: lines.map(clean).filter(Boolean) };
}

function replaceTextInRegion(htmlRegion, pairs) {
  // <script>, <style>, <svg> ve HTML etiketlerinin içine ASLA dokunma
  const tokens = htmlRegion.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>|<[^>]+>)/gi);
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok || tok.startsWith('<')) continue;
    let text = tok;
    const norm = text.replace(/\s+/g, ' ').trim();
    if (norm.length < 2) continue;

    // 1) Tam eşleşme
    let replaced = false;
    for (const [src, dst] of pairs) {
      if (norm === src) {
        const lead = text.match(/^\s*/)[0];
        const trail = text.match(/\s*$/)[0];
        text = lead + escapeHtml(dst) + trail;
        replaced = true;
        break;
      }
    }
    // 2) Uzun cümle / kısmi eşleşme (en uzun önce)
    if (!replaced && norm.length >= 12) {
      let decoded = text
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      let changed = false;
      for (const [src, dst] of pairs) {
        if (src.length < 10) continue;
        if (decoded.includes(src)) {
          decoded = decoded.split(src).join(dst);
          changed = true;
        }
      }
      if (changed) text = escapeHtml(decoded);
    }
    tokens[i] = text;
  }
  return tokens.join('');
}

let aligned = 0;
let skipped = 0;
let updated = 0;

const groups = [
  ['kurumsal', KURUMSAL_PAGES, (n) => (n === 'index' ? 'index.html' : `${n}.html`)],
  ['apps', APP_PAGES, (n) => `apps/${n}.html`],
];

for (const [group, names, outRelFn] of groups) {
  for (const name of names) {
    const trMd = parseMdBlocks(path.join(BLOGS_DIR, group, name, `${name}_tr.md`));
    for (const lang of TARGET_LANGS) {
      if (group === 'kurumsal' && name === 'index' && lang === 'ar') { aligned++; continue; }
      const targetMdPath = path.join(BLOGS_DIR, group, name, `${name}_${lang}.md`);
      const htmlPath = path.join(ROOT_DIR, lang, outRelFn(name));
      if (!fs.existsSync(targetMdPath) || !fs.existsSync(htmlPath)) continue;

      const tgMd = parseMdBlocks(targetMdPath);
      if (trMd.lines.length !== tgMd.lines.length) {
        skipped++;
        console.log(`MISMATCH ${group}/${name}_${lang}: tr=${trMd.lines.length} vs ${lang}=${tgMd.lines.length}`);
        continue;
      }
      aligned++;

      const pairs = trMd.lines
        .map((src, i) => [src, tgMd.lines[i]])
        .filter(([s, d]) => s && d && s !== d && s.length >= 2)
        .sort((a, b) => b[0].length - a[0].length);

      let html = fs.readFileSync(htmlPath, 'utf8');

      // <title> & meta/og description
      if (tgMd.title) {
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(tgMd.title)}</title>`);
        html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(tgMd.title)}">`);
        html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(tgMd.title)}">`);
      }
      if (tgMd.desc) {
        html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(tgMd.desc)}">`);
        html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(tgMd.desc)}">`);
        html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(tgMd.desc)}">`);
      }

      // Yalnızca <main>...</main> (yoksa <header>..<footer arası) metin düğümlerini güncelle
      const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
      if (mainMatch) {
        const replaced = replaceTextInRegion(mainMatch[0], pairs);
        html = html.replace(mainMatch[0], replaced);
      } else {
        const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<footer\b/i);
        if (bodyMatch) {
          const replaced = replaceTextInRegion(bodyMatch[1], pairs);
          html = html.replace(bodyMatch[1], replaced);
        }
      }

      fs.writeFileSync(htmlPath, html, 'utf8');
      updated++;
    }
  }
}

console.log(`ALIGNED=${aligned} UPDATED=${updated} SKIPPED=${skipped}`);

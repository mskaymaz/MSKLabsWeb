import fs from 'node:fs';
import path from 'node:path';
import { LANGS, UCAYLAR_DIR } from './config.mjs';

for (const lang of LANGS) {
  const L = lang.toUpperCase();
  const srcHtmlPath = path.join(UCAYLAR_DIR, `Ramadan_Journal_${L}.html`);
  const webHtmlPath = path.join(lang, 'ramazan', 'kitap', 'index.html');

  const s = fs.readFileSync(srcHtmlPath, 'utf8');
  const w = fs.readFileSync(webHtmlPath, 'utf8');

  // 1) Mevcut web kabuğu parçalarını çıkar
  const headExtra = w.match(/<meta name="viewport"[\s\S]*?rmz-only-3"\)<\/script>/);
  if (!headExtra) throw new Error(`${lang}: missing headExtra`);

  const cssAndAssets = w.match(/\/\* RMZ-STANDALONE-V3 \*\/[\s\S]*?<body>/);
  if (!cssAndAssets) throw new Error(`${lang}: missing cssAndAssets`);

  const chromeMatch = w.match(/<div id="rmzStandaloneChrome">[\s\S]*?<\/nav>\s*<\/div>/);
  if (!chromeMatch) throw new Error(`${lang}: missing rmzStandaloneChrome`);

  const zoomFnMatch = w.match(/body\.classList\.add\('reader'\);[^\n]+/);
  if (!zoomFnMatch) throw new Error(`${lang}: missing zoomFn`);

  const topLineMatch = w.match(/const top = document\.documentElement\.classList\.contains\("rmz-standalone"\)[^\n]+/);
  if (!topLineMatch) throw new Error(`${lang}: missing topLine`);

  const spreadLineMatch = w.match(/const vm=window\.__rmzViewMode[^\n]+/);
  if (!spreadLineMatch) throw new Error(`${lang}: missing spreadLine`);

  const endScripts = w.match(/<script id="rmzStandaloneInit">[\s\S]*?<\/body><\/html>/);
  if (!endScripts) throw new Error(`${lang}: missing endScripts`);

  // 2) Yeni UcAylar HTML üzerine kabuğu birleştir
  let out = s;

  // head ekstra
  out = out.replace('</title>', '</title>' + headExtra[0]);

  // CSS & assets
  out = out.replace('</style><body>', '\n' + cssAndAssets[0]);

  // body başındaki eski nav yerine rmzStandaloneChrome koy (çift nav olmasın)
  const navRe = /<nav aria-label="[^"]*">[\s\S]*?<\/nav>/;
  if (navRe.test(out)) {
    out = out.replace(navRe, chromeMatch[0]);
  } else {
    out = out.replace('<body>', '<body>\n' + chromeMatch[0]);
  }

  // Okuyucu JS yamaları
  out = out.replace("body.classList.add('reader');", zoomFnMatch[0]);
  out = out.replace('const top = nav.offsetHeight;', topLineMatch[0]);
  out = out.replace('const spread = innerWidth >= 800 && innerWidth > height;', spreadLineMatch[0]);

  // Son script blokları
  out = out.replace('</body></html>', endScripts[0]);

  fs.writeFileSync(webHtmlPath, out, 'utf8');
  console.log(`${L}: merged (${out.length} chars)`);

  // 3) PDF kopyala
  const srcPdf = path.join(UCAYLAR_DIR, `Ramadan_Journal_${L}.pdf`);
  const dstPdf = path.join(lang, 'ramazan', 'kitap', `Ramadan_Journal_${L}.pdf`);
  if (fs.existsSync(srcPdf)) {
    fs.copyFileSync(srcPdf, dstPdf);
  } else {
    console.warn(`${L}: PDF missing at ${srcPdf}`);
  }
}
console.log('ALL 9 LANGUAGES MERGED.');

import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const RMZ_META = {
  ar: { tabsAria: 'تبويبات مفكرة رمضان', readerAria: 'قارئ مفكرة رمضان', helpAria: 'معلومات', dlTitle: 'تحميل المفكرة — مفكرة رمضان 2027 | MSK Labs', dlDesc: 'حمّل مفكرة رمضان 2027 المجانية (52 صفحة HTML) واطبعها بحجم A4 PDF.' },
  de: { tabsAria: 'Ramadan-Tagebuch Tabs', readerAria: 'Ramadan-Tagebuch Leser', helpAria: 'Info', dlTitle: 'Tagebuch herunterladen — Ramadan-Tagebuch 2027 | MSK Labs', dlDesc: 'Kostenloses Ramadan-Tagebuch 2027 (52 Seiten HTML) herunterladen und als A4-PDF drucken.' },
  en: { tabsAria: 'Ramadan Journal Tabs', readerAria: 'Ramadan Journal Reader', helpAria: 'Info', dlTitle: 'Download Journal — Ramadan Journal 2027 | MSK Labs', dlDesc: 'Download the free 52-page standalone HTML Ramadan Journal 2027 and print as A4 PDF.' },
  es: { tabsAria: 'Pestañas del Diario de Ramadán', readerAria: 'Lector del Diario de Ramadán', helpAria: 'Info', dlTitle: 'Descargar diario — Diario de Ramadán 2027 | MSK Labs', dlDesc: 'Descarga gratis el Diario de Ramadán 2027 (52 páginas HTML) e imprímelo en PDF A4.' },
  fr: { tabsAria: 'Onglets du Journal du Ramadan', readerAria: 'Lecteur du Journal du Ramadan', helpAria: 'Info', dlTitle: 'Télécharger — Journal du Ramadan 2027 | MSK Labs', dlDesc: 'Téléchargez gratuitement le Journal du Ramadan 2027 (52 pages HTML) et imprimez en PDF A4.' },
  id: { tabsAria: 'Tab Jurnal Ramadan', readerAria: 'Pembaca Jurnal Ramadan', helpAria: 'Info', dlTitle: 'Unduh Jurnal — Jurnal Ramadan 2027 | MSK Labs', dlDesc: 'Unduh Jurnal Ramadan 2027 gratis (52 halaman HTML) dan cetak sebagai PDF A4.' },
  ms: { tabsAria: 'Tab Jurnal Ramadan', readerAria: 'Pembaca Jurnal Ramadan', helpAria: 'Info', dlTitle: 'Muat Turun Jurnal — Jurnal Ramadan 2027 | MSK Labs', dlDesc: 'Muat turun Jurnal Ramadan 2027 percuma (52 halaman HTML) dan cetak sebagai PDF A4.' },
  ru: { tabsAria: 'Вкладки Дневника Рамадана', readerAria: 'Читалка Дневника Рамадана', helpAria: 'Инфо', dlTitle: 'Скачать дневник — Дневник Рамадана 2027 | MSK Labs', dlDesc: 'Скачайте бесплатный Дневник Рамадана 2027 (52 страницы HTML) и распечатайте в PDF A4.' },
};

const SUBPAGES = ['index.html', 'indir.html', 'imsakiye.html', 'nasil-kullanilir.html'];
let count = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const r = ui[lang].rmz;
  const n = ui[lang].nav;
  const m = RMZ_META[lang];
  const rmzFooterLink = `<a href="/${lang}/ramazan/" style="color: #475569; text-decoration: none; margin: 0 0.35rem;" class="active-nav-link" aria-current="page">${escapeHtml(n.ramazan)}</a> |`;

  for (const sub of SUBPAGES) {
    const p = `${lang}/ramazan/${sub}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');

    // Remove legacy duplicate hreflang tags pointing to /ramazan/kitap/*.html
    h = h.replace(/\s*<link rel="alternate" hreflang="(?:tr|en|ar|x-default)" href="https:\/\/msklabs\.org\/ramazan\/(?:kitap\/(?:en|ar)\.html)?">/g, '');

    // Common header & share/tab attributes
    h = h
      .replace(/title="MSK Labs Ana Sayfa"/g, `title="MSK Labs ${escapeHtml(n.home)}"`)
      .replace(/aria-label="Ramazan Ajandası Sekmeleri"/g, `aria-label="${escapeHtml(m.tabsAria)}"`)
      .replace(/aria-label="Paylaş"/g, `aria-label="${escapeHtml(r.share)}"`)
      .replace(/title="Paylaş"/g, `title="${escapeHtml(r.share)}"`)
      .replace(/title="Link Kopyala" aria-label="Link Kopyala"/g, `title="${escapeHtml(r.copyLink)}" aria-label="${escapeHtml(r.copyLink)}"`)
      .replace(/aria-label="Bilgi"/g, `aria-label="${escapeHtml(m.helpAria)}"`)
      .replace(/aria-label="Ramazan Ajandası Okuyucu"/g, `aria-label="${escapeHtml(m.readerAria)}"`)
      .replace(/title="Ramazan Ajandası 2027"/g, `title="${escapeHtml(r.heading)}"`)
      .replace(/aria-label="Kayıt Bilgisi"/g, `aria-label="${escapeHtml(m.helpAria)}"`);

    if (sub === 'index.html') {
      h = h
        .replace(/<div class="header-page-title" id="stickyHeaderTitle">\s*<span>[\s\S]*?<\/span>\s*<\/div>/,
          `<div class="header-page-title" id="stickyHeaderTitle"><span>🌙 ${escapeHtml(n.ramazan.toUpperCase())}</span></div>`)
        .replace(/(<button id="rmzSyncNowBtn"[^>]*>)Eşitle(<\/button>)/, `$1${escapeHtml(r.sync)}$2`)
        .replace(/(<div class="rmz-help-dialog"[^>]*>\s*<p[^>]*>)[\s\S]*?(<\/p>)/, `$1${escapeHtml(r.helpText)}$2`)
        .replace(/(<p id="rmzBottomGuestNote"[^>]*>)[\s\S]*?(<\/p>)/, `$1${escapeHtml(r.guestNote)}$2`)
        .replace(/(<p class="rmz-cal-gift"[^>]*>)[\s\S]*?(<\/p>)/, `$1${escapeHtml(r.giftNote)}$2`);
    }

    if (sub === 'indir.html') {
      h = h
        .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(m.dlDesc)}">`)
        .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(m.dlTitle)}">`)
        .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(m.dlDesc)}">`);
    }

    // Ensure Ramazan link exists in footer-links-row1 and is marked active
    if (h.includes('footer-links-row1') && !h.match(/<div class="footer-links-row1"[\s\S]*?\/ramazan\//)) {
      const re = new RegExp(`(<div class="footer-links-row1"[^>]*>[\\s\\S]*?<a href="/${lang}/"[^>]*>[^<]+</a>\\s*\\|\\s*)(<a href="/${lang}/blog/")`);
      h = h.replace(re, `$1${rmzFooterLink}\n    $2`);
    }

    fs.writeFileSync(p, h, 'utf8');
    count++;
  }
}

console.log(`2/15 ramazan/ fixed across ${count} files.`);

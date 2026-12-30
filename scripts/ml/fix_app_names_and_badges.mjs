import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const L = {
  ar: {
    appVer: 'إصدار التطبيق:',
    uiTr: 'واجهة التطبيق: التركية (لغات أخرى قريبًا)',
    uiTrMulti: 'واجهة التطبيق: التركية (دعم متعدد اللغات جاهز)',
    meanings: {
      haydinamaza: 'هيّا إلى الصلاة',
      rekatsay: 'عدّاد الركعات',
      enyakin: 'الأقرب',
      gcpiluyari: 'تنبيه البطارية',
    },
  },
  de: {
    appVer: 'App-Version:',
    uiTr: 'App-Sprache: Türkisch (weitere bald)',
    uiTrMulti: 'App-Sprache: Türkisch (mehrsprachig bereit)',
    meanings: {
      haydinamaza: 'Auf zum Gebet',
      rekatsay: 'Rakaat-Zähler',
      enyakin: 'Nächstgelegen',
      gcpiluyari: 'Akku-Warnung',
    },
  },
  en: {
    appVer: 'App Version:',
    uiTr: 'App Interface: Turkish (more languages soon)',
    uiTrMulti: 'App Interface: Turkish (multilingual ready)',
    meanings: {
      haydinamaza: "Let's Pray",
      rekatsay: 'Rakat Counter',
      enyakin: 'Nearest',
      gcpiluyari: 'Battery Alert',
    },
  },
  es: {
    appVer: 'Versión de la app:',
    uiTr: 'Interfaz: Turco (más idiomas pronto)',
    uiTrMulti: 'Interfaz: Turco (listo para varios idiomas)',
    meanings: {
      haydinamaza: 'Vamos a orar',
      rekatsay: 'Contador de rakats',
      enyakin: 'Más cercano',
      gcpiluyari: 'Alerta de batería',
    },
  },
  fr: {
    appVer: 'Version de l’app :',
    uiTr: 'Interface : Turc (autres langues bientôt)',
    uiTrMulti: 'Interface : Turc (prêt multilingue)',
    meanings: {
      haydinamaza: 'Allons prier',
      rekatsay: 'Compteur de rakats',
      enyakin: 'Le plus proche',
      gcpiluyari: 'Alerte batterie',
    },
  },
  id: {
    appVer: 'Versi Aplikasi:',
    uiTr: 'Bahasa Aplikasi: Turki (segera bahasa lain)',
    uiTrMulti: 'Bahasa Aplikasi: Turki (siap multibahasa)',
    meanings: {
      haydinamaza: 'Ayo Salat',
      rekatsay: 'Penghitung Rakaat',
      enyakin: 'Terdekat',
      gcpiluyari: 'Peringatan Baterai',
    },
  },
  ms: {
    appVer: 'Versi Aplikasi:',
    uiTr: 'Bahasa Aplikasi: Turki (bahasa lain menyusul)',
    uiTrMulti: 'Bahasa Aplikasi: Turki (sedia pelbagai bahasa)',
    meanings: {
      haydinamaza: 'Jom Solat',
      rekatsay: 'Pengira Rakaat',
      enyakin: 'Terdekat',
      gcpiluyari: 'Amaran Bateri',
    },
  },
  ru: {
    appVer: 'Версия приложения:',
    uiTr: 'Интерфейс приложения: турецкий (скоро другие языки)',
    uiTrMulti: 'Интерфейс приложения: турецкий (готов к мультиязычности)',
    meanings: {
      haydinamaza: 'Пора на намаз',
      rekatsay: 'Счётчик ракатов',
      enyakin: 'Ближайшие',
      gcpiluyari: 'Сигнал батареи',
    },
  },
};

const APP_PAGES = ['haydinamaza.html', 'rekatsay.html', 'date_counter.html', 'librarya.html', 'deskpilot.html', 'enyakin.html', 'gcpiluyari.html'];
let touched = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const d = L[lang];

  // 1. Update app detail pages (badges + version + H1 meaning in parentheses)
  for (const file of APP_PAGES) {
    const p = `${lang}/apps/${file}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');

    h = h
      .replace(/Uygulama Versiyonu:/g, escapeHtml(d.appVer))
      .replace(/TR \(Aktif\)/g, escapeHtml(d.uiTr))
      .replace(/<strong class="status-tag active">TR \([^<]*\)<\/strong>/g, `<strong class="status-tag active">${escapeHtml(d.uiTrMulti)}</strong>`);

    const subStyle = ' <span style="font-size:0.62em;font-weight:500;opacity:0.78;">($1)</span>';
    if (file === 'haydinamaza.html' && !h.includes(d.meanings.haydinamaza)) {
      h = h.replace(/(<h1[^>]*>)(\s*HaydiNamaza\s*)(<\/h1>)/, `$1$2${subStyle.replace('$1', escapeHtml(d.meanings.haydinamaza))}$3`);
    }
    if (file === 'rekatsay.html' && !h.includes(d.meanings.rekatsay)) {
      h = h.replace(/(<h1[^>]*>)(\s*RekatSay\s*)(<\/h1>)/, `$1$2${subStyle.replace('$1', escapeHtml(d.meanings.rekatsay))}$3`);
    }
    if (file === 'enyakin.html' && !h.includes(d.meanings.enyakin)) {
      h = h.replace(/(<h1[^>]*>)([\s\S]*?En Yakın[\s\S]*?)(<\/h1>)/, `$1$2${subStyle.replace('$1', escapeHtml(d.meanings.enyakin))}$3`);
    }
    if (file === 'gcpiluyari.html' && !h.includes(d.meanings.gcpiluyari)) {
      h = h.replace(/(<h1[^>]*>)([\s\S]*?Pil Uyarı[\s\S]*?)(<\/h1>)/, `$1$2${subStyle.replace('$1', escapeHtml(d.meanings.gcpiluyari))}$3`);
    }

    fs.writeFileSync(p, h, 'utf8');
    touched++;
  }

  // 2. Also add subtle sub-label meaning on apps.html cards for the 4 meaningful Turkish names
  const ap = `${lang}/apps.html`;
  if (fs.existsSync(ap)) {
    let h = fs.readFileSync(ap, 'utf8');
    const mkSub = (m) => `<span class="app-name-sub" style="display:block; font-size:0.70em; font-weight:400; opacity:0.85; margin-top:2px;">(${escapeHtml(m)})</span>`;
    h = h
      .replace(/<h3 class="app-name">HaydiNamaza<\/h3>/, `<h3 class="app-name">HaydiNamaza${mkSub(d.meanings.haydinamaza)}</h3>`)
      .replace(/<h3 class="app-name">RekatSay<\/h3>/, `<h3 class="app-name">RekatSay${mkSub(d.meanings.rekatsay)}</h3>`)
      .replace(/<h3 class="app-name">En Yakın<\/h3>/, `<h3 class="app-name">En Yakın${mkSub(d.meanings.enyakin)}</h3>`)
      .replace(/<h3 class="app-name">GÇ Pil Uyarı<\/h3>/, `<h3 class="app-name">GÇ Pil Uyarı${mkSub(d.meanings.gcpiluyari)}</h3>`);
    fs.writeFileSync(ap, h, 'utf8');
    touched++;
  }
}

console.log(`Updated TR badge, App Version, and parenthetical app meanings in ${touched} files.`);

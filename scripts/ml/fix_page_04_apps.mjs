import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const APPS_UI = {
  ar: {
    jsonDesc: 'محفظة برمجيات MSK Labs المستقلة للجوال وسطح المكتب والويب.',
    mobileSol: 'حل للجوال', desktopSys: 'نظام سطح المكتب', desktopWin: 'نظام سطح المكتب (Windows)', webApp: 'تطبيق ويب',
    live: 'متاح', dev: 'قيد التطوير', free: 'مجاني.', freeDemo: 'تجربة مجانية',
    dlApp: 'تحميل التطبيق', dlOpts: 'خيارات التحميل', guidePdf: 'دليل الاستخدام (PDF)',
    status: 'الحالة:', quickDl: 'تحميل سريع', langStatus: 'حالة اللغة:',
    accessGuide: 'خيارات الوصول والدليل', subDate: '(عداد التاريخ والأهداف)',
  },
  de: {
    jsonDesc: 'Unabhängiges Mobil-, Desktop- und Web-Softwareportfolio von MSK Labs.',
    mobileSol: 'Mobile Lösung', desktopSys: 'Desktop-System', desktopWin: 'Desktop-System (Windows)', webApp: 'Web-Anwendung',
    live: 'Verfügbar', dev: 'In Entwicklung', free: 'Kostenlos.', freeDemo: 'Kostenlose Demo',
    dlApp: 'App herunterladen', dlOpts: 'Download-Optionen', guidePdf: 'Benutzerhandbuch (PDF)',
    status: 'Status:', quickDl: 'Schneller Download', langStatus: 'Sprachstatus:',
    accessGuide: 'Zugriff & Handbuch', subDate: '(Datums- & Zielzähler)',
  },
  en: {
    jsonDesc: 'MSK Labs independent mobile, desktop, and web software portfolio.',
    mobileSol: 'Mobile Solution', desktopSys: 'Desktop System', desktopWin: 'Desktop System (Windows)', webApp: 'Web Application',
    live: 'Live', dev: 'In Progress', free: 'Free.', freeDemo: 'Free Demo',
    dlApp: 'Download App', dlOpts: 'Download Options', guidePdf: 'User Guide (PDF)',
    status: 'Status:', quickDl: 'Quick Download', langStatus: 'Language Status:',
    accessGuide: 'Access & Guide Options', subDate: '(Date & Goal Counter)',
  },
  es: {
    jsonDesc: 'Portafolio independiente de software móvil, escritorio y web de MSK Labs.',
    mobileSol: 'Solución móvil', desktopSys: 'Sistema de escritorio', desktopWin: 'Sistema de escritorio (Windows)', webApp: 'Aplicación web',
    live: 'Publicado', dev: 'En desarrollo', free: 'Gratuito.', freeDemo: 'Demo gratuita',
    dlApp: 'Descargar app', dlOpts: 'Opciones de descarga', guidePdf: 'Guía de uso (PDF)',
    status: 'Estado:', quickDl: 'Descarga rápida', langStatus: 'Estado del idioma:',
    accessGuide: 'Acceso y guía', subDate: '(Contador de Fechas y Metas)',
  },
  fr: {
    jsonDesc: 'Portfolio indépendant de logiciels mobiles, bureau et web de MSK Labs.',
    mobileSol: 'Solution mobile', desktopSys: 'Système bureau', desktopWin: 'Système bureau (Windows)', webApp: 'Application web',
    live: 'Publié', dev: 'En développement', free: 'Gratuit.', freeDemo: 'Démo gratuite',
    dlApp: 'Télécharger l’app', dlOpts: 'Options de téléchargement', guidePdf: 'Guide d’utilisation (PDF)',
    status: 'Statut :', quickDl: 'Téléchargement rapide', langStatus: 'Statut des langues :',
    accessGuide: 'Accès et guide', subDate: '(Compteur de Dates & Objectifs)',
  },
  id: {
    jsonDesc: 'Portofolio perangkat lunak seluler, desktop, dan web independen MSK Labs.',
    mobileSol: 'Solusi Seluler', desktopSys: 'Sistem Desktop', desktopWin: 'Sistem Desktop (Windows)', webApp: 'Aplikasi Web',
    live: 'Rilis', dev: 'Dalam Proses', free: 'Gratis.', freeDemo: 'Demo Gratis',
    dlApp: 'Unduh Aplikasi', dlOpts: 'Opsi Unduhan', guidePdf: 'Panduan Pengguna (PDF)',
    status: 'Status:', quickDl: 'Unduh Cepat', langStatus: 'Status Bahasa:',
    accessGuide: 'Akses & Panduan', subDate: '(Penghitung Tanggal & Target)',
  },
  ms: {
    jsonDesc: 'Portfolio perisian mudah alih, desktop dan web bebas MSK Labs.',
    mobileSol: 'Penyelesaian Mudah Alih', desktopSys: 'Sistem Desktop', desktopWin: 'Sistem Desktop (Windows)', webApp: 'Aplikasi Web',
    live: 'Diterbitkan', dev: 'Dalam Pembangunan', free: 'Percuma.', freeDemo: 'Demo Percuma',
    dlApp: 'Muat Turun Aplikasi', dlOpts: 'Pilihan Muat Turun', guidePdf: 'Panduan Pengguna (PDF)',
    status: 'Status:', quickDl: 'Muat Turun Pantas', langStatus: 'Status Bahasa:',
    accessGuide: 'Akses & Panduan', subDate: '(Pengira Tarikh & Sasaran)',
  },
  ru: {
    jsonDesc: 'Независимое портфолио мобильных, настольных и веб-приложений MSK Labs.',
    mobileSol: 'Мобильное решение', desktopSys: 'Настольная система', desktopWin: 'Настольная система (Windows)', webApp: 'Веб-приложение',
    live: 'Опубликовано', dev: 'В разработке', free: 'Бесплатно.', freeDemo: 'Бесплатная демо',
    dlApp: 'Скачать приложение', dlOpts: 'Варианты загрузки', guidePdf: 'Руководство (PDF)',
    status: 'Статус:', quickDl: 'Быстрая загрузка', langStatus: 'Статус языков:',
    accessGuide: 'Доступ и руководство', subDate: '(Счётчик дат и целей)',
  },
};

const APP_SLUGS = ['haydinamaza.html','rekatsay.html','date_counter.html','librarya.html','deskpilot.html','enyakin.html','gcpiluyari.html'];
let count = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const a = APPS_UI[lang];
  const n = ui[lang].nav;

  // 1. apps.html
  {
    const p = `${lang}/apps.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/title="MSK Labs Ana Sayfa"/g, `title="MSK Labs ${escapeHtml(n.home)}"`)
      .replace(/"name":"Uygulamalarımız \| MSK Labs"/g, `"name":"${n.apps} | MSK Labs"`)
      .replace(/"description":"MSK Labs bağımsız mobil, masaüstü ve web yazılım portföyü\."/g, `"description":"${a.jsonDesc}"`);
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }

  // 2. All 7 app detail pages
  for (const slug of APP_SLUGS) {
    const p = `${lang}/apps/${slug}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/title="MSK Labs Ana Sayfa"/g, `title="MSK Labs ${escapeHtml(n.home)}"`)
      .replace(/<div class="header-page-title" id="stickyHeaderTitle">\s*<span>[\s\S]*?<\/span>\s*<\/div>/,
        `<div class="header-page-title" id="stickyHeaderTitle"><span>📱 ${escapeHtml(n.apps.toUpperCase())}</span></div>`)
      .replace(/Mobil Çözüm/g, escapeHtml(a.mobileSol))
      .replace(/Masaüstü Sistem \(Windows\)/g, escapeHtml(a.desktopWin))
      .replace(/Masaüstü Sistem/g, escapeHtml(a.desktopSys))
      .replace(/Web Uygulaması/g, escapeHtml(a.webApp))
      .replace(/Yapım Aşamasında/g, escapeHtml(a.dev))
      .replace(/\bYayında\b/g, escapeHtml(a.live))
      .replace(/Ücretsiz Demo/g, escapeHtml(a.freeDemo))
      .replace(/Ücretsizdir\./g, escapeHtml(a.free))
      .replace(/Uygulamayı İndir/g, escapeHtml(a.dlApp))
      .replace(/İndirme Seçenekleri/g, escapeHtml(a.dlOpts))
      .replace(/Erişim &amp; Kılavuz Seçenekleri/g, escapeHtml(a.accessGuide))
      .replace(/Kullanım Kılavuzu \(PDF\)/g, escapeHtml(a.guidePdf))
      .replace(/Hızlı İndirme/g, escapeHtml(a.quickDl))
      .replace(/Dil Durumu:/g, escapeHtml(a.langStatus))
      .replace(/Durum:/g, escapeHtml(a.status))
      .replace(/\(Tarih &amp; Hedef Sayacı\)/g, escapeHtml(a.subDate));
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }
}

console.log(`4/15 apps/ updated across ${count} files (expected 64).`);

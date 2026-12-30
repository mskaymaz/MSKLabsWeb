import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const TR_LEFT = {
  ar: {
    printAria: 'طباعة',
    cookieSettings: 'إعدادات ملفات الارتباط',
    privacyBar: 'إطار الخصوصية وحماية البيانات العام',
    cookiesBar: 'إدارة شفافة لملفات الارتباط والتفضيلات',
    kvkkBar: 'إشعار المعلومات بموجب المادة 10 من القانون رقم 6698',
    termsBar: 'الاتفاقية الإطارية العامة',
    destekBounce: 'تعذر الوصول إلى خادم البريد الإلكتروني الذي أدخلته. تم إرسال طلبك إلى إدارتنا، لكن قد لا تصلك رسالة تأكيد بسبب البريد غير الصالح.',
  },
  de: {
    printAria: 'Drucken',
    cookieSettings: 'Cookie-Einstellungen',
    privacyBar: 'Allgemeiner Datenschutz- und Privatsphärerahmen',
    cookiesBar: 'Transparente Cookie- und Präferenzverwaltung',
    kvkkBar: 'Informationshinweis gemäß Artikel 10 des Gesetzes Nr. 6698',
    termsBar: 'Allgemeiner Rahmenvertrag',
    destekBounce: 'Der angegebene E-Mail-Server war nicht erreichbar. Ihre Anfrage wurde übermittelt, eine Bestätigung kann jedoch nicht zugestellt werden.',
  },
  en: {
    printAria: 'Print',
    cookieSettings: 'Cookie Settings',
    privacyBar: 'General Privacy and Data Protection Framework',
    cookiesBar: 'Transparent Cookie and Preference Management',
    kvkkBar: 'Disclosure Notice under Article 10 of Law No. 6698',
    termsBar: 'General Umbrella Agreement',
    destekBounce: 'Your email server could not be reached. Your request has been sent to our team, but we may not be able to reply due to an invalid email address.',
  },
  es: {
    printAria: 'Imprimir',
    cookieSettings: 'Configuración de cookies',
    privacyBar: 'Marco general de privacidad y protección de datos',
    cookiesBar: 'Gestión transparente de cookies y preferencias',
    kvkkBar: 'Aviso informativo conforme al artículo 10 de la Ley n.º 6698',
    termsBar: 'Contrato marco general',
    destekBounce: 'No se pudo acceder al servidor de correo indicado. Tu solicitud fue enviada, pero no podremos responder si el correo no es válido.',
  },
  fr: {
    printAria: 'Imprimer',
    cookieSettings: 'Paramètres des cookies',
    privacyBar: 'Cadre général de confidentialité et de protection des données',
    cookiesBar: 'Gestion transparente des cookies et préférences',
    kvkkBar: 'Notice d’information au titre de l’article 10 de la loi n° 6698',
    termsBar: 'Contrat-cadre général',
    destekBounce: 'Le serveur de messagerie saisi est inaccessible. Votre demande a été transmise, mais aucune réponse ne pourra être envoyée si l’adresse est invalide.',
  },
  id: {
    printAria: 'Cetak',
    cookieSettings: 'Pengaturan Cookie',
    privacyBar: 'Kerangka Umum Privasi dan Perlindungan Data',
    cookiesBar: 'Pengelolaan Cookie dan Preferensi yang Transparan',
    kvkkBar: 'Pemberitahuan Informasi berdasarkan Pasal 10 UU No. 6698',
    termsBar: 'Perjanjian Kerangka Umum',
    destekBounce: 'Server email Anda tidak dapat dijangkau. Permintaan telah terkirim, namun balasan mungkin tidak sampai karena alamat email tidak valid.',
  },
  ms: {
    printAria: 'Cetak',
    cookieSettings: 'Tetapan Kuki',
    privacyBar: 'Rangka Kerja Umum Privasi dan Perlindungan Data',
    cookiesBar: 'Pengurusan Kuki dan Keutamaan yang Telus',
    kvkkBar: 'Notis Makluman di bawah Perkara 10 Undang-Undang No. 6698',
    termsBar: 'Perjanjian Rangka Umum',
    destekBounce: 'Pelayan e-mel anda tidak dapat dicapai. Permintaan anda telah dihantar, tetapi balasan mungkin tidak sampai kerana e-mel tidak sah.',
  },
  ru: {
    printAria: 'Печать',
    cookieSettings: 'Настройки cookie',
    privacyBar: 'Общая политика конфиденциальности и защиты данных',
    cookiesBar: 'Прозрачное управление cookie и настройками',
    kvkkBar: 'Уведомление по статье 10 Закона № 6698',
    termsBar: 'Общее рамочное соглашение',
    destekBounce: 'Не удалось связаться с указанным почтовым сервером. Запрос отправлен, но ответ может не дойти из-за неверного адреса.',
  },
};

const ICON_MAP = {
  vitrin: '📱',
  privacy: '🔒',
  cookies: '🍪',
  kvkk: '⚖️',
  terms: '📜',
};

let count = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const t = TR_LEFT[lang];
  const n = ui[lang].nav;

  const pageSpecs = [
    ['vitrin.html', `${ICON_MAP.vitrin} ${n.showcase.toUpperCase()}`],
    ['privacy.html', `${ICON_MAP.privacy} ${n.privacy.toUpperCase()}`],
    ['cookies.html', `${ICON_MAP.cookies} ${n.cookies.toUpperCase()}`],
    ['kvkk.html', `${ICON_MAP.kvkk} ${n.kvkk.toUpperCase()}`],
    ['terms.html', `${ICON_MAP.terms} ${n.terms.toUpperCase()}`],
  ];

  for (const [file, headerTitle] of pageSpecs) {
    const p = `${lang}/${file}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<div class="header-page-title" id="stickyHeaderTitle">\s*<span>[\s\S]*?<\/span>\s*<\/div>/,
        `<div class="header-page-title" id="stickyHeaderTitle"><span>${escapeHtml(headerTitle)}</span></div>`)
      .replace(/aria-label="Yazdır"/g, `aria-label="${escapeHtml(t.printAria)}"`)
      .replace(/Genel Mahremiyet ve Veri Koruma Çerçevesi/g, escapeHtml(t.privacyBar))
      .replace(/Şeffaf Çerez ve Tercih Yönetimi/g, escapeHtml(t.cookiesBar))
      .replace(/6698 Sayılı Kanun Madde 10 Kapsamında Bilgilendirme/g, escapeHtml(t.kvkkBar))
      .replace(/Genel Çatı Sözleşme/g, escapeHtml(t.termsBar))
      .replace(/<span class="lang-tr">Çerez Ayarları<\/span>/g, `<span>${escapeHtml(t.cookieSettings)}</span>`);
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }

  // destek.html bounce warning
  const dp = `${lang}/destek.html`;
  if (fs.existsSync(dp)) {
    let h = fs.readFileSync(dp, 'utf8');
    h = h.replace(
      /Girdiğiniz e-posta sunucusuna ulaşılamadı\.[^<]*/,
      escapeHtml(t.destekBounce),
    );
    fs.writeFileSync(dp, h, 'utf8');
    count++;
  }
}

console.log(`Updated header titles, meta bars, buttons, and destek notice across ${count} files.`);

import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { stripStatsAndMeta, markdownToHtml, escapeHtml } from './md.mjs';

const BLOGS_KURUMSAL = 'D:/Code/mskaymaz/blogs/kurumsal';
const LEGAL_PAGES = ['privacy', 'cookies', 'kvkk', 'terms'];

const META_LABELS = {
  ar: { print: 'طباعة / PDF', updated: 'آخر تحديث وتاريخ السريان:', scope: 'نطاق التطبيق:', scopeText: '<code>msklabs.org</code> منصة الويب وجميع النطاقات الفرعية ومنظومة البرمجيات المستقلة.' },
  de: { print: 'PDF / Drucken', updated: 'Letzte Aktualisierung & Gültigkeit:', scope: 'Geltungsbereich:', scopeText: '<code>msklabs.org</code> Webplattform, alle Subdomains und das unabhängige Software-Ökosystem.' },
  en: { print: 'PDF / Print', updated: 'Last Updated & Effective Date:', scope: 'Scope:', scopeText: '<code>msklabs.org</code> web platform, all subdomains, and independent software ecosystem.' },
  es: { print: 'PDF / Imprimir', updated: 'Última actualización y vigencia:', scope: 'Ámbito de aplicación:', scopeText: 'Plataforma web <code>msklabs.org</code>, todos sus subdominios y ecosistema de software.' },
  fr: { print: 'PDF / Imprimer', updated: 'Dernière mise à jour et entrée en vigueur :', scope: 'Périmètre :', scopeText: 'Plateforme web <code>msklabs.org</code>, sous-domaines et écosystème logiciel indépendant.' },
  id: { print: 'PDF / Cetak', updated: 'Pembaruan Terakhir & Tanggal Berlaku:', scope: 'Cakupan Aplikasi:', scopeText: 'Platform web <code>msklabs.org</code>, semua subdomain, dan ekosistem perangkat lunak independen.' },
  ms: { print: 'PDF / Cetak', updated: 'Kemas Kini Terakhir & Tarikh Kuat Kuasa:', scope: 'Skop Aplikasi:', scopeText: 'Platform web <code>msklabs.org</code>, semua subdomain dan ekosistem perisian bebas.' },
  ru: { print: 'PDF / Печать', updated: 'Последнее обновление и дата вступления в силу:', scope: 'Область применения:', scopeText: 'Веб-платформа <code>msklabs.org</code>, все поддомены и независимая экосистема ПО.' },
};

const FAQ_UI = {
  ar: { ph: 'اكتب سؤالاً أو كلمة مفتاحية...', cta: 'الذهاب إلى مركز الدعم والطلبات', empty: 'لم يتم العثور على نتائج مطابقة.' },
  de: { ph: 'Frage oder Stichwort eingeben...', cta: 'Zum Support- & Anfragezentrum', empty: 'Keine passenden Ergebnisse gefunden.' },
  en: { ph: 'Type a question or keyword...', cta: 'Go to Support & Request Center', empty: 'No matching results found.' },
  es: { ph: 'Escribe una pregunta o palabra clave...', cta: 'Ir al Centro de Soporte', empty: 'No se encontraron resultados.' },
  fr: { ph: 'Saisissez une question ou un mot-clé...', cta: 'Aller au centre de support', empty: 'Aucun résultat trouvé.' },
  id: { ph: 'Ketik pertanyaan atau kata kunci...', cta: 'Buka Pusat Dukungan', empty: 'Tidak ada hasil yang cocok.' },
  ms: { ph: 'Taip soalan atau kata kunci...', cta: 'Pergi ke Pusat Sokongan', empty: 'Tiada hasil ditemui.' },
  ru: { ph: 'Введите вопрос или ключевое слово...', cta: 'Перейти в центр поддержки', empty: 'Ничего не найдено.' },
  tr: { ph: 'Soru veya anahtar kelime yazın...', cta: 'Destek & Talep Merkezi\'ne Git', empty: 'Aradığınız kriterlere uygun sonuç bulunamadı.' },
};

let legalUpdated = 0;
let faqUpdated = 0;

for (const lang of LANGS) {
  if (lang !== 'tr') {
    const ml = META_LABELS[lang];
    for (const page of LEGAL_PAGES) {
      const mdPath = `${BLOGS_KURUMSAL}/${page}/${page}_${lang}.md`;
      const htmlPath = `${lang}/${page}.html`;
      if (!fs.existsSync(mdPath) || !fs.existsSync(htmlPath)) continue;

      const rawMd = fs.readFileSync(mdPath, 'utf8');
      const { body } = stripStatsAndMeta(rawMd);
      // Remove duplicate top H1 + print/badge line from md body since page already renders H1 + legal-meta-bar
      const cleanedBody = body
        .replace(/^# [^\n]+\n+/m, '')
        .replace(/^(?:🛡️|🍪|⚖️|📜|🖨️)[^\n]*\n+/gm, '')
        .trim();
      const rendered = markdownToHtml(cleanedBody);

      let html = fs.readFileSync(htmlPath, 'utf8');
      const footerMeta = `\n      <div class="legal-footer-meta">\n        <div>📅 <strong>${escapeHtml(ml.updated)}</strong> 30.10.2026</div>\n        <div style="margin-top:4px;">🌐 <strong>${escapeHtml(ml.scope)}</strong> ${ml.scopeText}</div>\n      </div>\n    `;

      // Replace print button label
      html = html.replace(/(<button[^>]*class="print-btn"[^>]*>[\s\S]*?<span[^>]*>)[^<]*(<\/span>)/, `$1${escapeHtml(ml.print)}$2`);

      // Replace inner content of .static-page-card.legal-content up to closing </div> before </main>
      const cardRe = /(<div class="static-page-card[^"]*">)[\s\S]*?(<\/div>\s*<\/main>)/;
      if (cardRe.test(html)) {
        html = html.replace(cardRe, `$1\n${rendered}${footerMeta}$2`);
        fs.writeFileSync(htmlPath, html, 'utf8');
        legalUpdated++;
      }
    }
  }

  // Update faq.html UI strings & ensure path-based language detection
  const faqPath = `${lang}/faq.html`;
  if (fs.existsSync(faqPath)) {
    const fu = FAQ_UI[lang];
    let h = fs.readFileSync(faqPath, 'utf8');
    h = h
      .replace(/placeholder="[^"]*"(\s*oninput="filterFaq\(\)")/, `placeholder="${escapeHtml(fu.ph)}"$1`)
      .replace(/(<a[^>]*id="supportCtaBtn"[^>]*>[\s\S]*?<span[^>]*>)[^<]*(<\/span>)/, `$1${escapeHtml(fu.cta)}$2`);
    if (lang !== 'tr') {
      h = h.replace(
        /const langDb = FAQ_DATABASE\[lang\] \|\| FAQ_DATABASE\['tr'\];/,
        `const langDb = FAQ_DATABASE[lang] || FAQ_DATABASE['en'];`,
      );
      h = h.replace(
        /const currentLang = localStorage\.getItem\('user_lang'\) \|\| 'tr';/,
        `const currentLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase().slice(0, 2);`,
      );
    }
    fs.writeFileSync(faqPath, h, 'utf8');
    faqUpdated++;
  }
}

console.log(`Done: legalUpdated=${legalUpdated} (expected 32), faqUpdated=${faqUpdated}`);

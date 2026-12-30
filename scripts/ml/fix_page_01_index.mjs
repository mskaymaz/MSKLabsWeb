import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const INDEX_FIX = {
  ar: {
    desc: 'MSK Labs فريق تقني مستقل يطوّر تطبيقات جوال ومكتبية وويب سهلة الاستخدام وآمنة وتحترم الخصوصية.',
    logoAlt: 'MSK Labs - برمجيات سهلة الاستخدام وآمنة وتحترم الخصوصية',
    moreText: 'للتعرف عن قرب على MSK Labs، وعلى أسلوب عملنا، وأهدافنا، والأعمال التي ننجزها:',
    readMore: 'اقرأ المزيد ←',
  },
  de: {
    desc: 'MSK Labs ist ein unabhängiges Technikteam, das benutzerfreundliche, sichere und datenschutzorientierte Mobil-, Desktop- und Web-Apps entwickelt.',
    logoAlt: 'MSK Labs - Benutzerorientierte, sichere und datenschutzfreundliche Software',
    moreText: 'Um MSK Labs, unsere Arbeitsweise, unsere Ziele und unsere Projekte näher kennenzulernen:',
    readMore: 'Weiterlesen →',
  },
  en: {
    desc: 'MSK Labs is an independent technology team developing user-friendly, secure, and privacy-focused mobile, desktop, and web applications.',
    logoAlt: 'MSK Labs - User-Centered, Secure, and Privacy-Focused Software',
    moreText: 'To get to know MSK Labs, our working approach, our goals, and our projects more closely:',
    readMore: 'Read More →',
  },
  es: {
    desc: 'MSK Labs es un equipo tecnológico independiente que desarrolla aplicaciones móviles, de escritorio y web seguras y centradas en la privacidad.',
    logoAlt: 'MSK Labs - Software seguro, fácil de usar y centrado en la privacidad',
    moreText: 'Para conocer más de cerca MSK Labs, nuestro enfoque de trabajo, nuestros objetivos y nuestros proyectos:',
    readMore: 'Leer más →',
  },
  fr: {
    desc: 'MSK Labs est une équipe technologique indépendante qui conçoit des applications mobiles, bureautiques et web sûres et respectueuses de la vie privée.',
    logoAlt: 'MSK Labs - Logiciels centrés sur l’utilisateur, sûrs et respectueux de la vie privée',
    moreText: 'Pour découvrir plus en détail MSK Labs, notre méthode de travail, nos objectifs et nos réalisations :',
    readMore: 'En savoir plus →',
  },
  id: {
    desc: 'MSK Labs adalah tim teknologi independen yang mengembangkan aplikasi seluler, desktop, dan web yang aman, ramah pengguna, dan menjaga privasi.',
    logoAlt: 'MSK Labs - Perangkat Lunak Aman, Ramah Pengguna, dan Berfokus pada Privasi',
    moreText: 'Untuk mengenal lebih dekat MSK Labs, pendekatan kerja, tujuan, dan karya kami:',
    readMore: 'Selengkapnya →',
  },
  ms: {
    desc: 'MSK Labs ialah pasukan teknologi bebas yang membangunkan aplikasi mudah alih, desktop dan web yang selamat, mesra pengguna dan menjaga privasi.',
    logoAlt: 'MSK Labs - Perisian Mesra Pengguna, Selamat dan Berfokuskan Privasi',
    moreText: 'Untuk mengenali MSK Labs, pendekatan kerja, matlamat dan hasil kerja kami dengan lebih dekat:',
    readMore: 'Baca Lagi →',
  },
  ru: {
    desc: 'MSK Labs — независимая технологическая команда, разрабатывающая удобные, безопасные и конфиденциальные мобильные, настольные и веб-приложения.',
    logoAlt: 'MSK Labs - Ориентированное на пользователя, безопасное и конфиденциальное ПО',
    moreText: 'Чтобы ближе познакомиться с MSK Labs, нашим подходом к работе, целями и проектами:',
    readMore: 'Подробнее →',
  },
};

let count = 0;
for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const f = INDEX_FIX[lang];
  const n = ui[lang].nav;
  const u = ui[lang].ui;
  const p = `${lang}/index.html`;
  let h = fs.readFileSync(p, 'utf8');
  h = h
    .replace(/"description": "MSK Labs; kullanıcı dostu,[^"]*"/, `"description": "${f.desc}"`)
    .replace(/title="MSK Labs Ana Sayfa"/g, `title="MSK Labs ${escapeHtml(n.home)}"`)
    .replace(/title="Duyurular &amp; Kampanyalar" aria-label="Duyurular"/g, `title="${escapeHtml(u.announcements)}" aria-label="${escapeHtml(u.announcements)}"`)
    .replace(/alt="MSK Labs - Kullanıcı Odaklı, Güvenli ve Gizlilik Odaklı Yazılım"/g, `alt="${escapeHtml(f.logoAlt)}"`)
    .replace(/MSK Labs hakkında bizi, çalışma anlayışımızı, hedeflerimizi ve yaptığımız çalışmaları daha yakından tanımak için:/g, escapeHtml(f.moreText))
    .replace(/>Devamını Oku →<\/a>/g, `>${escapeHtml(f.readMore)}</a>`);
  fs.writeFileSync(p, h, 'utf8');
  count++;
}
console.log('1/15 index.html fixed in', count, 'languages.');

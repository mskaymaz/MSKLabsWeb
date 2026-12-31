import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { BLOG_POSTS, LANGS } from './config.mjs';

const OUT_DIR = path.resolve('media/og');
fs.mkdirSync(OUT_DIR, { recursive: true });

const W = 1200;
const H = 630;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const RAMAZAN_TITLES = {
  ar: { title: 'مفكرة رمضان', sub: 'إمساكية 2027 • 52 صفحة • PDF' },
  de: { title: 'Ramadan-Kalender', sub: 'Gebetszeiten 2027 • 52 Seiten • PDF' },
  en: { title: 'Ramadan Journal', sub: 'Timetable 2027 • 52 Pages • PDF' },
  es: { title: 'Agenda de Ramadán', sub: 'Horarios 2027 • 52 páginas • PDF' },
  fr: { title: 'Agenda du Ramadan', sub: 'Horaires 2027 • 52 pages • PDF' },
  id: { title: 'Agenda Ramadan', sub: 'Imsakiyah 2027 • 52 Halaman • PDF' },
  ms: { title: 'Agenda Ramadan', sub: 'Imsakiyah 2027 • 52 Halaman • PDF' },
  ru: { title: 'Дневник Рамадана', sub: 'Расписание 2027 • 52 стр. • PDF' },
  tr: { title: 'Ramazan Ajandası', sub: 'İmsakiye 2027 • 52 Sayfa • PDF' },
};

const APPS = [
  { slug: 'date_counter', name: 'Date Counter', icon: 'media/date-counter/icon.png', color: '#0f766e' },
  { slug: 'deskpilot', name: 'DeskPilot', icon: 'media/deskpilot/icon.png', color: '#1e3a5f' },
  { slug: 'enyakin', name: 'EnYakın', icon: 'media/enyakin/icon.png', color: '#0369a1' },
  { slug: 'gcpiluyari', name: 'GCPilUyarı', icon: 'media/gcpiluyari/icon.svg', color: '#047857' },
  { slug: 'haydinamaza', name: 'HaydiNamaza', icon: 'media/haydinamaza/icon.png', color: '#115e59' },
  { slug: 'librarya', name: 'Librarya', icon: 'media/librarya/icon.svg', color: '#3730a3' },
  { slug: 'rekatsay', name: 'RekatSay', icon: 'media/rekatsay/icon.png', color: '#0f766e' },
];

async function makeDefault() {
  const logo = await sharp('img/MSKLabsLogo1200.jpg')
    .resize(980, 500, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .toBuffer();
  await sharp({
    create: { width: W, height: H, channels: 3, background: { r: 255, g: 255, b: 255 } },
  })
    .composite([{ input: logo, gravity: 'center' }])
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT_DIR, 'default.jpg'));
}

async function makeRamazanCards() {
  for (const lang of LANGS) {
    const t = RAMAZAN_TITLES[lang];
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0d3b38"/>
          <stop offset="100%" stop-color="#14534d"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/>
      <rect x="36" y="36" width="${W - 72}" height="${H - 72}" rx="20" fill="none" stroke="#d4af37" stroke-width="2.5" stroke-opacity="0.85"/>
      <rect x="48" y="48" width="${W - 96}" height="${H - 96}" rx="14" fill="none" stroke="#d4af37" stroke-width="1" stroke-opacity="0.45"/>
      <circle cx="600" cy="145" r="34" fill="#f5d98a"/>
      <circle cx="614" cy="135" r="30" fill="#10433f"/>
      <text x="600" y="295" text-anchor="middle" direction="${dir}" font-family="Georgia, 'Segoe UI', Arial, sans-serif" font-size="68" font-weight="700" fill="#fff8e7">${esc(t.title)}</text>
      <text x="600" y="368" text-anchor="middle" font-family="Georgia, 'Segoe UI', Arial, sans-serif" font-size="52" font-weight="700" fill="#e6c46a" letter-spacing="4">2027</text>
      <text x="600" y="440" text-anchor="middle" direction="${dir}" font-family="'Segoe UI', Arial, sans-serif" font-size="28" fill="#d9efe9">${esc(t.sub)}</text>
      <text x="600" y="540" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="600" fill="#b7d8d0" letter-spacing="2">MSK LABS • msklabs.org</text>
    </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(path.join(OUT_DIR, `ramazan-${lang}.jpg`));
  }
}

async function makeAppCards() {
  for (const app of APPS) {
    const iconBuf = await sharp(app.icon)
      .resize(220, 220, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png()
      .toBuffer();

    const mask = Buffer.from(`<svg width="240" height="240" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="240" rx="44" fill="#ffffff"/></svg>`);
    const bgSvg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <rect x="0" y="0" width="18" height="${H}" fill="${app.color}"/>
      <rect x="86" y="195" width="240" height="240" rx="44" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="380" y="295" font-family="'Segoe UI', Arial, sans-serif" font-size="70" font-weight="800" fill="#0f172a">${esc(app.name)}</text>
      <text x="380" y="362" font-family="'Segoe UI', Arial, sans-serif" font-size="30" font-weight="600" fill="${app.color}">MSK Labs</text>
      <text x="380" y="422" font-family="'Segoe UI', Arial, sans-serif" font-size="24" fill="#475569">msklabs.org</text>
    </svg>`;

    await sharp(Buffer.from(bgSvg))
      .composite([
        { input: mask, left: 86, top: 195 },
        { input: iconBuf, left: 96, top: 205 },
      ])
      .jpeg({ quality: 88 })
      .toFile(path.join(OUT_DIR, `app-${app.slug}.jpg`));
  }
}

const BLOG_IMG_FALLBACK = {
  'macin-ertelenme-dudugu-calar': 'media/blog/guncel/001_filistin_konya_maci/001_Filistin_Konya_Maci.png',
  'hulusi-bey': 'media/blog/aniltilar/002-hulusi-bey.webp',
  'meslekci-mehmet-amca': 'media/blog/aniltilar/003-meslekci-mehmet-amca.webp',
  'tavuk-cevirme': 'media/blog/aniltilar/004-tavuk-cevirme.webp',
  'lavaboda-abdest-israf-haramdir': 'media/blog/aniltilar/005-lavaboda-abdest-israf-haramdir.webp',
  'doc-fati-dans-dersinde': 'media/blog/aniltilar/006-doc-fati-dans-dersinde.webp',
};

async function makeBlogCards() {
  for (const post of BLOG_POSTS) {
    let src = path.resolve(post.image.replace(/^\//, ''));
    if (!fs.existsSync(src) && BLOG_IMG_FALLBACK[post.slug]) {
      src = path.resolve(BLOG_IMG_FALLBACK[post.slug]);
    }
    if (!fs.existsSync(src)) {
      console.warn('MISSING_BLOG_IMG:', src);
      continue;
    }
    await sharp(src)
      .resize(W, H, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 85 })
      .toFile(path.join(OUT_DIR, `blog-${post.slug}.jpg`));
  }
}

await makeDefault();
await makeRamazanCards();
await makeAppCards();
await makeBlogCards();
console.log('OG images generated:', fs.readdirSync(OUT_DIR).length);

import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const BLOG_CATS = {
  ar: { all: 'الكل', bizce: 'برأينا', anilts: 'ذكريات', guncel: 'الأخبار' },
  de: { all: 'Alle', bizce: 'Unsere Sicht', anilts: 'Erinnerungen', guncel: 'Aktuelles' },
  en: { all: 'All', bizce: 'Opinions', anilts: 'Memories', guncel: 'News' },
  es: { all: 'Todos', bizce: 'Opiniones', anilts: 'Recuerdos', guncel: 'Actualidad' },
  fr: { all: 'Tous', bizce: 'Avis', anilts: 'Souvenirs', guncel: 'Actualités' },
  id: { all: 'Semua', bizce: 'Opini', anilts: 'Kenangan', guncel: 'Terkini' },
  ms: { all: 'Semua', bizce: 'Pendapat', anilts: 'Kenangan', guncel: 'Terkini' },
  ru: { all: 'Все', bizce: 'Мнения', anilts: 'Воспоминания', guncel: 'Новости' },
  tr: { all: 'Tümü', bizce: 'Bizce', anilts: 'Anıltılar', guncel: 'Güncel' },
};

const APP_FILTERS = {
  ar: { all: 'الكل', mobile: 'الجوال', desktop: 'سطح المكتب', web: 'الويب', active: 'متاح', dev: 'قيد التطوير', design: 'قيد التصميم', details: 'التفاصيل ➔' },
  de: { all: 'Alle', mobile: 'Mobil', desktop: 'Desktop', web: 'Web', active: 'Verfügbar', dev: 'In Entwicklung', design: 'In Planung', details: 'Details ➔' },
  en: { all: 'All', mobile: 'Mobile', desktop: 'Desktop', web: 'Web', active: 'Live', dev: 'In Progress', design: 'In Design', details: 'Details ➔' },
  es: { all: 'Todos', mobile: 'Móvil', desktop: 'Escritorio', web: 'Web', active: 'Publicado', dev: 'En desarrollo', design: 'En diseño', details: 'Detalles ➔' },
  fr: { all: 'Tous', mobile: 'Mobile', desktop: 'Bureau', web: 'Web', active: 'Publié', dev: 'En cours', design: 'En conception', details: 'Détails ➔' },
  id: { all: 'Semua', mobile: 'Seluler', desktop: 'Desktop', web: 'Web', active: 'Rilis', dev: 'Dalam Proses', design: 'Desain', details: 'Detail ➔' },
  ms: { all: 'Semua', mobile: 'Mudah Alih', desktop: 'Desktop', web: 'Web', active: 'Diterbitkan', dev: 'Dalam Pembangunan', design: 'Reka Bentuk', details: 'Butiran ➔' },
  ru: { all: 'Все', mobile: 'Мобильные', desktop: 'Десктоп', web: 'Веб', active: 'Доступно', dev: 'В разработке', design: 'Проектируется', details: 'Подробнее ➔' },
  tr: { all: 'Tümü', mobile: 'Mobil', desktop: 'Masaüstü', web: 'Web', active: 'Yayında', dev: 'Yapımda', design: 'Tasarımda', details: 'Detaylar ➔' },
};

const DESTEK_META = {
  ar: { ver: 'الإصدار:', os: 'النظام:' },
  de: { ver: 'Version:', os: 'System:' },
  en: { ver: 'Version:', os: 'System:' },
  es: { ver: 'Versión:', os: 'Sistema:' },
  fr: { ver: 'Version :', os: 'Système :' },
  id: { ver: 'Versi:', os: 'Sistem:' },
  ms: { ver: 'Versi:', os: 'Sistem:' },
  ru: { ver: 'Версия:', os: 'Система:' },
  tr: { ver: 'Sürüm:', os: 'Sistem:' },
};

const CONTACT_META = {
  ar: {
    official: 'تتم جميع المراسلات الرسمية باسم MSK Labs حصريًا عبر <code>iletisim@msklabs.org</code>. لا نطلب أبدًا كلمات مرور أو بيانات بطاقات عبر الهاتف أو البريد.',
    updated: 'آخر تحديث وتاريخ السريان:',
    scope: 'نطاق التطبيق:',
    scopeText: '<code>msklabs.org</code> منصة الويب وجميع النطاقات الفرعية ومنظومة البرمجيات المستقلة.',
  },
  de: {
    official: 'Alle offiziellen Mitteilungen im Namen von MSK Labs erfolgen ausschließlich über <code>iletisim@msklabs.org</code>. Wir fragen niemals nach Passwörtern oder Kartendaten.',
    updated: 'Letzte Aktualisierung & Gültigkeit:',
    scope: 'Geltungsbereich:',
    scopeText: '<code>msklabs.org</code> Webplattform, alle Subdomains und das unabhängige Software-Ökosystem.',
  },
  en: {
    official: 'All official correspondence on behalf of MSK Labs is sent exclusively from <code>iletisim@msklabs.org</code>. We never ask for passwords or card details by phone or email.',
    updated: 'Last Updated & Effective Date:',
    scope: 'Scope:',
    scopeText: '<code>msklabs.org</code> web platform, all subdomains, and independent software ecosystem.',
  },
  es: {
    official: 'Toda la correspondencia oficial en nombre de MSK Labs se realiza únicamente desde <code>iletisim@msklabs.org</code>. Nunca pedimos contraseñas ni datos de tarjeta.',
    updated: 'Última actualización y vigencia:',
    scope: 'Ámbito de aplicación:',
    scopeText: 'Plataforma web <code>msklabs.org</code>, todos sus subdominios y ecosistema de software.',
  },
  fr: {
    official: 'Toute correspondance officielle au nom de MSK Labs provient exclusivement de <code>iletisim@msklabs.org</code>. Nous ne demandons jamais de mot de passe ni de données bancaires.',
    updated: 'Dernière mise à jour et entrée en vigueur :',
    scope: 'Périmètre :',
    scopeText: 'Plateforme web <code>msklabs.org</code>, sous-domaines et écosystème logiciel indépendant.',
  },
  id: {
    official: 'Seluruh korespondensi resmi atas nama MSK Labs hanya dilakukan melalui <code>iletisim@msklabs.org</code>. Kami tidak pernah meminta kata sandi atau data kartu.',
    updated: 'Pembaruan Terakhir & Tanggal Berlaku:',
    scope: 'Cakupan Aplikasi:',
    scopeText: 'Platform web <code>msklabs.org</code>, semua subdomain, dan ekosistem perangkat lunak independen.',
  },
  ms: {
    official: 'Semua surat-menyurat rasmi bagi pihak MSK Labs hanya melalui <code>iletisim@msklabs.org</code>. Kami tidak pernah meminta kata laluan atau maklumat kad.',
    updated: 'Kemas Kini Terakhir & Tarikh Kuat Kuasa:',
    scope: 'Skop Aplikasi:',
    scopeText: 'Platform web <code>msklabs.org</code>, semua subdomain dan ekosistem perisian bebas.',
  },
  ru: {
    official: 'Вся официальная переписка от имени MSK Labs ведётся исключительно через <code>iletisim@msklabs.org</code>. Мы никогда не запрашиваем пароли или данные карт.',
    updated: 'Последнее обновление и дата вступления в силу:',
    scope: 'Область применения:',
    scopeText: 'Веб-платформа <code>msklabs.org</code>, все поддомены и независимая экосистема ПО.',
  },
  tr: null,
};

let touched = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;

  // 1. blog/index.html — filter buttons & post tags (Anıltılar -> Memories/Anılar)
  const bp = `${lang}/blog/index.html`;
  if (fs.existsSync(bp)) {
    const c = BLOG_CATS[lang];
    let h = fs.readFileSync(bp, 'utf8');
    h = h
      .replace(/(<button[^>]*data-cat="all"[^>]*>)[^<]*(<\/button>)/, (_, a, b) => `${a}📚 ${escapeHtml(c.all)} (14)${b}`)
      .replace(/(<button[^>]*data-cat="bizce"[^>]*>)[^<]*(<\/button>)/, `$1✍️ ${escapeHtml(c.bizce)}$2`)
      .replace(/(<button[^>]*data-cat="anilts"[^>]*>)[^<]*(<\/button>)/, `$1📖 ${escapeHtml(c.anilts)}$2`)
      .replace(/(<button[^>]*data-cat="guncel"[^>]*>)[^<]*(<\/button>)/, `$1📰 ${escapeHtml(c.guncel)}$2`)
      .replace(/<span class="post-tag post-tag-anilts">[^<]*<\/span>/g, `<span class="post-tag post-tag-anilts">${escapeHtml(c.anilts)}</span>`)
      .replace(/<span class="post-tag post-tag-bizce">[^<]*<\/span>/g, `<span class="post-tag post-tag-bizce">${escapeHtml(c.bizce)}</span>`)
      .replace(/<span class="post-tag post-tag-guncel">[^<]*<\/span>/g, `<span class="post-tag post-tag-guncel">${escapeHtml(c.guncel)}</span>`);
    fs.writeFileSync(bp, h, 'utf8');
    touched++;
  }

  // 2. apps.html — category filter buttons
  const ap = `${lang}/apps.html`;
  if (fs.existsSync(ap)) {
    const f = APP_FILTERS[lang];
    let h = fs.readFileSync(ap, 'utf8');
    h = h
      .replace(/(<button[^>]*data-filter="all"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.all)}$2`)
      .replace(/(<button[^>]*data-filter="mobile"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.mobile)}$2`)
      .replace(/(<button[^>]*data-filter="desktop"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.desktop)}$2`)
      .replace(/(<button[^>]*data-filter="web"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.web)}$2`);
    fs.writeFileSync(ap, h, 'utf8');
    touched++;
  }

  // 3. vitrin.html — category buttons + status badges + details links
  const vp = `${lang}/vitrin.html`;
  if (fs.existsSync(vp)) {
    const f = APP_FILTERS[lang];
    let h = fs.readFileSync(vp, 'utf8');
    h = h
      .replace(/(<button[^>]*data-filter="all"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.all)}$2`)
      .replace(/(<button[^>]*data-filter="mobile"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.mobile)}$2`)
      .replace(/(<button[^>]*data-filter="desktop"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.desktop)}$2`)
      .replace(/(<button[^>]*data-filter="web"[^>]*>)[^<]*(<\/button>)/, `$1${escapeHtml(f.web)}$2`)
      .replace(/<span class="vitrin-badge active">[^<]*<\/span>/g, `<span class="vitrin-badge active">${escapeHtml(f.active)}</span>`)
      .replace(/<span class="vitrin-badge dev">[^<]*<\/span>/g, `<span class="vitrin-badge dev">${escapeHtml(f.dev)}</span>`)
      .replace(/<span class="vitrin-badge design">[^<]*<\/span>/g, `<span class="vitrin-badge design">${escapeHtml(f.design)}</span>`)
      .replace(/(<a[^>]*class="vitrin-detail-link"[^>]*>)[^<]*(<\/a>)/g, `$1${escapeHtml(f.details)}$2`);
    fs.writeFileSync(vp, h, 'utf8');
    touched++;
  }

  // 4. destek.html — Sürüm: / Sistem:
  const dp = `${lang}/destek.html`;
  if (fs.existsSync(dp)) {
    const m = DESTEK_META[lang];
    let h = fs.readFileSync(dp, 'utf8');
    h = h
      .replace(/<span>Sürüm: (<strong id="appBadgeVersion")/, `<span>${escapeHtml(m.ver)} $1`)
      .replace(/<span>Sistem: (<strong id="appBadgeOs")/, `<span>${escapeHtml(m.os)} $1`);
    fs.writeFileSync(dp, h, 'utf8');
    touched++;
  }

  // 5. contact.html & legal footer meta across legal pages
  const cm = CONTACT_META[lang];
  const cp = `${lang}/contact.html`;
  if (fs.existsSync(cp) && cm) {
    let h = fs.readFileSync(cp, 'utf8');
    h = h
      .replace(/MSK Labs adına tüm resmi yazışmalar yalnızca <code>iletisim@msklabs\.org<\/code> adresinden yapılır\. Asla telefonla veya e-postayla şifre veya kart bilgisi istenmez\./, cm.official)
      .replace(/<strong>Son Güncelleme ve Yürürlük Tarihi:<\/strong>/g, `<strong>${escapeHtml(cm.updated)}</strong>`)
      .replace(/<strong>Uygulama Kapsamı:<\/strong>\s*<code>msklabs\.org<\/code>[^<]*/g, `<strong>${escapeHtml(cm.scope)}</strong> ${cm.scopeText}`);
    fs.writeFileSync(cp, h, 'utf8');
    touched++;
  }

  for (const legal of ['privacy.html', 'cookies.html', 'kvkk.html', 'terms.html']) {
    const lp = `${lang}/${legal}`;
    if (fs.existsSync(lp) && cm) {
      let h = fs.readFileSync(lp, 'utf8');
      h = h
        .replace(/<strong>Son Güncelleme(?: ve Yürürlük Tarihi)?:<\/strong>/g, `<strong>${escapeHtml(cm.updated)}</strong>`)
        .replace(/<strong>Uygulama Kapsamı:<\/strong>\s*<code>msklabs\.org<\/code>[^<]*/g, `<strong>${escapeHtml(cm.scope)}</strong> ${cm.scopeText}`);
      fs.writeFileSync(lp, h, 'utf8');
      touched++;
    }
  }
}

console.log('Localized blog/apps/vitrin/destek/contact/legal meta. Files touched:', touched);

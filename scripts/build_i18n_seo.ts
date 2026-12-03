import fs from 'fs';
import path from 'path';
import vm from 'vm';

const BASE_URL = 'https://msklabs.org';
const LANGS = ['tr', 'en', 'ar'] as const;
type Lang = (typeof LANGS)[number];

const EXCLUDED_REL_FILES = new Set([
  '404.html',
  'maintenance.html',
  'review-route.html',
  'dl.html',
  'ist.html',
  'pages.html',
  'who-we-are.html',
  'blog/blog.html',
]);

const EXCLUDED_DIRS = new Set(['admin', 'media', 'en', 'ar', 'assets', 'img']);

// TR cleanPath -> EN/AR localized cleanPath
const TR_TO_INTL_PATH: Record<string, string> = {
  '/bizkimiz': '/who-we-are',
  '/destek': '/support',
  '/vitrin': '/showcase',
  '/kvkk': '/data-protection',
  '/blog/anilts': '/blog/memoirs',
  '/blog/bizce': '/blog/opinions',
  '/blog/guncel': '/blog/news',
};

const PAGE_META_MAP: Record<string, Record<'en' | 'ar', { title: string; desc: string }>> = {
  '/': {
    en: {
      title: 'MSK Labs | User-Centric, Secure & Privacy-First Software',
      desc: 'MSK Labs is an independent technology team building user-friendly, secure, and privacy-focused mobile, desktop, and web applications.',
    },
    ar: {
      title: 'MSK Labs | برمجيات آمنة تركز على المستخدم والخصوصية',
      desc: 'MSK Labs فريق تقني مستقل يطور تطبيقات جوال وسطح مكتب وويب سهلة الاستخدام وآمنة وتضع الخصوصية أولاً.',
    },
  },
  '/bizkimiz': {
    en: {
      title: 'Who We Are | MSK Labs',
      desc: 'Meet the MSK Labs team, our engineering principles, and our privacy-first software philosophy.',
    },
    ar: {
      title: 'من نحن | MSK Labs',
      desc: 'تعرف على فريق MSK Labs ومبادئنا الهندسية وفلسفتنا في تطوير برمجيات تحترم الخصوصية.',
    },
  },
  '/about': {
    en: {
      title: 'About Us | MSK Labs',
      desc: 'Learn about MSK Labs, our mission, and the software products we build.',
    },
    ar: {
      title: 'عن الشركة | MSK Labs',
      desc: 'تعرف على MSK Labs ورسالتنا والمنتجات البرمجية التي نطورها.',
    },
  },
  '/apps': {
    en: {
      title: 'Our Apps | MSK Labs',
      desc: 'Explore all mobile, desktop, and web applications developed by MSK Labs.',
    },
    ar: {
      title: 'تطبيقاتنا | MSK Labs',
      desc: 'استكشف جميع تطبيقات الجوال وسطح المكتب والويب التي طورتها MSK Labs.',
    },
  },
  '/vitrin': {
    en: {
      title: 'App Showcase | MSK Labs',
      desc: 'Browse the MSK Labs showcase of featured applications and tools.',
    },
    ar: {
      title: 'المعرض | MSK Labs',
      desc: 'تصفح معرض تطبيقات وأدوات MSK Labs المميزة.',
    },
  },
  '/download': {
    en: {
      title: 'Downloads | MSK Labs',
      desc: 'Download the latest verified releases of MSK Labs applications.',
    },
    ar: {
      title: 'التنزيلات | MSK Labs',
      desc: 'حمّل أحدث الإصدارات الموثوقة من تطبيقات MSK Labs.',
    },
  },
  '/contact': {
    en: {
      title: 'Contact | MSK Labs',
      desc: 'Get in touch with MSK Labs for inquiries, feedback, and official communication.',
    },
    ar: {
      title: 'اتصل بنا | MSK Labs',
      desc: 'تواصل مع MSK Labs للاستفسارات والملاحظات والتواصل الرسمي.',
    },
  },
  '/destek': {
    en: {
      title: 'Support & Tickets | MSK Labs',
      desc: 'Submit a support ticket or track your request with MSK Labs Support.',
    },
    ar: {
      title: 'الدعم والطلبات | MSK Labs',
      desc: 'أرسل تذكرة دعم أو تابع حالة طلبك عبر مركز دعم MSK Labs.',
    },
  },
  '/faq': {
    en: {
      title: 'FAQ | MSK Labs',
      desc: 'Frequently asked questions about MSK Labs applications, privacy, and support.',
    },
    ar: {
      title: 'الأسئلة الشائعة | MSK Labs',
      desc: 'الأسئلة الشائعة حول تطبيقات MSK Labs والخصوصية والدعم الفني.',
    },
  },
  '/privacy': {
    en: {
      title: 'Privacy Policy | MSK Labs',
      desc: 'Read the MSK Labs Privacy Policy and how we protect user data.',
    },
    ar: {
      title: 'سياسة الخصوصية | MSK Labs',
      desc: 'اطلع على سياسة الخصوصية لدى MSK Labs وكيف نحمي بيانات المستخدمين.',
    },
  },
  '/terms': {
    en: {
      title: 'Terms of Service | MSK Labs',
      desc: 'Read the MSK Labs Terms of Service and usage guidelines.',
    },
    ar: {
      title: 'شروط الخدمة | MSK Labs',
      desc: 'اطلع على شروط الخدمة وإرشادات الاستخدام لدى MSK Labs.',
    },
  },
  '/kvkk': {
    en: {
      title: 'Data Protection (KVKK) | MSK Labs',
      desc: 'Information on personal data protection and user rights at MSK Labs.',
    },
    ar: {
      title: 'حماية البيانات | MSK Labs',
      desc: 'معلومات حول حماية البيانات الشخصية وحقوق المستخدمين في MSK Labs.',
    },
  },
  '/cookies': {
    en: {
      title: 'Cookie Policy | MSK Labs',
      desc: 'Learn how MSK Labs uses cookies and local storage.',
    },
    ar: {
      title: 'سياسة الكوكيز | MSK Labs',
      desc: 'تعرف على كيفية استخدام MSK Labs لملفات تعريف الارتباط والتخزين المحلي.',
    },
  },
  '/blog/': {
    en: {
      title: 'Blog | MSK Labs',
      desc: 'Articles, engineering notes, updates, and memoirs from MSK Labs.',
    },
    ar: {
      title: 'المدونة | MSK Labs',
      desc: 'مقالات وملاحظات هندسية وتحديثات وذكريات من فريق MSK Labs.',
    },
  },
  '/blog/bizce': {
    en: { title: 'Opinions | MSK Labs', desc: 'Engineering perspectives, ideas, and commentary from MSK Labs.' },
    ar: { title: 'رأينا | MSK Labs', desc: 'آراء ووجهات نظر هندسية من فريق MSK Labs.' },
  },
  '/blog/anilts': {
    en: { title: 'Memoirs | MSK Labs', desc: 'Reflections, memories, and human stories from MSK Labs.' },
    ar: { title: 'ذكريات | MSK Labs', desc: 'ذكريات وتأملات وقصص من فريق MSK Labs.' },
  },
  '/blog/guncel': {
    en: { title: 'News & Updates | MSK Labs', desc: 'Latest news, releases, and announcements from MSK Labs.' },
    ar: { title: 'الأخبار والتحديثات | MSK Labs', desc: 'أحدث الأخبار والإصدارات والإعلانات من MSK Labs.' },
  },
  '/apps/rekatsay': {
    en: { title: 'RekatSay – Smart Rakat & Prayer Counter | MSK Labs', desc: 'RekatSay is an ad-free, sensor-assisted smart rakat counter for accurate prayer tracking.' },
    ar: { title: 'RekatSay – عداد الركعات الذكي | MSK Labs', desc: 'RekatSay تطبيق ذكي خالٍ من الإعلانات لحساب الركعات بدقة أثناء الصلاة.' },
  },
  '/apps/haydinamaza': {
    en: { title: 'HaydiNamaza – Prayer Times & Adhan Companion | MSK Labs', desc: 'HaydiNamaza provides accurate prayer times, Qibla compass, and ad-free reminders.' },
    ar: { title: 'HaydiNamaza – مواقيت الصلاة والأذان | MSK Labs', desc: 'HaydiNamaza يوفر مواقيت الصلاة الدقيقة واتجاه القبلة وتنبيهات خالية من الإعلانات.' },
  },
  '/apps/date_counter': {
    en: { title: 'DateCounter – Smart Event & Countdown Tracker | MSK Labs', desc: 'Track important dates, anniversaries, and countdowns with clean offline privacy.' },
    ar: { title: 'DateCounter – عداد التواريخ والمناسبات | MSK Labs', desc: 'تتبع التواريخ المهمة والعد التنازلي بخصوصية كاملة وبدون إنترنت.' },
  },
  '/apps/deskpilot': {
    en: { title: 'DeskPilot – Workspace & Window Automation | MSK Labs', desc: 'Organize desktop workspaces and automate daily window layouts effortlessly.' },
    ar: { title: 'DeskPilot – أتمتة مساحة العمل | MSK Labs', desc: 'نظّم نوافذ سطح المكتب وأتمت بيئة عملك اليومية بسهولة.' },
  },
  '/apps/docuedit': {
    en: { title: 'DocuEdit – Clean Document & PDF Editor | MSK Labs', desc: 'Fast, privacy-respecting document editing and formatting tool.' },
    ar: { title: 'DocuEdit – محرر المستندات | MSK Labs', desc: 'أداة سريعة لتحرير المستندات وتنسيقها مع احترام الخصوصية.' },
  },
  '/apps/enyakin': {
    en: { title: 'EnYakın – Nearby Essential Services | MSK Labs', desc: 'Find nearby pharmacies, mosques, and essential locations quickly.' },
    ar: { title: 'EnYakın – الخدمات القريبة | MSK Labs', desc: 'اعثر على الصيدليات والمساجد والخدمات الأساسية القريبة بسرعة.' },
  },
  '/apps/gcpiluyari': {
    en: { title: 'GCPilUyari – Smart Battery & Power Alert | MSK Labs', desc: 'Protect laptop battery health with smart charge-limit notifications.' },
    ar: { title: 'GCPilUyari – تنبيه البطارية الذكي | MSK Labs', desc: 'احمِ صحة بطارية جهازك عبر تنبيهات الشحن الذكية.' },
  },
  '/apps/notes': {
    en: { title: 'Notes – Fast Offline Markdown & Notes | MSK Labs', desc: 'Lightweight, private, and distraction-free note taking.' },
    ar: { title: 'Notes – ملاحظات سريعة | MSK Labs', desc: 'تدوين ملاحظات خفيف وخاص وبدون تشتيت.' },
  },
  '/apps/pdflayout': {
    en: { title: 'PDF Layout – Precision Print & Page Arranger | MSK Labs', desc: 'Arrange, merge, and format PDF pages cleanly for printing.' },
    ar: { title: 'PDF Layout – تنسيق صفحات PDF | MSK Labs', desc: 'رتب وادمج صفحات PDF بدقة للطباعة.' },
  },
};

function collectHtmlFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(baseDir, full).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      const top = rel.split('/')[0];
      if (!EXCLUDED_DIRS.has(top)) {
        results.push(...collectHtmlFiles(full, baseDir));
      }
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      if (!EXCLUDED_REL_FILES.has(rel)) {
        results.push(rel);
      }
    }
  }
  return results.sort();
}

function toCleanPath(relFile: string): string {
  if (relFile === 'index.html') return '/';
  if (relFile === 'blog/index.html') return '/blog/';
  if (relFile.endsWith('/index.html')) return '/' + relFile.slice(0, -'index.html'.length);
  return '/' + relFile.slice(0, -'.html'.length);
}

function slugifySimple(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const POST_INTL_PATH_MAP: Record<string, string> = {};

function toIntlCleanPath(trCleanPath: string): string {
  if (POST_INTL_PATH_MAP[trCleanPath]) return POST_INTL_PATH_MAP[trCleanPath];
  if (TR_TO_INTL_PATH[trCleanPath]) return TR_TO_INTL_PATH[trCleanPath];
  for (const [trPrefix, intlPrefix] of Object.entries(TR_TO_INTL_PATH)) {
    if (trCleanPath.startsWith(trPrefix + '/')) {
      return intlPrefix + trCleanPath.slice(trPrefix.length);
    }
  }
  return trCleanPath;
}

function toOutRelFile(relFile: string, lang: Lang): string {
  if (lang === 'tr') return relFile;
  const trClean = toCleanPath(relFile);
  const intlClean = toIntlCleanPath(trClean);
  if (intlClean === trClean) return relFile;
  return intlClean.slice(1) + '.html';
}

function buildLangUrl(lang: Lang, trCleanPath: string): string {
  if (lang === 'tr') return `${BASE_URL}${trCleanPath}`;
  return `${BASE_URL}/${lang}${toIntlCleanPath(trCleanPath)}`;
}

function buildHreflangBlock(cleanPath: string): string {
  return [
    `<link rel="alternate" hreflang="tr" href="${buildLangUrl('tr', cleanPath)}">`,
    `<link rel="alternate" hreflang="en" href="${buildLangUrl('en', cleanPath)}">`,
    `<link rel="alternate" hreflang="ar" href="${buildLangUrl('ar', cleanPath)}">`,
    `<link rel="alternate" hreflang="x-default" href="${buildLangUrl('tr', cleanPath)}">`,
  ].join('\n    ');
}

function normalizeRootRelativeAssets(html: string, relFile: string): string {
  let out = html.replace(
    /(href|src)=["'](?:\.\.\/)+(assets|img|media)\//gi,
    '$1="/$2/'
  );
  out = out.replace(
    /(href|src)=["'](assets|img|media)\//gi,
    '$1="/$2/'
  );
  out = out.replace(
    /href=["'](?:\.\.\/)*manifest\.json["']/gi,
    'href="/manifest.json"'
  );
  if (relFile.startsWith('blog/')) {
    out = out.replace(/src=["'](blog\.js|comments\.js)(\?[^"']*)?["']/gi, 'src="/blog/$1$2"');
  }
  return out;
}

function replaceMetaContent(html: string, attr: string, value: string): string {
  const escaped = value.replace(/"/g, '&quot;');
  const re = new RegExp(`(<meta[^>]+${attr}[^>]+content=["'])([^"']*)(["'][^>]*>)`, 'i');
  if (re.test(html)) {
    return html.replace(re, `$1${escaped}$3`);
  }
  return html;
}

function applyLangToHtml(html: string, lang: Lang, cleanPath: string, relFile: string): string {
  let out = html;
  const canonicalUrl = buildLangUrl(lang, cleanPath);
  const hreflangBlock = buildHreflangBlock(cleanPath);

  if (lang !== 'tr') {
    out = normalizeRootRelativeAssets(out, relFile);
  }

  // 1. Update <html lang="..." dir="...">
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  out = out.replace(/<html\b([^>]*)>/i, (_m, attrs) => {
    let updated = attrs
      .replace(/\s+lang=["'][^"']*["']/i, '')
      .replace(/\s+dir=["'][^"']*["']/i, '');
    return `<html lang="${lang}" dir="${dir}"${updated}>`;
  });

  // 2. Add lang-* class to <body> for immediate SSR/CSS language display
  if (lang !== 'tr') {
    out = out.replace(/<body\b([^>]*)>/i, (_m, attrs) => {
      if (/class=["']([^"']*)["']/i.test(attrs)) {
        return `<body${attrs.replace(/class=["']([^"']*)["']/i, (_cm: string, cls: string) => {
          const cleaned = cls.replace(/\blang-(tr|en|ar)\b/g, '').trim();
          return `class="${cleaned ? cleaned + ' ' : ''}lang-${lang}"`;
        })}>`;
      }
      return `<body class="lang-${lang}"${attrs}>`;
    });
  }

  // 3. Remove old canonical & alternate hreflang tags, then inject clean ones after <meta name="viewport"...> or <title>
  out = out.replace(/^\s*<link[^>]+rel=["']canonical["'][^>]*>\r?\n?/gim, '');
  out = out.replace(/^\s*<link[^>]+rel=["']alternate["'][^>]+hreflang=[^>]*>\r?\n?/gim, '');
  const seoLinks = `    <link rel="canonical" href="${canonicalUrl}">\n    ${hreflangBlock}`;
  if (/<\/title>/i.test(out)) {
    out = out.replace(/<\/title>/i, `</title>\n${seoLinks}`);
  } else {
    out = out.replace(/<\/head>/i, `${seoLinks}\n</head>`);
  }

  // 4. Update og:url
  out = replaceMetaContent(out, 'property=["\']og:url["\']', canonicalUrl);

  // 5. Translate title & description for en/ar
  if (lang !== 'tr') {
    const meta = PAGE_META_MAP[cleanPath]?.[lang];
    if (meta) {
      out = out.replace(/<title>[^<]*<\/title>/i, `<title>${meta.title}</title>`);
      out = replaceMetaContent(out, 'name=["\']description["\']', meta.desc);
      out = replaceMetaContent(out, 'property=["\']og:title["\']', meta.title);
      out = replaceMetaContent(out, 'property=["\']og:description["\']', meta.desc);
      out = replaceMetaContent(out, 'name=["\']twitter:title["\']', meta.title);
      out = replaceMetaContent(out, 'name=["\']twitter:description["\']', meta.desc);
    }
  }

  return out;
}

function generateSitemapXml(cleanPaths: string[]): string {
  const today = new Date().toISOString().split('T')[0];
  const urlsXml = cleanPaths
    .map((cleanPath) => {
      const priority = cleanPath === '/' ? '1.0' : cleanPath.startsWith('/apps') || cleanPath === '/blog/' ? '0.9' : '0.8';
      return `  <url>
    <loc>${buildLangUrl('tr', cleanPath)}</loc>
    ${buildHreflangBlock(cleanPath).replace(/\n    /g, '\n    ').replace(/<link /g, '<xhtml:link ').replace(/">/g, '"/>')}
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>
`;
}

function generateBlogPostPages(outDir: string, validCleanPaths: string[]): void {
  const blogJsPath = path.join(outDir, 'blog', 'blog.js');
  if (!fs.existsSync(blogJsPath)) return;
  const blogJs = fs.readFileSync(blogJsPath, 'utf-8');
  const m = blogJs.match(/var\s+blogPostsData\s*=\s*(\[[\s\S]*?\n\]);/);
  if (!m) return;

  let posts: any[] = [];
  try {
    posts = vm.runInNewContext(`(${m[1]})`) as any[];
  } catch {
    return;
  }

  const channelPrefix: Record<string, string> = { bizce: 'biz', anilts: 'an', guncel: 'gun' };
  const channelCounters: Record<string, number> = {};

  for (const post of posts) {
    const ch = String(post.type || 'bizce').toLowerCase();
    const prefix = channelPrefix[ch] || ch.slice(0, 3);
    channelCounters[ch] = (channelCounters[ch] || 0) + 1;
    const code = post.code || `${prefix}${String(channelCounters[ch]).padStart(3, '0')}`;
    const trSlug = `${code}-${post.slug || post.id}`;
    const enBaseSlug = post.slug_en || slugifySimple(post.en?.title || '') || post.slug || String(post.id);
    const intlSlug = `${code}-${enBaseSlug}`;
    const trCleanPath = `/blog/${ch}/${trSlug}`;
    const intlChannel = TR_TO_INTL_PATH[`/blog/${ch}`] || `/blog/${ch}`;
    const intlCleanPath = `${intlChannel}/${intlSlug}`;
    POST_INTL_PATH_MAP[trCleanPath] = intlCleanPath;

    const templatePath = path.join(outDir, 'blog', `${ch}.html`);
    if (!fs.existsSync(templatePath)) continue;
    const tplHtml = fs.readFileSync(templatePath, 'utf-8');

    validCleanPaths.push(trCleanPath);

    for (const lang of LANGS) {
      const langData = post[lang] || post.tr || {};
      const title = `${langData.title || post.slug} | MSK Labs`;
      const desc = langData.summary || '';
      const outRel = lang === 'tr' ? `${trCleanPath.slice(1)}.html` : `${lang}${intlCleanPath}.html`;
      const outPath = path.join(outDir, outRel);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      let html = applyLangToHtml(tplHtml, lang, trCleanPath, `blog/${ch}.html`);
      html = normalizeRootRelativeAssets(html, `blog/${ch}.html`);
      html = html.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
      if (desc) {
        html = replaceMetaContent(html, 'name=["\']description["\']', desc);
        html = replaceMetaContent(html, 'property=["\']og:description["\']', desc);
        html = replaceMetaContent(html, 'name=["\']twitter:description["\']', desc);
      }
      html = replaceMetaContent(html, 'property=["\']og:title["\']', title);
      html = replaceMetaContent(html, 'name=["\']twitter:title["\']', title);
      if (post.image) {
        const cleanImg = String(post.image).replace(/^\.\.\//, '/');
        const fullImg = cleanImg.startsWith('http') ? cleanImg : `${BASE_URL}${cleanImg.startsWith('/') ? '' : '/'}${cleanImg}`;
        html = replaceMetaContent(html, 'property=["\']og:image["\']', fullImg);
        html = replaceMetaContent(html, 'name=["\']twitter:image["\']', fullImg);
      }
      fs.writeFileSync(outPath, html, 'utf-8');
    }
  }
}

export function buildI18nAndSitemap(outDir: string): void {
  const htmlFiles = collectHtmlFiles(outDir, outDir);
  const validCleanPaths: string[] = [];

  for (const relFile of htmlFiles) {
    const fullPath = path.join(outDir, relFile);
    const rawHtml = fs.readFileSync(fullPath, 'utf-8');

    // Skip noindex or meta-refresh redirect stub pages
    if (/meta[^>]+name=["']robots["'][^>]+noindex/i.test(rawHtml) || /http-equiv=["']refresh["']/i.test(rawHtml)) {
      continue;
    }

    const cleanPath = toCleanPath(relFile);
    validCleanPaths.push(cleanPath);

    // Update TR (default) in place with clean canonical + hreflang
    const trHtml = applyLangToHtml(rawHtml, 'tr', cleanPath, relFile);
    fs.writeFileSync(fullPath, trHtml, 'utf-8');

    // Generate /en/ and /ar/ static pages using localized intl slug
    for (const lang of ['en', 'ar'] as const) {
      const langRelFile = toOutRelFile(relFile, lang);
      const langOutPath = path.join(outDir, lang, langRelFile);
      fs.mkdirSync(path.dirname(langOutPath), { recursive: true });
      const langHtml = applyLangToHtml(rawHtml, lang, cleanPath, relFile);
      fs.writeFileSync(langOutPath, langHtml, 'utf-8');
    }
  }

  generateBlogPostPages(outDir, validCleanPaths);

  const sitemapXml = generateSitemapXml(validCleanPaths);
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`[i18n-seo] Generated /en & /ar for ${validCleanPaths.length} pages + dist/sitemap.xml`);
}

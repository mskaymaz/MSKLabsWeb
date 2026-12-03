import fs from 'fs';
import path from 'path';
import vm from 'vm';
import {
  BASE_URL,
  LANGS,
  type Lang,
  EXCLUDED_REL_FILES,
  EXCLUDED_DIRS,
  TR_TO_INTL_PATH,
  PAGE_META_MAP,
} from './i18n_seo_config';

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

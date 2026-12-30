import { Env } from './types/env.js';
import { handleRequest } from './routes/index.js';
import { createRequestContext } from './middleware/request.js';
import { globalErrorHandler } from './middleware/error.js';
import { handleInboundEmail } from './services/emailInboundService.js';
import {
  getMaintenanceConfig,
  checkPathMaintenance,
  checkAdminBypass,
  generateMaintenance503Response,
} from './utils/maintenance.js';

/**
 * ARCH-003 & COM-INBOUND-001 — Modular Route, Middleware & Inbound Email Worker Entry
 */
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const isDevHost = url.hostname.startsWith('dev.');

    // dev.msklabs.org ortamını arama motorlarına tamamen kapat
    if (isDevHost && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    const response = await handleFetch(request, env, ctx);
    if (!isDevHost) {
      return response;
    }

    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },

  async email(message: any, env: Env, ctx: ExecutionContext): Promise<void> {
    await handleInboundEmail(message, env, ctx);
  }
};

async function handleFetch(request: Request, env: Env, _ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Eski bozuk PWA kısayollarından gelen /assets/index.html isteklerini ana sayfaya yönlendir
    if (pathname === '/assets/index.html') {
      return Response.redirect(new URL('/', url.origin).toString(), 301);
    }

    // E-posta onay bağlantıları (msklabs.org üzerinden workers.dev lookalike uyarısını önlemek için)
    const isVerifyProxyPath =
      pathname === '/api/support/verify' ||
      pathname === '/api/v1/support/verify' ||
      pathname === '/api/comments/verify' ||
      pathname === '/api/v1/comments/verify';
    if (isVerifyProxyPath && (request.method === 'GET' || request.method === 'HEAD')) {
      const targetUrl = `https://msklabsdesk-backend.msklabs-org.workers.dev${pathname}${url.search}`;
      const fwdHeaders = new Headers();
      for (const h of ['Sec-Purpose', 'Purpose', 'X-Purpose']) {
        const v = request.headers.get(h);
        if (v) fwdHeaders.set(h, v);
      }
      return fetch(targetUrl, { method: request.method, headers: fwdHeaders });
    }

    // 0. Bakım Modu Kalkanı (Maintenance Shield Interceptor - HTTP 503 & Admin Bypass)
    const isStaticAsset = /\.(js|css|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|eot|webmanifest|json|map)$/i.test(pathname);
    const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/admin') || pathname.startsWith('/api/v1/admin');
    const isBypassPath = pathname === '/api/health' || pathname === '/api/v1/health' || pathname === '/api/v1/maintenance';

    if (!isStaticAsset && !isAdminRoute && !isBypassPath && env.DB) {
      try {
        const mConfig = await getMaintenanceConfig(env.DB);
        const mCheck = checkPathMaintenance(pathname, mConfig);
        if (mCheck.inMaintenance && !checkAdminBypass(request)) {
          if (pathname.startsWith('/api/')) {
            return new Response(JSON.stringify({
              error: 'Hizmet geçici olarak planlı bakım modundadır.',
              message: mCheck.message || mConfig.message,
              eta: mCheck.eta,
            }), {
              status: 503,
              headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Retry-After': '3600',
                'Cache-Control': 'no-store, no-cache, must-revalidate',
              },
            });
          }

          // Statik maintenance.html şablonunu ASSETS üzerinden 503 status ile sunma
          if (env.ASSETS) {
            try {
              const mQuery = new URLSearchParams({
                title: mCheck.routeTitle || 'MSK Labs',
                msg: mCheck.message || mConfig.message || '',
                eta: mCheck.eta || '',
              });
              const mAssetReq = new Request(new URL(`/maintenance.html?${mQuery.toString()}`, request.url), request);
              const mAssetRes = await env.ASSETS.fetch(mAssetReq);
              if (mAssetRes.status === 200) {
                const newHeaders = new Headers(mAssetRes.headers);
                newHeaders.set('Retry-After', '3600');
                newHeaders.set('Cache-Control', 'no-store, no-cache, must-revalidate');
                return new Response(mAssetRes.body, {
                  status: 503,
                  statusText: 'Service Unavailable',
                  headers: newHeaders,
                });
              }
            } catch (mAssetErr) {
              console.warn('[Maintenance Asset Fallback Error]', mAssetErr);
            }
          }

          return generateMaintenance503Response(mCheck.routeTitle || 'MSK Labs', mCheck.message || mConfig.message, mCheck.eta);
        }
      } catch (mErr) {
        console.warn('[Maintenance Interceptor Error]', mErr);
      }
    }

    // 1. API ve Dinamik Edge Uç Noktaları (Router üzerinden işlenir)
    if (pathname.startsWith('/api/') || pathname === '/api') {
      const context = createRequestContext(request, env);
      try {
        return await handleRequest(request, env);
      } catch (err) {
        return globalErrorHandler(err, context);
      }
    }

    // 9 Dilli Alt Klasör Mimarisi (AGENTS.md §7): ar, de, en, es, fr, id, ms, ru, tr
    const SUPPORTED_LANGS = ['ar', 'de', 'en', 'es', 'fr', 'id', 'ms', 'ru', 'tr'];
    const LANG_PREFIX_RE = /^\/(ar|de|en|es|fr|id|ms|ru|tr)(\/|$)/i;
    const BOT_RE = /bot|crawler|spider|slurp|mediapartners-google|adsbot|bingpreview|duckduckbot|yandex|baidu|facebookexternalhit|whatsapp|telegrambot|twitterbot/i;
    const EXCLUDE_REDIRECT_RE = /^\/(admin|assets|img|media|ramazan\/(assets|data|kitap)|blog\/[^/]+\.(js|json)|robots\.txt|sitemap\.xml|ads\.txt|manifest\.json|favicon\.ico|announcements\.json|CNAME|sw\.js|workbox-|404\.html|maintenance\.html|yandex_[^/]+\.html)/i;
    const normalizedPath = (pathname.endsWith('/') && pathname.length > 1) ? pathname.slice(0, -1) : pathname;
    const qs = url.search || '';

    const pickPreferredLang = () => {
      const cookieHeader = request.headers.get('cookie') || '';
      const cookieMatch = cookieHeader.match(/(?:^|;\s*)msk_lang=([^;]+)/);
      const saved = cookieMatch ? decodeURIComponent(cookieMatch[1]).toLowerCase() : '';
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
      const accept = request.headers.get('accept-language') || '';
      const parsed = accept
        .split(',')
        .map((p) => {
          const [tag, qPart] = p.trim().split(';');
          const q = qPart && qPart.trim().startsWith('q=') ? parseFloat(qPart.trim().slice(2)) : 1;
          return { lang: (tag || '').toLowerCase().split('-')[0], q: Number.isFinite(q) ? q : 0 };
        })
        .sort((a, b) => b.q - a.q);
      const found = parsed.find((item) => SUPPORTED_LANGS.includes(item.lang));
      return found ? found.lang : 'tr';
    };

    // Kök "/" veya "/index.html": botlara tarafsız 200, kullanıcılara msk_lang / Accept-Language -> 302 /<lang>/
    if (pathname === '/' || pathname === '/index.html') {
      const ua = request.headers.get('user-agent') || '';
      if (!BOT_RE.test(ua)) {
        return Response.redirect(`${url.origin}/${pickPreferredLang()}/${qs}`, 302);
      }
      if (env.ASSETS) {
        return await env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
      }
    }

    // Eski ?lang= parametresi temizliği (9 dilli alt klasör dışındaki eski linkler)
    if (url.searchParams.has('lang') && !LANG_PREFIX_RE.test(pathname) && !pathname.startsWith('/ramazan')) {
      const qLang = (url.searchParams.get('lang') || '').toLowerCase();
      const targetLang = SUPPORTED_LANGS.includes(qLang) ? qLang : 'tr';
      url.searchParams.delete('lang');
      const rest = url.searchParams.toString();
      const cleanPath = normalizedPath === '' ? '/' : normalizedPath;
      return Response.redirect(`${url.origin}/${targetLang}${cleanPath}${rest ? '?' + rest : ''}`, 301);
    }

    // Dil alt klasörü (/ar/, /de/, /en/, /es/, /fr/, /id/, /ms/, /ru/, /tr/) doğrudan servis edilir
    const isLangPath = LANG_PREFIX_RE.test(pathname);
    if (isLangPath && /^\/(ar|de|en|es|fr|id|ms|ru|tr)$/i.test(pathname)) {
      return Response.redirect(`${url.origin}${pathname}/${qs}`, 301);
    }

    // Eski köksüz/TR rotalarından /tr/... karşılıklarına 301 yönlendirme
    if (!isLangPath && !EXCLUDE_REDIRECT_RE.test(pathname)) {
      if (
        normalizedPath === '/aniltilar' || normalizedPath === '/aniltilar.html' || pathname.startsWith('/aniltilar/') ||
        normalizedPath === '/bizce' || normalizedPath === '/bizce.html' || pathname.startsWith('/bizce/') ||
        normalizedPath === '/guncel' || normalizedPath === '/guncel.html' || pathname.startsWith('/guncel/') ||
        normalizedPath === '/blog/bizce' || normalizedPath === '/blog/bizce.html' || pathname.startsWith('/blog/bizce/') ||
        normalizedPath === '/blog/anilts' || normalizedPath === '/blog/anilts.html' || pathname.startsWith('/blog/anilts/') ||
        normalizedPath === '/blog/guncel' || normalizedPath === '/blog/guncel.html' || pathname.startsWith('/blog/guncel/') ||
        normalizedPath === '/blog/blog.html' || normalizedPath === '/blog/blog' || pathname.startsWith('/blog/blog/')
      ) {
        return Response.redirect(`${url.origin}/tr/blog/`, 301);
      }
      if (normalizedPath === '/who-we-are' || normalizedPath === '/who-we-are.html') {
        return Response.redirect(`${url.origin}/tr/bizkimiz.html`, 301);
      }
      if (normalizedPath === '/app' || normalizedPath === '/app.html' || normalizedPath === '/dl' || normalizedPath === '/dl.html' || normalizedPath === '/download' || normalizedPath === '/download.html' || normalizedPath === '/v1/apps' || pathname.startsWith('/v1/apps')) {
        return Response.redirect(`${url.origin}/tr/apps.html`, 301);
      }
      if (normalizedPath === '/apps/date-counter' || normalizedPath === '/apps/date-counter.html' || normalizedPath === '/apps/emekli' || normalizedPath === '/apps/emekli.html') {
        return Response.redirect(`${url.origin}/tr/apps/date_counter.html`, 301);
      }
      if (normalizedPath === '/apps/notes' || normalizedPath === '/apps/notes.html' || normalizedPath === '/apps/docuedit' || normalizedPath === '/apps/docuedit.html' || normalizedPath === '/apps/pdflayout' || normalizedPath === '/apps/pdflayout.html') {
        return Response.redirect(`${url.origin}/tr/apps.html#upcoming`, 301);
      }
      if (normalizedPath === '/changelog' || normalizedPath === '/changelog.html' || normalizedPath === '/roadmap' || normalizedPath === '/roadmap.html' || normalizedPath === '/promo' || normalizedPath === '/promo.html') {
        return Response.redirect(`${url.origin}/tr/`, 301);
      }
      if (normalizedPath === '/imsakiye') {
        return Response.redirect(`${url.origin}/tr/ramazan/imsakiye.html${qs}`, 301);
      }
      if (normalizedPath === '/blog') {
        return Response.redirect(`${url.origin}/tr/blog/${qs}`, 301);
      }
      if (normalizedPath === '/ramazan') {
        return Response.redirect(`${url.origin}/tr/ramazan/${qs}`, 301);
      }
      const lastSeg = normalizedPath.split('/').pop() || '';
      if (!isStaticAsset) {
        const dest = lastSeg.includes('.') ? `/tr${normalizedPath}` : `/tr${normalizedPath}.html`;
        return Response.redirect(`${url.origin}${dest}${qs}`, 301);
      }
    }

    // 2. Statik Varlıklar ve 9 Dilli Dizin Çözümleme (Cloudflare Worker Assets)
    if (env.ASSETS) {
      try {
        const lastSegment = pathname.split('/').pop() || '';
        const hasExtension = lastSegment.includes('.');

        // SPA / admin kökü
        if (pathname === '/admin' || pathname.startsWith('/admin/')) {
          if (!hasExtension) {
            return await env.ASSETS.fetch(new Request(new URL('/admin/index.html', request.url), request));
          }
        }

        // Dizin isteği (/tr/, /en/ramazan/, /tr/ramazan/kitap/, /tr/blog/ vb.) -> index.html
        if (pathname.endsWith('/')) {
          const idxRes = await env.ASSETS.fetch(new Request(new URL(`${pathname}index.html`, request.url), request));
          if (idxRes.status === 200) {
            return idxRes;
          }
        }

        // Doğrudan statik varlık isteği
        const assetRes = await env.ASSETS.fetch(request);
        if (assetRes.status !== 404) {
          return assetRes;
        }

        // Uzantısız istekler için önce .html, sonra /index.html dene
        if (!hasExtension && pathname !== '/') {
          const htmlRes = await env.ASSETS.fetch(new Request(new URL(`${pathname}.html`, request.url), request));
          if (htmlRes.status === 200) {
            return htmlRes;
          }
          const dirIdxRes = await env.ASSETS.fetch(new Request(new URL(`${pathname}/index.html`, request.url), request));
          if (dirIdxRes.status === 200) {
            return Response.redirect(`${url.origin}${pathname}/${qs}`, 301);
          }
        }

        // Özel 404 sayfası
        const notFoundRes = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url), request));
        if (notFoundRes.status === 200) {
          return new Response(notFoundRes.body, { status: 404, headers: notFoundRes.headers });
        }
        return assetRes;
      } catch (assetErr) {
        console.error('[Worker ASSETS] Fetch error:', assetErr);
      }
    }

    // 3. Fallback: Router
    const context = createRequestContext(request, env);
    try {
      return await handleRequest(request, env);
    } catch (err) {
      return globalErrorHandler(err, context);
    }
}

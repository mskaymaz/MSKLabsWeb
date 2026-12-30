// Cloudflare Pages Middleware — YALNIZCA kök "/" isteğinde dil yönlendirmesi (AGENTS.md §7)
const SUPPORTED = ['ar', 'de', 'en', 'es', 'fr', 'id', 'ms', 'ru', 'tr'];
const BOT_RE = /bot|crawler|spider|slurp|mediapartners-google|adsbot|bingpreview|duckduckbot|yandex|baidu|facebookexternalhit|whatsapp|telegrambot|twitterbot/i;

function getCookie(header, name) {
  if (!header) return '';
  const m = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]).toLowerCase() : '';
}

function pickFromAcceptLanguage(header) {
  if (!header) return '';
  const parts = header
    .split(',')
    .map((p) => {
      const [tag, qPart] = p.trim().split(';');
      const q = qPart && qPart.trim().startsWith('q=') ? parseFloat(qPart.trim().slice(2)) : 1;
      return { lang: (tag || '').toLowerCase().split('-')[0], q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);
  for (const item of parts) {
    if (SUPPORTED.includes(item.lang)) return item.lang;
  }
  return '';
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  // Yalnızca çıplak kök "/" isteğinde devreye girer
  if (url.pathname !== '/') {
    return next();
  }

  // Arama motoru ve sosyal önizleme botlarını yönlendirme
  const ua = request.headers.get('user-agent') || '';
  if (BOT_RE.test(ua)) {
    return next();
  }

  // Kullanıcı önceden manuel dil seçtiyse msk_lang çerezini kullan
  const saved = getCookie(request.headers.get('cookie'), 'msk_lang');
  if (saved && SUPPORTED.includes(saved)) {
    return Response.redirect(`${url.origin}/${saved}/`, 302);
  }

  // İlk ziyarette Accept-Language eşleşiyorsa 302 yönlendir; eşleşmiyorsa /tr/
  const preferred = pickFromAcceptLanguage(request.headers.get('accept-language')) || 'tr';
  return Response.redirect(`${url.origin}/${preferred}/`, 302);
}

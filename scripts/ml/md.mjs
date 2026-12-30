// Sıfır metin değişiklikli Markdown ayrıştırıcı — istatistik bloklarını web çıktısından ayıklar.

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function stripStatsAndMeta(rawMd) {
  let text = rawMd.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

  // Alt istatistik bloğunu (--- + > **İstatistik...**) tamamen kaldır
  text = text.replace(/\n+---\s*\n+> \*\*(?:İstatistik|Statistics|الإحصائيات)[\s\S]*$/i, '\n');
  text = text.replace(/\n+> \*\*(?:İstatistik|Statistics|الإحصائيات)[\s\S]*$/i, '\n');

  let title = '';
  let metaDesc = '';

  // Üst bilgi bloğunu (kurumsal/apps) ayıkla: # Başlık\n> **Grup:**...\n> **Meta Açıklama:**...\n---
  const headerMatch = text.match(/^# ([^\n]+)\n+(> [^\n]+\n+)+---\s*\n+/);
  if (headerMatch) {
    title = headerMatch[1].trim();
    const metaMatch = headerMatch[0].match(/\*\*(?:Meta Açıklama|Meta Description|وصف ميتا|Meta-Beschreibung|Descripción meta|Méta-description|Deskripsi Meta|Penerangan Meta|Мета-описание)[^*]*\*\*\s*:?\s*([^\n]+)/i);
    if (metaMatch) metaDesc = metaMatch[1].trim();
    text = text.slice(headerMatch[0].length);
  }

  return { title, metaDesc, body: text.trim() };
}

function renderInline(line) {
  let s = escapeHtml(line);
  // Görseller
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy" style="max-width:100%;height:auto;border-radius:10px;margin:1rem 0;">`);
  // Bağlantılar
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => `<a href="${href}">${label}</a>`);
  // Kalın + italik, kalın, italik, kod
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  return s;
}

export function extractBlogMeta(body) {
  const lines = body.split('\n');
  let title = '';
  let subtitle = '';
  let firstParagraph = '';
  const bodyStartLines = [];
  let skipHero = false;

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!title && t.startsWith('# ')) {
      title = t.replace(/^#+\s*/, '').replace(/\*\*/g, '').trim();
      continue;
    }
    if (title && !subtitle && /^\*[^*].*[^*]\*$/.test(t)) {
      subtitle = t.replace(/^\*|\*$/g, '').trim();
      continue;
    }
    if (!skipHero && (t.startsWith('**Etiketler:**') || t.startsWith('**Tags:**') || t.startsWith('**الوسوم:**') || t.startsWith('!['))) {
      continue;
    }
    if (!skipHero && t === '---') {
      skipHero = true;
      continue;
    }
    bodyStartLines.push(lines[i]);
    if (!firstParagraph && t.length > 40 && !t.startsWith('#') && !t.startsWith('>') && !t.startsWith('![')) {
      firstParagraph = t.replace(/[*_`]/g, '').slice(0, 175);
    }
  }

  return {
    title,
    subtitle,
    excerpt: firstParagraph,
    cleanBody: skipHero ? bodyStartLines.join('\n').trim() : body,
  };
}

export function markdownToHtml(md) {
  const lines = md.split('\n');
  const out = [];
  let inList = null;

  const closeList = () => {
    if (inList) {
      out.push(`</${inList}>`);
      inList = null;
    }
  };

  for (const raw of lines) {
    const t = raw.trim();
    if (!t) {
      closeList();
      continue;
    }
    if (t === '---') {
      closeList();
      out.push('<hr>');
      continue;
    }
    const h = t.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      closeList();
      const lvl = Math.min(h[1].length + 1, 4); // gövdede tek h1 kalsın
      out.push(`<h${lvl}>${renderInline(h[2])}</h${lvl}>`);
      continue;
    }
    if (t.startsWith('> ')) {
      closeList();
      out.push(`<blockquote>${renderInline(t.slice(2))}</blockquote>`);
      continue;
    }
    const ul = t.match(/^[-*•]\s+(.+)$/);
    if (ul) {
      if (inList !== 'ul') {
        closeList();
        out.push('<ul>');
        inList = 'ul';
      }
      out.push(`<li>${renderInline(ul[1])}</li>`);
      continue;
    }
    const ol = t.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (inList !== 'ol') {
        closeList();
        out.push('<ol>');
        inList = 'ol';
      }
      out.push(`<li>${renderInline(ol[1])}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${renderInline(t)}</p>`);
  }
  closeList();
  return out.join('\n');
}

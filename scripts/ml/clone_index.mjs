import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, SITE_URL } from './config.mjs';
import { buildHreflangTags, buildLangSwitcher } from './layout.mjs';

const ui = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'i18n', 'ui.json'), 'utf8'));
const baseHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

function rewriteInternalLinks(html, lang) {
  return html
    .replace(/href="\/"/g, `href="/${lang}/"`)
    .replace(/href="\/ramazan\/"/g, `href="/${lang}/ramazan/"`)
    .replace(/href="\/blog\/"/g, `href="/${lang}/blog/"`)
    .replace(/href="\/blog\/([^"]+)"/g, (_m, slug) => `href="/${lang}/blog/${slug}.html"`)
    .replace(/href="\/apps"/g, `href="/${lang}/apps.html"`)
    .replace(/href="\/apps\/([^"]+)"/g, (_m, slug) => `href="/${lang}/apps/${slug}.html"`)
    .replace(/href="\/(about|bizkimiz|contact|destek|vitrin|faq|privacy|cookies|kvkk|terms)"/g, (_m, p) => `href="/${lang}/${p}.html"`);
}

function applyLangChrome(html, lang) {
  const t = ui[lang];
  let out = html;

  // <html lang dir> ve <body class>
  out = out.replace(/<html lang="tr">/, `<html lang="${t.htmlLang}" dir="${t.dir}">`);
  out = out.replace(/<body class="lang-tr">/, `<body class="lang-${lang}">`);

  // canonical + 9 dilli hreflang + lang-switcher css/js
  out = out.replace(
    /<link rel="canonical" href="https:\/\/msklabs\.org\/">/,
    `<link rel="canonical" href="${SITE_URL}/${lang}/">\n${buildHreflangTags('index')}`,
  );
  out = out.replace(
    /<link rel="stylesheet" href="\/assets\/css\/global\.css\?v=55">/,
    `<link rel="stylesheet" href="/assets/css/global.css?v=55">\n    <link rel="stylesheet" href="/assets/css/lang-switcher.css?v=1">\n    <script src="/assets/js/lang-cookie.js?v=1" defer></script>`,
  );

  // Mevcut antet içine dokunmadan tema ikonunun 10px soluna dil açılır listesi
  out = out.replace(
    /<div class="lang-switcher">\s*<button id="themeToggleBtn"/,
    `<div class="lang-switcher" style="display: inline-flex; align-items: center;">\n          ${buildLangSwitcher(lang, 'index', ui)}\n          <button id="themeToggleBtn"`,
  );

  // İç linkleri /<lang>/... yap
  out = rewriteInternalLinks(out, lang);
  return out;
}

function applyArabicContent(html) {
  const t = ui.ar;
  const n = t.nav;
  const replacements = [
    ['<title>MSK Labs | Kullanıcı Odaklı, Güvenli ve Gizlilik Odaklı Yazılım</title>', '<title>MSK Labs | برمجيات تركز على المستخدم والأمان والخصوصية</title>'],
    ['content="MSK Labs; kullanıcı dostu, güvenli ve gizlilik odaklı mobil, masaüstü ve web uygulamaları geliştiren bağımsız bir teknoloji ekibidir."', 'content="MSK Labs فريق تقني مستقل يطور تطبيقات سهلة الاستخدام وآمنة وتحترم الخصوصية للهواتف المحمولة والحواسيب والويب."'],
    ['<span>🏠 ANA SAYFA</span>', `<span>🏠 ${n.home}</span>`],
    ['title="Tema Değiştir"', `title="${t.ui.theme}"`],
    ['aria-label="Menüyü Aç/Kapat"', `aria-label="${t.ui.menu}"`],
    ['>Ana Sayfa</a>', `>${n.home}</a>`],
    ['>Ramazan Ajandası</a>', `>${n.ramazan}</a>`],
    ['>Blog</a>', `>${n.blog}</a>`],
    ['>Uygulamalarımız</a>', `>${n.apps}</a>`],
    ['>Hakkımızda</a>', `>${n.about}</a>`],
    ['>Biz Kimiz</a>', `>${n.bizkimiz}</a>`],
    ['>Destek &amp; Talep</a>', `>${n.support}</a>`],
    ['>İletişim</a>', `>${n.contact}</a>`],
    ['>Vitrin</a>', `>${n.showcase}</a>`],
    ['>SSS</a>', `>${n.faq}</a>`],
    ['>Gizlilik Politikası</a>', `>${n.privacy}</a>`],
    ['>Çerez Politikası</a>', `>${n.cookies}</a>`],
    ['>KVKK</a>', `>${n.kvkk}</a>`],
    ['>Kullanım Koşulları</a>', `>${n.terms}</a>`],
    ['>🏠 Ana Sayfa</a>', `>🏠 ${n.home}</a>`],
    ['>🌙 Ramazan Ajandası</a>', `>🌙 ${n.ramazan}</a>`],
    ['>✍️ Blog</a>', `>✍️ ${n.blog}</a>`],
    ['>📱 Uygulamalarımız</a>', `>📱 ${n.apps}</a>`],
    ['>ℹ️ Hakkımızda</a>', `>ℹ️ ${n.about}</a>`],
    ['>🎫 Destek &amp; Talep</a>', `>🎫 ${n.support}</a>`],
    ['>📞 İletişim</a>', `>📞 ${n.contact}</a>`],
    ['© 2026 MSK Labs. Tüm hakları saklıdır.', t.ui.copyright],
    ['MSK Labs – Kullanıcı Odaklı, Güvenli ve Gizlilik Odaklı Yazılım', 'MSK Labs – برمجيات تركز على المستخدم والأمان والخصوصية'],
    ['Özgün, kullanıcı dostu ve güvenilir yazılım çözümleri.', 'حلول برمجية أصلية وسهلة الاستخدام وموثوقة.'],
    ['>MSK Labs Nedir?</h2>', '>ما هي MSK Labs؟</h2>'],
    ["MSK Labs, <strong>Müslüman</strong>, <strong>Samimi</strong> ve <strong>Kararlı</strong> insanların bir araya gelerek oluşturduğu; insanlara fayda sağlayabilecek teknoloji ve sosyal yapılar üretmeyi amaçlayan bağımsız bir ekip çalışmasıdır.", "MSK Labs مبادرة فريق مستقل يجمع بين أناس <strong>مسلمين</strong> و<strong>مخلصين</strong> و<strong>حازمين</strong>، وتهدف إلى إنتاج تقنيات وبُنى اجتماعية يمكنها أن تنفع الناس."],
    ['Bugün çalışmalarımızın merkezinde yazılım bulunuyor. Mobil, masaüstü ve web alanlarında; insanların günlük hayatında karşılaşabileceği ihtiyaçlara yönelik, mümkün olduğunca güvenli, mahremiyete saygılı, ulaşılabilir ve kullanıcı odaklı ürünler geliştirmeye çalışıyoruz.', 'اليوم، تقع البرمجيات في قلب أعمالنا. وفي مجالات الهواتف المحمولة والحواسيب والويب، نعمل على تطوير منتجات آمنة قدر الإمكان، وتحترم الخصوصية، ويسهل الوصول إليها، وتركز على المستخدم، لتلبية الاحتياجات التي قد يواجهها الناس في حياتهم اليومية.'],
    ["MSK Labs'ı yalnızca yazılım üreten bir ekip olarak görmüyoruz. Teknolojinin insan hayatına nasıl dokunduğunu, kullanıcıların verilerinin ve güveninin nasıl korunması gerektiğini önemsiyor; imkânlarımız ölçüsünde insanlara fayda sağlayan yapılar oluşturmayı hedefliyoruz.", 'نحن لا ننظر إلى MSK Labs على أنها مجرد فريق ينتج البرمجيات؛ بل نهتم بكيفية ملامسة التكنولوجيا لحياة الإنسان، وكيفية حماية بيانات المستخدمين وثقتهم، ونسعى قدر إمكاناتنا إلى بناء هياكل تعود بالنفع على الناس.'],
    ["Bu anlayışın yanında <a href=\"/ar/blog/\" style=\"color: var(--primary-color, #2563eb); text-decoration: underline;\">Blog</a> bölümümüzde düşüncelerimizi, yaşanmışlıklardan çıkardığımız tecrübeleri ve güncel olaylara MSK Labs'ın bakışını paylaşıyoruz.", 'وإلى جانب هذا النهج، نشارك في قسم <a href="/ar/blog/" style="color: var(--primary-color, #2563eb); text-decoration: underline;">المدونة</a> أفكارنا، والتجارب التي استخلصناها مما عشناه، ورؤية MSK Labs للأحداث الجارية.'],
    ['Bugün küçük bir ekip olarak başlayan bu çalışma, gelecekte farklı teknoloji alanlarında daha kapsamlı ve insan odaklı ürünler geliştirebilecek bir yapıya dönüşmeyi hedefliyor.', 'هذا العمل الذي بدأ اليوم بفريق صغير يهدف في المستقبل إلى التحول إلى كيان قادر على تطوير منتجات أكثر شمولًا وتمحورًا حول الإنسان في مجالات تقنية مختلفة.'],
    ['MSK Labs hakkında bizi, çalışma anlayışımızı, hedeflerimizi ve yaptığımız çalışmaları daha yakından tanımak için:', 'للتعرف عن قرب على MSK Labs، وعلى أسلوب عملنا، وأهدافنا، والأعمال التي ننجزها:'],
    ['>Devamını Oku →</a>', '>اقرأ المزيد ←</a>'],
    ['<span>Bizce</span>', '<span>برأينا</span>'],
    ['>Makale &amp; Fikir</span>', '>مقالات وأفكار</span>'],
    ['Teknolojiye, hayata ve insanlığa derin bakış. Özgün fikir yazıları, incelemeler ve değerlendirmeler.', 'نظرة عميقة في التكنولوجيا والحياة والإنسانية. مقالات فكرية أصلية، ومراجعات، وتقييمات.'],
    ['>Öne Çıkan Yazılar</div>', '>أبرز المقالات</div>'],
    ['• Neden Yazıyoruz? — Sessiz Kalabalığın Sesi', '• لماذا نكتب؟ — صوت الحشد الصامت'],
    ['• Neden Ücretsiz? — Kullanıcıyı Önceleyen Yazılım', '• لماذا هي مجانية؟ — برمجيات تضع المستخدم أولًا'],
    ['• Sınavsız Liseye ve Üniversiteye Geçiş Projesi', '• مشروع الانتقال دون امتحانات (سلسلة من 6 أجزاء)'],
    ['>Tüm Blog Yazılarını Oku →</a>', '>اقرأ جميع مقالات المدونة ←</a>'],
    ['<span>Uygulamalarımız</span>', `<span>${n.apps}</span>`],
    ['>Portföy</span>', '>معرض الأعمال</span>'],
    ['Kullanıcı verisine ve gizliliğine saygılı, ücretsiz ve aktif kullanım deneyimini bozmayan mobil ve masaüstü yazılım çözümleri.', 'حلول برمجية للهواتف المحمولة والحواسيب تحترم بيانات المستخدم وخصوصيته، ومجانية، ولا تعكّر تجربة الاستخدام الفعلي.'],
    ['>Öne Çıkan Çözümler</div>', '>أبرز الحلول</div>'],
    ['>Tüm Uygulamaları İncele →</a>', '>استعرض جميع التطبيقات ←</a>'],
    ['<span>Güncel</span>', '<span>المستجدات</span>'],
    ['>Duyuru &amp; Analiz</span>', '>إعلانات وتحليلات</span>'],
    ["Yaşanan güncel gelişmelere MSK Labs'ın bakışı, arka plan analizleri ve platform duyuruları.", 'رؤية MSK Labs للتطورات الجارية، وتحليلات الخلفيات، وإعلانات المنصة.'],
    ['>Son Güncel Yazı</div>', '>آخر مقال حالي</div>'],
    ['• Maçın Ertelenme Düdüğü Çalar, Herkes Kaldığı Yerden Devam Eder', '• تنطلق صافرة تأجيل المباراة، ويواصل الجميع من حيث توقفوا'],
    ['>Güncel Akışını İncele →</a>', '>تصفح آخر المستجدات ←</a>'],
    ['<span>Anıltılar</span>', '<span>ذكريات</span>'],
    ['>Hatırat &amp; Tecrübe</span>', '>مذكرات وتجارب</span>'],
    ['Yaşanmış tecrübeler, ders çıkarılacak samimi anlatılar, insan hikayeleri ve iz bırakan unutulmaz anılar.', 'تجارب معاشة، وروايات صادقة يُستخلص منها العِبر، وقصص إنسانية، وذكريات لا تُنسى تترك أثرًا.'],
    ['>Öne Çıkan Anıltılar</div>', '>أبرز الذكريات</div>'],
    ['• Hulusi Bey', '• السيد خلوصي'],
    ['• Meslekçi Mehmet Amca', '• العم محمد مدرس المواد المهنية'],
    ['• Tavuk Çevirme', '• دجاج مشوي على السيخ'],
    ['>Anıltıları Okumaya Başla →</a>', '>ابدأ قراءة الذكريات ←</a>'],
  ];

  let out = html;
  for (const [from, to] of replacements) {
    out = out.replaceAll(from, to);
  }
  return out;
}

fs.writeFileSync(path.join(ROOT_DIR, 'tr', 'index.html'), applyLangChrome(baseHtml, 'tr'), 'utf8');
fs.writeFileSync(path.join(ROOT_DIR, 'ar', 'index.html'), applyArabicContent(applyLangChrome(baseHtml, 'ar')), 'utf8');
console.log('CLONED tr/index.html & ar/index.html WITH 100% ORIGINAL DESIGN, FONTS & HEADER');

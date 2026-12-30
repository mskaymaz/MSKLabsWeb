import path from 'node:path';

export const SITE_URL = 'https://msklabs.org';
export const BLOGS_DIR = 'D:\\Code\\mskaymaz\\blogs';
export const UCAYLAR_DIR = 'D:\\Code\\mskaymaz\\UcAylar\\docs\\ajanda\\2027';
export const ROOT_DIR = path.resolve(process.cwd());

// ISO sıralı 9 dil (AGENTS.md §7)
export const LANGS = ['ar', 'de', 'en', 'es', 'fr', 'id', 'ms', 'ru', 'tr'];

// Stage 1'de doğrulanan reklam/analitik hariç tutma listeleri
export const NO_YANDEX = new Set([
  '404', 'cookies', 'kvkk', 'maintenance', 'privacy', 'status', 'terms',
  'ramazan/hesap', 'ramazan/kitap',
]);
export const NO_ADSENSE = new Set([
  ...NO_YANDEX,
  'app', 'contact', 'destek',
  'ramazan/imsakiye', 'ramazan/indir', 'ramazan/nasil-kullanilir',
]);
export const NO_ANALYTICS = new Set(['ramazan/hesap', 'ramazan/kitap']);
export const NO_SEO_META = new Set(['404', 'maintenance', 'ramazan/hesap']);

// 16 kurumsal kaynak → çıktı göreli yolu
export const KURUMSAL_PAGES = [
  'index', 'about', 'bizkimiz', 'contact', 'faq', 'destek',
  'privacy', 'terms', 'kvkk', 'cookies', 'status', 'maintenance',
  '404', 'apps', 'app', 'vitrin',
];

// 7 uygulama kaynak → çıktı göreli yolu (/apps/<slug>.html)
export const APP_PAGES = [
  'date_counter', 'deskpilot', 'enyakin', 'gcpiluyari',
  'haydinamaza', 'librarya', 'rekatsay',
];

// 14 blog yazısı (sıralı; seri olanlar seriesId/seriesOrder taşır)
export const BLOG_POSTS = [
  { dir: '001-neden-yaziyoruz', slug: 'blog-nedir', image: '/media/blog/bizce/001-bizce-nedir.webp', category: 'bizce' },
  { dir: '002-neden-ucretsiz', slug: 'neden-ucretsiz', image: '/media/blog/bizce/002-neden-ucretsiz.webp', category: 'bizce' },
  { dir: '003-macin-ertelenme-dudugu-calar', slug: 'macin-ertelenme-dudugu-calar', image: '/media/blog/guncel/macin-ertelenme-dudugu-calar.webp', category: 'guncel' },
  { dir: '004-meb-projesi-01-giris', slug: 'meb-projesi-01-giris', image: '/media/blog/bizce/003-meb-projesi-2012-giris.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 1 },
  { dir: '005-meb-projesi-02-kademeli-egitim', slug: 'meb-projesi-02-kademeli-egitim', image: '/media/blog/bizce/004-meb-projesi-2012-02-kademeli-egitim.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 2 },
  { dir: '006-meb-projesi-03-sinav-ve-kota', slug: 'meb-projesi-03-sinav-ve-kota', image: '/media/blog/bizce/005-meb-projesi-2012-03-sinav-ve-kota.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 3 },
  { dir: '007-meb-projesi-04-sinav-merkezleri', slug: 'meb-projesi-04-sinav-merkezleri', image: '/media/blog/bizce/006-meb-projesi-2012-04-sinav-merkezleri.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 4 },
  { dir: '008-meb-projesi-05-universite-gecis', slug: 'meb-projesi-05-universite-gecis', image: '/media/blog/bizce/007-meb-projesi-2012-05-universite-gecis.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 5 },
  { dir: '009-meb-projesi-06-ogretmen-ve-denetleme', slug: 'meb-projesi-06-ogretmen-ve-denetleme', image: '/media/blog/bizce/008-meb-projesi-2012-06-ogretmen-ve-denetleme.webp', category: 'bizce', seriesId: 'meb-2012', seriesOrder: 6 },
  { dir: '010-hulusi-bey', slug: 'hulusi-bey', image: '/media/blog/aniltilar/hulusi-bey.webp', category: 'aniltilar' },
  { dir: '011-meslekci-mehmet-amca', slug: 'meslekci-mehmet-amca', image: '/media/blog/aniltilar/meslekci-mehmet-amca.webp', category: 'aniltilar' },
  { dir: '012-tavuk-cevirme', slug: 'tavuk-cevirme', image: '/media/blog/aniltilar/tavuk-cevirme.webp', category: 'aniltilar' },
  { dir: '013-lavaboda-abdest-israf-haramdir', slug: 'lavaboda-abdest-israf-haramdir', image: '/media/blog/aniltilar/lavaboda-abdest-israf-haramdir.webp', category: 'aniltilar' },
  { dir: '014-doc-fati-dans-dersinde', slug: 'doc-fati-dans-dersinde', image: '/media/blog/aniltilar/doc-fati-dans-dersinde.webp', category: 'aniltilar' },
];

export const RAMAZAN_PAGES = ['index', 'imsakiye', 'indir', 'nasil-kullanilir', 'hesap'];

export function pageUrlPath(lang, pageKey) {
  if (pageKey === 'index') return `/${lang}/`;
  if (pageKey === 'blog/index') return `/${lang}/blog/`;
  if (pageKey === 'ramazan/index') return `/${lang}/ramazan/`;
  return `/${lang}/${pageKey}.html`;
}

export function neutralXDefaultPath(pageKey) {
  if (pageKey === 'index') return `${SITE_URL}/`;
  return `${SITE_URL}${pageUrlPath('tr', pageKey)}`;
}

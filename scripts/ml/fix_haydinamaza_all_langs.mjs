import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const HN = {
  ar: {
    intro: '<strong>Haydi Namaza</strong> يتيح لك متابعة مواقيت الصلاة اليومية، وتحديد اتجاه القبلة بدقة، وتنظيم صلواتك بمساعدة التذكير الذكي والعمل الكامل دون إنترنت.',
    titles: [
      'مواقيت الصلاة والمؤقت الحي / الأدوات المصغّرة',
      'أضف أوقات النوافل حسب حاجتك',
      'أوقات الكراهة والتنبيه البصري الذكي',
      'تحديد اتجاه القبلة بسهولة وموثوقية',
      'محتوى ديني يومي وقراءة صوتية (TTS)',
      'إشعارات وتذكيرات صوتية قابلة للتخصيص',
      'إدارة المواقع والمدن المفضلة',
      'عمل كامل دون إنترنت (تخزين 7 أيام) والخصوصية',
    ],
    directDl: 'تحميل مباشر',
    fastCdn: '(CDN سريع)',
    jsonDesc: 'HaydiNamaza تطبيق مجاني من MSK Labs يقدم مواقيت الصلاة حسب الموقع وتنظيم العبادات وإدارة الوقت بذكاء.',
  },
  de: {
    intro: '<strong>Haydi Namaza</strong> hilft Ihnen, tägliche Gebetszeiten zu verfolgen, die Qibla-Richtung zuverlässig zu bestimmen und Ihren Alltag mit smarten Erinnerungen offline zu planen.',
    titles: [
      'Gebetszeiten & Live-Countdown / Widgets',
      'Freiwillige Gebetszeiten nach Bedarf hinzufügen',
      'Karaha-Zeiten & intelligente visuelle Warnung',
      'Zuverlässige und einfache Qibla-Bestimmung',
      'Tägliche religiöse Inhalte & Vorlesefunktion (TTS)',
      'Anpassbare Benachrichtigungen & Tonerinnerungen',
      'Standortverwaltung & Favoritenstädte',
      '100 % Offline-Nutzung (7-Tage-Cache) & Datenschutz',
    ],
    directDl: 'Direkt herunterladen',
    fastCdn: '(Schnelles CDN)',
    jsonDesc: 'HaydiNamaza ist eine kostenlose App von MSK Labs mit standortbasierten Gebetszeiten und smarter Zeitplanung.',
  },
  en: {
    intro: '<strong>Haydi Namaza</strong> helps you track daily prayer times, find the Qibla direction reliably, and organize your prayers with smart reminders and full offline support.',
    titles: [
      'Prayer Times & Live Countdown / Widgets',
      'Add Voluntary Prayer Times as Needed',
      'Karaha Times & Smart Visual Alert',
      'Reliable & Easy Qibla Direction Finder',
      'Daily Religious Content & Text-to-Speech (TTS)',
      'Customizable Notifications & Audio Reminders',
      'Location Management & Favorite Cities',
      '100% Offline Use (7-Day Cache) & Privacy',
    ],
    directDl: 'Direct Download',
    fastCdn: '(Fast CDN)',
    jsonDesc: 'HaydiNamaza is a free MSK Labs app offering location-based prayer times, worship planning, and smart time management.',
  },
  es: {
    intro: '<strong>Haydi Namaza</strong> te permite seguir los horarios diarios de oración, encontrar la dirección de la Qibla con precisión y organizar tu día con recordatorios inteligentes sin conexión.',
    titles: [
      'Horarios de oración y cuenta regresiva / Widgets',
      'Añade horarios de oraciones voluntarias',
      'Horarios de karaha y alerta visual inteligente',
      'Búsqueda fiable y sencilla de la Qibla',
      'Contenido diario y lectura en voz alta (TTS)',
      'Notificaciones y recordatorios personalizables',
      'Gestión de ubicaciones y ciudades favoritas',
      'Uso 100 % sin conexión (caché de 7 días) y privacidad',
    ],
    directDl: 'Descarga directa',
    fastCdn: '(CDN rápido)',
    jsonDesc: 'HaydiNamaza es una app gratuita de MSK Labs con horarios de oración por ubicación y gestión inteligente del tiempo.',
  },
  fr: {
    intro: '<strong>Haydi Namaza</strong> vous aide à suivre les horaires quotidiens de prière, trouver la Qibla avec fiabilité et organiser vos prières grâce à des rappels intelligents hors ligne.',
    titles: [
      'Horaires de prière & compte à rebours / Widgets',
      'Ajoutez des horaires de prières surérogatoires',
      'Heures déconseillées & alerte visuelle intelligente',
      'Détection fiable et simple de la Qibla',
      'Contenus quotidiens & lecture vocale (TTS)',
      'Notifications et rappels audio personnalisables',
      'Gestion des lieux et villes favorites',
      '100 % hors ligne (cache 7 jours) & confidentialité',
    ],
    directDl: 'Téléchargement direct',
    fastCdn: '(CDN rapide)',
    jsonDesc: 'HaydiNamaza est une application gratuite de MSK Labs offrant les horaires de prière selon votre position.',
  },
  id: {
    intro: '<strong>Haydi Namaza</strong> membantu Anda memantau waktu salat harian, menemukan arah kiblat secara akurat, dan mengatur ibadah dengan pengingat cerdas secara luring.',
    titles: [
      'Jadwal Salat & Hitung Mundur / Widget',
      'Tambahkan Waktu Salat Sunnah Sesuai Kebutuhan',
      'Waktu Terlarang & Peringatan Visual Cerdas',
      'Penunjuk Arah Kiblat Mudah dan Akurat',
      'Konten Harian & Pembacaan Suara (TTS)',
      'Notifikasi & Pengingat Suara yang Dapat Diatur',
      'Manajemen Lokasi & Kota Favorit',
      '100% Luring (Cache 7 Hari) & Privasi',
    ],
    directDl: 'Unduh Langsung',
    fastCdn: '(CDN Cepat)',
    jsonDesc: 'HaydiNamaza adalah aplikasi gratis MSK Labs dengan jadwal salat berbasis lokasi dan pengelolaan waktu cerdas.',
  },
  ms: {
    intro: '<strong>Haydi Namaza</strong> membantu anda menjejaki waktu solat harian, menentukan arah kiblat dengan tepat, dan mengurus ibadah dengan peringatan pintar secara luar talian.',
    titles: [
      'Waktu Solat & Kira Detik / Widget',
      'Tambah Waktu Solat Sunat Mengikut Keperluan',
      'Waktu Makruh & Amaran Visual Pintar',
      'Penentuan Arah Kiblat Mudah dan Tepat',
      'Kandungan Harian & Bacaan Suara (TTS)',
      'Pemberitahuan & Peringatan Audio Boleh Ubah',
      'Pengurusan Lokasi & Bandar Kegemaran',
      '100% Luar Talian (Cache 7 Hari) & Privasi',
    ],
    directDl: 'Muat Turun Terus',
    fastCdn: '(CDN Pantas)',
    jsonDesc: 'HaydiNamaza ialah aplikasi percuma MSK Labs dengan waktu solat mengikut lokasi dan pengurusan masa pintar.',
  },
  ru: {
    intro: '<strong>Haydi Namaza</strong> помогает отслеживать ежедневное время намаза, точно определять направление киблы и планировать поклонение с умными напоминаниями полностью офлайн.',
    titles: [
      'Время намаза, живой таймер и виджеты',
      'Добавление дополнительных (нафиль) времён',
      'Нежелательные (карахат) периоды и умное оповещение',
      'Надёжное и простое определение киблы',
      'Ежедневные материалы и озвучивание (TTS)',
      'Настраиваемые уведомления и звуковые сигналы',
      'Управление локациями и избранные города',
      '100% офлайн-работа (кэш на 7 дней) и конфиденциальность',
    ],
    directDl: 'Прямая загрузка',
    fastCdn: '(Быстрый CDN)',
    jsonDesc: 'HaydiNamaza — бесплатное приложение MSK Labs с расписанием молитв по геолокации и умным планированием.',
  },
};

const TR_TITLES = [
  'Namaz Vakitleri &amp; Canlı Sayaç / Widgetler',
  'İhtiyacınıza Göre Nafile Vakitler Ekleyin',
  'Kerahat Vakitleri &amp; Akıllı Görsel Uyarı',
  'Güvenilir ve Kolay Kıble Yönü Tespiti',
  'Günlük Dinî İçerikler &amp; Sesli Okuma (TTS)',
  'Özelleştirilebilir Bildirimler &amp; Sesli Hatırlatma',
  'Konum Yönetimi &amp; Favori Şehirler',
  '%100 Çevrimdışı Kullanım (7 Günlük Önbellek) &amp; Gizlilik',
];

let count = 0;
for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const d = HN[lang];
  const p = `${lang}/apps/haydinamaza.html`;
  let h = fs.readFileSync(p, 'utf8');
  h = h
    .replace(/"description": "HaydiNamaza; lokasyon bazlı[^"]*"/, `"description": "${d.jsonDesc}"`)
    .replace(/<span class="lang-tr"><strong>Haydi Namaza<\/strong>;[\s\S]*?<\/span>/, `<span>${d.intro}</span>`)
    .replace(/Doğrudan İndir(<span[^>]*>)\(Hızlı CDN\)(<\/span>)/, `${escapeHtml(d.directDl)}$1${escapeHtml(d.fastCdn)}$2`);

  for (let i = 0; i < TR_TITLES.length; i++) {
    h = h.replace(TR_TITLES[i], escapeHtml(d.titles[i]));
  }
  fs.writeFileSync(p, h, 'utf8');
  count++;
}
console.log('Fixed haydinamaza.html across', count, 'languages.');

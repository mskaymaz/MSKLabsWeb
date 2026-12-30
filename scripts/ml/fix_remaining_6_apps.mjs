import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const T = {
  ar: {
    directDl: 'تحميل مباشر', fastCdn: '(CDN سريع)',
    rsHow: '<strong>كيف يُستخدم؟</strong> بعد فتح التطبيق اضغط زر البدء في منتصف الشاشة، ثم ضع الهاتف بالقرب من موضع السجود.',
    rsT: ['كشف السجود التلقائي بدون لمس', 'عدّاد الركعات والسجدات', 'معايرة سهلة وضبط الحساس', 'الوضع الفاتح / الداكن', 'تصميم هادئ وبسيط', 'عمل كامل دون إنترنت وخصوصية تامة'],
    dcIntro: '<strong>Date Counter</strong> يساعدك على متابعة التقاعد والامتحانات والمشاريع والأهداف الشخصية بعدّاد مباشر على سطح المكتب وشريط المهام.',
    dcT: ['التكامل مع شريط المهام', '3 أوضاع حساب مختلفة', 'تنسيقات زمنية متعددة', 'تصميم بصري متقدم وخطوط', 'دعم متعدد اللغات', 'خصوصية 100% وأمان دون إنترنت'],
    dcPriv: 'لا يتطلب حسابًا؛ تُحفظ جميع بياناتك محليًا على جهازك (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> نظام إدارة مكتبات ويب حديث وشامل مطوّر للجامعات والمؤسسات وجميع وحدات المكتبات والأفراد.',
    libLang: 'TR (نشط · متوافق مع اللغات الأخرى)',
    dpT: ['إضافات معيارية', 'لوحة أوامر سريعة'],
    eyT: ['محرك خرائط مباشر', 'ملاحة بنقرة واحدة'],
    gcT: ['حماية صحة البطارية', 'أصوات قابلة للتخصيص'],
  },
  de: {
    directDl: 'Direkt herunterladen', fastCdn: '(Schnelles CDN)',
    rsHow: '<strong>Wie wird es genutzt?</strong> Öffnen Sie die App, tippen Sie auf Start in der Bildschirmmitte und legen Sie das Telefon nahe dem Niederwerfungsbereich ab.',
    rsT: ['Kontaktlose automatische Sadschda-Erkennung', 'Rakaat- und Sadschda-Zähler', 'Einfache Kalibrierung & Sensor-Einstellung', 'Hell-/Dunkel-Modus', 'Ruhiges & minimalistisches Design', '100 % Offline & voller Datenschutz'],
    dcIntro: '<strong>Date Counter</strong> verfolgt Ruhestand, Prüfungen, Projekte und persönliche Ziele in Echtzeit auf Desktop und Taskleiste.',
    dcT: ['Taskleisten-Integration (Docking)', '3 verschiedene Berechnungsmodi', 'Mehrere Zeitformate', 'Erweitertes Design & Schriften', 'Mehrsprachige Unterstützung', '100 % Datenschutz & Offline-Sicherheit'],
    dcPriv: 'Kein Konto erforderlich; alle Daten bleiben lokal auf Ihrem PC (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> ist eine moderne und umfassende Web-Bibliothekssoftware für Universitäten, Institutionen und Privatpersonen.',
    libLang: 'TR (Aktiv · kompatibel mit weiteren Sprachen)',
    dpT: ['Modulare Erweiterungen', 'Schnelle Befehlspalette'],
    eyT: ['Live-Karten-Engine', 'Navigation mit einem Klick'],
    gcT: ['Akkugesundheits-Schutz', 'Anpassbare Töne'],
  },
  en: {
    directDl: 'Direct Download', fastCdn: '(Fast CDN)',
    rsHow: '<strong>How to Use?</strong> Open the app, press the start button in the center, and place the phone near the prostration spot.',
    rsT: ['Touchless Auto Prostration Detection', 'Rakat & Prostration Counter', 'Easy Calibration & Sensor Tuning', 'Light / Dark Mode', 'Calm & Minimalist Design', '100% Offline & Full Privacy'],
    dcIntro: '<strong>Date Counter</strong> tracks retirement, exams, projects, and personal goals in real time on your desktop and taskbar.',
    dcT: ['Taskbar Docking Integration', '3 Different Calculation Modes', 'Multiple Time Format Displays', 'Advanced Visual Design & Fonts', 'Multi-Language Support', '100% Privacy & Offline Security'],
    dcPriv: 'No account required; all goal data stays locally on your computer (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> is a modern, comprehensive web library system built for universities, institutions, and individuals.',
    libLang: 'TR (Active · ready for other languages)',
    dpT: ['Modular Plugins', 'Quick Command Palette'],
    eyT: ['Live Map Engine', 'One-Tap Navigation'],
    gcT: ['Battery Health Protection', 'Customizable Sounds'],
  },
  es: {
    directDl: 'Descarga directa', fastCdn: '(CDN rápido)',
    rsHow: '<strong>¿Cómo se usa?</strong> Abre la app, pulsa iniciar en el centro y coloca el teléfono cerca del lugar de postración.',
    rsT: ['Detección automática sin contacto', 'Contador de rakats y postraciones', 'Calibración fácil y ajuste del sensor', 'Modo claro / oscuro', 'Diseño tranquilo y minimalista', '100 % sin conexión y privacidad total'],
    dcIntro: '<strong>Date Counter</strong> sigue jubilación, exámenes, proyectos y metas personales en tiempo real en escritorio y barra de tareas.',
    dcT: ['Integración en barra de tareas', '3 modos de cálculo diferentes', 'Múltiples formatos de tiempo', 'Diseño visual avanzado y fuentes', 'Soporte multilingüe', '100 % privacidad y seguridad offline'],
    dcPriv: 'Sin cuenta; todos tus datos se guardan localmente en tu equipo (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> es un software web moderno e integral de biblioteca para universidades, instituciones y particulares.',
    libLang: 'TR (Activo · compatible con otros idiomas)',
    dpT: ['Complementos modulares', 'Paleta de comandos rápida'],
    eyT: ['Motor de mapas en vivo', 'Navegación en un toque'],
    gcT: ['Protección de batería', 'Sonidos personalizables'],
  },
  fr: {
    directDl: 'Téléchargement direct', fastCdn: '(CDN rapide)',
    rsHow: '<strong>Comment l’utiliser ?</strong> Ouvrez l’application, appuyez sur démarrer au centre et posez le téléphone près de l’endroit de prosternation.',
    rsT: ['Détection automatique sans contact', 'Compteur de rakats et prosternations', 'Calibration simple et réglage capteur', 'Mode clair / sombre', 'Design sobre et minimaliste', '100 % hors ligne & confidentialité'],
    dcIntro: '<strong>Date Counter</strong> suit retraite, examens, projets et objectifs personnels en temps réel sur le bureau et la barre des tâches.',
    dcT: ['Intégration à la barre des tâches', '3 modes de calcul différents', 'Multiples formats d’affichage', 'Design avancé et polices', 'Support multilingue', '100 % confidentialité & hors ligne'],
    dcPriv: 'Aucun compte requis ; vos données restent en local (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> est une application web moderne et complète de gestion de bibliothèque pour universités et institutions.',
    libLang: 'TR (Actif · compatible autres langues)',
    dpT: ['Extensions modulaires', 'Palette de commandes rapide'],
    eyT: ['Moteur de carte en direct', 'Navigation en un clic'],
    gcT: ['Protection de la batterie', 'Sons personnalisables'],
  },
  id: {
    directDl: 'Unduh Langsung', fastCdn: '(CDN Cepat)',
    rsHow: '<strong>Cara Menggunakan?</strong> Buka aplikasi, tekan tombol mulai di tengah, lalu letakkan ponsel di dekat tempat sujud.',
    rsT: ['Deteksi Sujud Otomatis Tanpa Sentuh', 'Penghitung Rakaat & Sujud', 'Kalibrasi Mudah & Pengaturan Sensor', 'Mode Terang / Gelap', 'Desain Tenang & Minimalis', '100% Luring & Privasi Penuh'],
    dcIntro: '<strong>Date Counter</strong> memantau pensiun, ujian, proyek, dan target pribadi secara langsung di desktop dan taskbar.',
    dcT: ['Integrasi Taskbar (Docking)', '3 Mode Perhitungan Berbeda', 'Beragam Format Waktu', 'Desain Visual & Font Lanjutan', 'Dukungan Multi-Bahasa', '100% Privasi & Keamanan Luring'],
    dcPriv: 'Tanpa akun; semua data tersimpan lokal di komputer Anda (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> adalah perangkat lunak perpustakaan web modern untuk universitas, lembaga, dan individu.',
    libLang: 'TR (Aktif · kompatibel bahasa lain)',
    dpT: ['Plugin Modular', 'Palet Perintah Cepat'],
    eyT: ['Mesin Peta Langsung', 'Navigasi Sekali Ketuk'],
    gcT: ['Perlindungan Kesehatan Baterai', 'Suara Dapat Disesuaikan'],
  },
  ms: {
    directDl: 'Muat Turun Terus', fastCdn: '(CDN Pantas)',
    rsHow: '<strong>Cara Menggunakan?</strong> Buka aplikasi, tekan butang mula di tengah, dan letakkan telefon berhampiran tempat sujud.',
    rsT: ['Pengesanan Sujud Automatik Tanpa Sentuh', 'Pengira Rakaat & Sujud', 'Kalibrasi Mudah & Tetapan Sensor', 'Mod Cerah / Gelap', 'Reka Bentuk Tenang & Minimalis', '100% Luar Talian & Privasi Penuh'],
    dcIntro: '<strong>Date Counter</strong> menjejaki persaraan, peperiksaan, projek dan sasaran peribadi secara langsung pada desktop dan bar tugas.',
    dcT: ['Integrasi Bar Tugas (Docking)', '3 Mod Pengiraan Berbeza', 'Pelbagai Format Masa', 'Reka Bentuk Visual & Fon Lanjutan', 'Sokongan Pelbagai Bahasa', '100% Privasi & Keselamatan Luar Talian'],
    dcPriv: 'Tanpa akaun; semua data disimpan setempat pada komputer anda (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> ialah perisian perpustakaan web moden untuk universiti, institusi dan individu.',
    libLang: 'TR (Aktif · serasi bahasa lain)',
    dpT: ['Pemalam Modular', 'Palet Arahan Pantas'],
    eyT: ['Enjin Peta Langsung', 'Navigasi Satu Klik'],
    gcT: ['Perlindungan Kesihatan Bateri', 'Bunyi Boleh Ubah'],
  },
  ru: {
    directDl: 'Прямая загрузка', fastCdn: '(Быстрый CDN)',
    rsHow: '<strong>Как пользоваться?</strong> Откройте приложение, нажмите кнопку старта в центре экрана и положите телефон рядом с местом земного поклона.',
    rsT: ['Бесконтактное автоопределение саджда', 'Счётчик ракатов и поклонов', 'Простая калибровка и настройка датчика', 'Светлая / тёмная тема', 'Спокойный минималистичный дизайн', '100% офлайн и полная конфиденциальность'],
    dcIntro: '<strong>Date Counter</strong> отслеживает выход на пенсию, экзамены, проекты и личные цели в реальном времени на рабочем столе и панели задач.',
    dcT: ['Интеграция с панелью задач', '3 режима расчёта', 'Несколько форматов времени', 'Продвинутый дизайн и шрифты', 'Поддержка нескольких языков', '100% конфиденциальность и офлайн'],
    dcPriv: 'Аккаунт не требуется; все данные хранятся локально на вашем ПК (<code>settings.json</code>).',
    libIntro: '<strong>Librarya</strong> — современная и комплексная веб-система для библиотек, университетов, организаций и частных лиц.',
    libLang: 'TR (Активен · совместим с другими языками)',
    dpT: ['Модульные плагины', 'Быстрая палитра команд'],
    eyT: ['Живой картографический движок', 'Навигация в один клик'],
    gcT: ['Защита здоровья батареи', 'Настраиваемые звуки'],
  },
};

const RS_TR = ['Temassız Otomatik Secde Algılama','Rekat ve Secde Sayacı','Kolay Kalibrasyon ve Sensör Ayarı','Açık / Koyu Mod (Sağ Üst Toggle)','Sakin ve Minimalist Tasarım','%100 Çevrimdışı Çalışma &amp; Tam Gizlilik'];
const DC_TR = ['Görev Çubuğu Entegrasyonu (Taskbar Docking)','3 Farklı Hesaplama Modu','Çoklu Zaman Formatı Gösterimi','Gelişmiş Görsel Tasarım &amp; Fontlar','Tam 3 Dil Desteği (TR, EN, AR)','%100 Gizlilik &amp; Çevrimdışı Güvenlik'];
const DP_TR = ['Modüler Eklentiler','Hızlı Komut Paleti'];
const EY_TR = ['Canlı Harita Motoru','Tek Tıkla Navigasyon'];
const GC_TR = ['Pil Sağlığı Koruması','Özelleştirilebilir Sesler'];

function repArr(h, trs, target) {
  trs.forEach((tr, i) => { h = h.replace(tr, escapeHtml(target[i])); });
  return h;
}

let files = 0;
for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const d = T[lang];

  // rekatsay
  {
    const p = `${lang}/apps/rekatsay.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<strong>Nasıl Kullanılır\?<\/strong>[^<]*/, d.rsHow)
      .replace(/Doğrudan İndir(<span[^>]*>)\(Hızlı CDN\)(<\/span>)/, `${escapeHtml(d.directDl)}$1${escapeHtml(d.fastCdn)}$2`);
    h = repArr(h, RS_TR, d.rsT);
    fs.writeFileSync(p, h, 'utf8'); files++;
  }

  // date_counter
  {
    const p = `${lang}/apps/date_counter.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<span class="lang-tr"><strong>Date Counter[\s\S]*?<\/span>/, `<span>${d.dcIntro}</span>`)
      .replace(/<span class="lang-tr">Üyelik veya hesap gerektirmez;[\s\S]*?<\/span>/, `<span>${d.dcPriv}</span>`)
      .replace(/Doğrudan İndir(<span[^>]*>)\(Hızlı CDN\)(<\/span>)/, `${escapeHtml(d.directDl)}$1${escapeHtml(d.fastCdn)}$2`);
    h = repArr(h, DC_TR, d.dcT);
    fs.writeFileSync(p, h, 'utf8'); files++;
  }

  // librarya
  {
    const p = `${lang}/apps/librarya.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<strong>Librarya<\/strong>;[\s\S]*?<\/p>/, `${d.libIntro}</p>`)
      .replace(/TR \(Aktif · Diğer dillere uyumlu\)/g, escapeHtml(d.libLang));
    fs.writeFileSync(p, h, 'utf8'); files++;
  }

  // deskpilot
  {
    const p = `${lang}/apps/deskpilot.html`;
    let h = repArr(fs.readFileSync(p, 'utf8'), DP_TR, d.dpT);
    fs.writeFileSync(p, h, 'utf8'); files++;
  }

  // enyakin
  {
    const p = `${lang}/apps/enyakin.html`;
    let h = repArr(fs.readFileSync(p, 'utf8'), EY_TR, d.eyT);
    fs.writeFileSync(p, h, 'utf8'); files++;
  }

  // gcpiluyari
  {
    const p = `${lang}/apps/gcpiluyari.html`;
    let h = repArr(fs.readFileSync(p, 'utf8'), GC_TR, d.gcT);
    fs.writeFileSync(p, h, 'utf8'); files++;
  }
}

console.log('Fixed remaining 6 app detail pages across 8 languages:', files, '/ 48');

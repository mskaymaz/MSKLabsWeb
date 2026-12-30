import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const FIX = {
  ar: {
    bizce: 'برأينا', apps: 'تطبيقاتنا', guncel: 'الأخبار', anilts: 'ذكريات',
    pinned: '• مشروع الانتقال إلى الثانوية والجامعة بدون امتحان',
    aboutBullets: [
      ['الأمان والخصوصية:', 'لا نعالج بيانات المستخدمين دون داعٍ، ولا ننقلها إلى خوادم خارجية دون إذن.'],
      ['الأداء:', 'نصمم برمجيات سريعة وخفيفة وصديقة للبطارية وموارد النظام.'],
      ['سهولة الوصول:', 'نوفر تجربة سهلة للجميع بواجهة بسيطة ومحتوى واضح.'],
    ],
    emailLabel: 'البريد الإلكتروني:',
    subDate: '(عداد التاريخ والأهداف)',
    subLib: '(نظام إدارة مكتبات ويب شامل)',
    contactTail: 'نقدّم الدعم للتطبيقات وبلاغات الأخطاء والتعاون المؤسسي وطلبات خصوصية البيانات عبر القنوات الرسمية أدناه.',
    viewFaq: 'استعرض الأسئلة',
    goDesk: 'الذهاب إلى مكتب الدعم المباشر',
    dateOct: '30 أكتوبر 2026',
    destekTail: 'لا يمكن إرسال بريد الرد.',
    guncelCap: 'الأخبار',
  },
  de: {
    bizce: 'Unsere Sicht', apps: 'Unsere Apps', guncel: 'Aktuelles', anilts: 'Erinnerungen',
    pinned: '• Prüfungsfreies Übergangsprojekt für Gymnasium & Universität',
    aboutBullets: [
      ['Sicherheit und Datenschutz:', 'Wir verarbeiten Nutzerdaten nicht unnötig und übertragen sie nicht ohne Erlaubnis an externe Server.'],
      ['Leistung:', 'Wir entwickeln akku- und ressourcenschonende, schnelle und schlanke Software.'],
      ['Barrierefreiheit:', 'Mit klarer Oberfläche und verständlichen Inhalten bieten wir einfache Nutzung für alle.'],
    ],
    emailLabel: 'E-Mail:',
    subDate: '(Datums- & Zielzähler)',
    subLib: '(Umfassende Web-Bibliothekssoftware)',
    contactTail: 'Anfragen zu App-Support, Fehlerberichten, Kooperationen und Datenschutz werden über die offiziellen Kanäle unten bearbeitet.',
    viewFaq: 'Fragen ansehen',
    goDesk: 'Zum Live-Support-Desk',
    dateOct: '30. Oktober 2026',
    destekTail: 'Eine Antwort-E-Mail kann nicht zugestellt werden.',
    guncelCap: 'AKTUELLES',
  },
  en: {
    bizce: 'Opinions', apps: 'Our Apps', guncel: 'News', anilts: 'Memories',
    pinned: '• Exam-Free High School & University Transition Project',
    aboutBullets: [
      ['Security and Privacy:', 'We do not unnecessarily process user data or transfer it to external servers without permission.'],
      ['Performance:', 'We design fast, lightweight software that is friendly to battery life and system resources.'],
      ['Accessibility:', 'We provide easy use for everyone with a clean interface and clear content.'],
    ],
    emailLabel: 'email:',
    subDate: '(Date & Goal Counter)',
    subLib: '(Comprehensive Web Library Software)',
    contactTail: 'App support, bug reports, institutional collaboration, and data privacy requests are handled via the official channels below.',
    viewFaq: 'Browse Questions',
    goDesk: 'Go to Live Support Desk',
    dateOct: 'October 30, 2026',
    destekTail: 'A reply email cannot be delivered.',
    guncelCap: 'NEWS',
  },
  es: {
    bizce: 'Opiniones', apps: 'Nuestras Apps', guncel: 'Actualidad', anilts: 'Recuerdos',
    pinned: '• Proyecto de Transición sin Examen a Secundaria y Universidad',
    aboutBullets: [
      ['Seguridad y privacidad:', 'No procesamos datos innecesariamente ni los enviamos a servidores externos sin permiso.'],
      ['Rendimiento:', 'Diseñamos software rápido, ligero y respetuoso con la batería y el sistema.'],
      ['Accesibilidad:', 'Ofrecemos una experiencia sencilla para todos con una interfaz limpia y clara.'],
    ],
    emailLabel: 'correo:',
    subDate: '(Contador de Fechas y Metas)',
    subLib: '(Software Web Integral de Biblioteca)',
    contactTail: 'El soporte, informes de errores, colaboraciones y solicitudes de privacidad se atienden por los canales oficiales siguientes.',
    viewFaq: 'Ver preguntas',
    goDesk: 'Ir a la Mesa de Soporte',
    dateOct: '30 de octubre de 2026',
    destekTail: 'No se podrá enviar un correo de respuesta.',
    guncelCap: 'ACTUALIDAD',
  },
  fr: {
    bizce: 'Avis', apps: 'Nos Apps', guncel: 'Actualités', anilts: 'Souvenirs',
    pinned: '• Projet de Transition sans Examen vers le Lycée et l’Université',
    aboutBullets: [
      ['Sécurité et confidentialité :', 'Nous ne traitons pas les données inutilement et ne les transférons pas sans autorisation.'],
      ['Performance :', 'Nous concevons des logiciels rapides, légers et économes en batterie.'],
      ['Accessibilité :', 'Une interface claire et compréhensible pour une utilisation simple par tous.'],
    ],
    emailLabel: 'e-mail :',
    subDate: '(Compteur de Dates & Objectifs)',
    subLib: '(Logiciel Web Complet de Bibliothèque)',
    contactTail: 'Support, signalements de bugs, partenariats et demandes de confidentialité via les canaux officiels ci-dessous.',
    viewFaq: 'Voir les questions',
    goDesk: 'Aller au support en direct',
    dateOct: '30 octobre 2026',
    destekTail: 'Aucun e-mail de réponse ne pourra être livré.',
    guncelCap: 'ACTUALITÉS',
  },
  id: {
    bizce: 'Opini', apps: 'Aplikasi Kami', guncel: 'Terkini', anilts: 'Kenangan',
    pinned: '• Proyek Transisi Tanpa Ujian ke SMA & Universitas',
    aboutBullets: [
      ['Keamanan dan Privasi:', 'Kami tidak memproses data secara tidak perlu atau mengirimkannya tanpa izin.'],
      ['Performa:', 'Kami merancang perangkat lunak cepat, ringan, dan hemat baterai.'],
      ['Aksesibilitas:', 'Antarmuka sederhana dan konten jelas agar mudah digunakan semua orang.'],
    ],
    emailLabel: 'email:',
    subDate: '(Penghitung Tanggal & Target)',
    subLib: '(Perangkat Lunak Perpustakaan Web)',
    contactTail: 'Dukungan aplikasi, laporan bug, kerja sama, dan permintaan privasi ditangani melalui saluran resmi di bawah.',
    viewFaq: 'Lihat Pertanyaan',
    goDesk: 'Buka Meja Dukungan',
    dateOct: '30 Oktober 2026',
    destekTail: 'Email balasan tidak dapat dikirimkan.',
    guncelCap: 'TERKINI',
  },
  ms: {
    bizce: 'Pendapat', apps: 'Aplikasi Kami', guncel: 'Terkini', anilts: 'Kenangan',
    pinned: '• Projek Peralihan Tanpa Peperiksaan ke Sekolah Menengah & Universiti',
    aboutBullets: [
      ['Keselamatan dan Privasi:', 'Kami tidak memproses data secara tidak perlu atau memindahkannya tanpa kebenaran.'],
      ['Prestasi:', 'Kami mereka perisian pantas, ringan, dan menjimatkan bateri.'],
      ['Kebolehcapaian:', 'Antara muka ringkas dan kandungan jelas untuk kemudahan semua pengguna.'],
    ],
    emailLabel: 'e-mel:',
    subDate: '(Pengira Tarikh & Sasaran)',
    subLib: '(Perisian Perpustakaan Web Menyeluruh)',
    contactTail: 'Sokongan aplikasi, laporan ralat, kerjasama dan permintaan privasi melalui saluran rasmi di bawah.',
    viewFaq: 'Lihat Soalan',
    goDesk: 'Pergi ke Meja Sokongan',
    dateOct: '30 Oktober 2026',
    destekTail: 'E-mel balasan tidak dapat dihantar.',
    guncelCap: 'TERKINI',
  },
  ru: {
    bizce: 'Мнения', apps: 'Наши приложения', guncel: 'Новости', anilts: 'Воспоминания',
    pinned: '• Проект перехода в лицей и университет без экзаменов',
    aboutBullets: [
      ['Безопасность и конфиденциальность:', 'Мы не обрабатываем данные без необходимости и не передаём их на внешние серверы без разрешения.'],
      ['Производительность:', 'Мы создаём быстрое, лёгкое ПО, бережное к батарее и ресурсам системы.'],
      ['Доступность:', 'Простой интерфейс и понятное содержание обеспечивают удобство для всех.'],
    ],
    emailLabel: 'эл. почта:',
    subDate: '(Счётчик дат и целей)',
    subLib: '(Комплексная веб-система для библиотек)',
    contactTail: 'Поддержка, отчёты об ошибках, сотрудничество и запросы по конфиденциальности обрабатываются через официальные каналы ниже.',
    viewFaq: 'Смотреть вопросы',
    goDesk: 'Перейти в службу поддержки',
    dateOct: '30 октября 2026 г.',
    destekTail: 'Ответное письмо не может быть доставлено.',
    guncelCap: 'НОВОСТИ',
  },
};

const HEADER_MAP = {
  'index.html': (n) => `🏠 ${n.home.toUpperCase()}`,
  'about.html': (n) => `ℹ️ ${n.about.toUpperCase()}`,
  'apps.html': (n) => `📱 ${n.apps.toUpperCase()}`,
  'contact.html': (n) => `📞 ${n.contact.toUpperCase()}`,
  'destek.html': (n) => `🎫 ${n.support.toUpperCase()}`,
  'bizkimiz.html': (n) => `👥 ${n.bizkimiz.toUpperCase()}`,
  'faq.html': (n) => `❓ ${n.faq.toUpperCase()}`,
};

let filesUpdated = 0;

for (const lang of LANGS) {
  if (lang === 'tr') continue;
  const f = FIX[lang];
  const n = ui[lang].nav;

  // Header sticky title badges across the 7 main pages
  for (const [page, makeTitle] of Object.entries(HEADER_MAP)) {
    const p = `${lang}/${page}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');
    const titleText = escapeHtml(makeTitle(n));
    const next = h.replace(
      /<div class="header-page-title" id="stickyHeaderTitle">\s*<span>[\s\S]*?<\/span>\s*<\/div>/,
      `<div class="header-page-title" id="stickyHeaderTitle"><span>${titleText}</span></div>`,
    );
    if (next !== h) {
      fs.writeFileSync(p, next, 'utf8');
      filesUpdated++;
    }
  }

  // index.html — Bizce, Uygulamalarımız, Güncel, Anıltılar + pinned title
  {
    const p = `${lang}/index.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/>(\s*)Bizce(\s*)<\/(span|h2|h3|a|div)>/g, `>$1${escapeHtml(f.bizce)}$2</$3>`)
      .replace(/>(\s*)Uygulamalarımız(\s*)<\/(span|h2|h3|a|div)>/g, `>$1${escapeHtml(f.apps)}$2</$3>`)
      .replace(/>(\s*)Güncel(\s*)<\/(span|h2|h3|a|div)>/g, `>$1${escapeHtml(f.guncel)}$2</$3>`)
      .replace(/>(\s*)Anıltılar(\s*)<\/(span|h2|h3|a|div)>/g, `>$1${escapeHtml(f.anilts)}$2</$3>`)
      .replace(/• Sınavsız Liseye ve Üniversiteye Geçiş Projesi/g, escapeHtml(f.pinned));
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }

  // about.html — 3 bullet items + email label
  {
    const p = `${lang}/about.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<li><strong>Güvenlik ve Gizlilik:<\/strong>[^<]*<\/li>/, `<li><strong>${escapeHtml(f.aboutBullets[0][0])}</strong> ${escapeHtml(f.aboutBullets[0][1])}</li>`)
      .replace(/<li><strong>Performans:<\/strong>[^<]*<\/li>/, `<li><strong>${escapeHtml(f.aboutBullets[1][0])}</strong> ${escapeHtml(f.aboutBullets[1][1])}</li>`)
      .replace(/<li><strong>Erişilebilirlik:<\/strong>[^<]*<\/li>/, `<li><strong>${escapeHtml(f.aboutBullets[2][0])}</strong> ${escapeHtml(f.aboutBullets[2][1])}</li>`)
      .replace(/e-posta\s*:/g, escapeHtml(f.emailLabel));
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }

  // apps.html — subtitles
  {
    const p = `${lang}/apps.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/\(Tarih &amp; Hedef Sayacı\)/g, escapeHtml(f.subDate))
      .replace(/\(Kapsamlı Web Kütüphane Yazılımı\)/g, escapeHtml(f.subLib));
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }

  // contact.html — remaining Turkish fragments
  {
    const p = `${lang}/contact.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/oluşturmaktadır\. Uygulama desteği, hata bildirimi, kurumsal iş birliği veya veri gizliliği talepleri[^<]*/g, escapeHtml(f.contactTail))
      .replace(/Soruları İncele/g, escapeHtml(f.viewFaq))
      .replace(/Canlı Destek Masasına Git/g, escapeHtml(f.goDesk))
      .replace(/30 Ekim 2026/g, escapeHtml(f.dateOct));
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }

  // destek.html — remaining tail text
  {
    const p = `${lang}/destek.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h.replace(/yanıt e-postası iletilemeyecektir\./g, escapeHtml(f.destekTail));
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }

  // bizkimiz.html — standalone GÜNCEL heading
  {
    const p = `${lang}/bizkimiz.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h.replace(/<h3>GÜNCEL<\/h3>/g, `<h3>${escapeHtml(f.guncelCap)}</h3>`);
    fs.writeFileSync(p, h, 'utf8');
    filesUpdated++;
  }
}

console.log(`Done! Fixed exact TR leaks across ${filesUpdated} file operations.`);

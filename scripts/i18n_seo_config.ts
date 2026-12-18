export const BASE_URL = 'https://msklabs.org';
export const LANGS = ['tr', 'en', 'ar'] as const;
export type Lang = (typeof LANGS)[number];

export const EXCLUDED_REL_FILES = new Set([
  '404.html',
  'maintenance.html',
  'review-route.html',
  'dl.html',
  'ist.html',
  'pages.html',
  'who-we-are.html',
  'blog/blog.html',
]);

export const EXCLUDED_DIRS = new Set(['admin', 'media', 'en', 'ar', 'assets', 'img']);

export const TR_TO_INTL_PATH: Record<string, string> = {
  '/bizkimiz': '/who-we-are',
  '/destek': '/support',
  '/vitrin': '/showcase',
  '/kvkk': '/data-protection',
  '/blog/anilts': '/blog/memoirs',
  '/blog/bizce': '/blog/opinions',
  '/blog/guncel': '/blog/news',
};

export const PAGE_META_MAP: Record<string, Record<'en' | 'ar', { title: string; desc: string }>> = {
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
  '/apps/librarya': {
    en: { title: 'Librarya – Institutional & Academic Web ILS | MSK Labs', desc: 'Multi-tenant BYOC library automation with OPAC FTS5 search, MARC21/LCC/Dewey cataloging, and circulation.' },
    ar: { title: 'Librarya – نظام إدارة المكتبات الأكاديمية والمؤسسية | MSK Labs', desc: 'نظام أتمتة مكتبات ويب متعدد المستأجرين مع بحث OPAC FTS5 وفهرسة MARC21/LCC/Dewey.' },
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

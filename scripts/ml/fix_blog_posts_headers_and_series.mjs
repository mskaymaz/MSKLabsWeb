import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const DATA = {
  ar: {
    manifesto: 'بيان', sub1: 'صوت الحشد الصامت ونافذة أخرى',
    swPhil: 'البرمجيات والفلسفة', sub2: 'لماذا نهج برمجي يضع المستخدم أولاً؟',
    guncelTag: 'تحليل حالي', guncelAuth: 'تقييم MSK Labs للأحداث الجارية',
    mebName: 'مشروع الانتقال إلى الثانوية والجامعة بدون امتحان',
    seriesAria: 'سلسلة المقالات', seriesHead: '📚 سلسلة المقالات: مشروع الانتقال إلى الثانوية والجامعة بدون امتحان (6 أجزاء)',
    readingNow: '(تقرأ هذا المقال حالياً)',
    mebSubs: [
      'الجزء 1 - مقدمة: لماذا كُتب، ولماذا لم يُسمَع؟',
      'الجزء 2 - التعليم المتدرج ومجموعات المواد',
      'الجزء 3 - امتحان الطالب والتقييم الديناميكي ونظام الحصص',
      'الجزء 4 - مراكز الامتحانات المستقلة',
      'الجزء 5 - الانتقال إلى الجامعة والتقييم ونظام المتوسط من 4 مراحل',
      'الجزء 6 - دور المعلم ومراتب التخصص والرقابة',
    ],
  },
  de: {
    manifesto: 'Manifest', sub1: 'Die Stimme der stillen Menge und ein anderes Fenster',
    swPhil: 'Software & Philosophie', sub2: 'Warum ein Software-Ansatz, der den Nutzer in den Mittelpunkt stellt?',
    guncelTag: 'Aktuelle Analyse', guncelAuth: 'MSK Labs Aktuelle Bewertung',
    mebName: 'Prüfungsfreies Übergangsprojekt für Gymnasium & Universität',
    seriesAria: 'Beitragsreihe', seriesHead: '📚 Beitragsreihe: Prüfungsfreies Übergangsprojekt für Gymnasium & Universität (6 Teile)',
    readingNow: '(Sie lesen diesen Artikel gerade)',
    mebSubs: [
      'Teil 1 - Einführung: Warum geschrieben, warum nicht gehört?',
      'Teil 2 - Stufenweise Bildung und Fächergruppen',
      'Teil 3 - Schülerprüfung, dynamische Bewertung und Quotensystem',
      'Teil 4 - Unabhängige Prüfungszentren',
      'Teil 5 - Hochschulübergang, Bewertung und 4-stufiges Durchschnittssystem',
      'Teil 6 - Rolle der Lehrkraft, Fachstufen und Aufsicht',
    ],
  },
  en: {
    manifesto: 'Manifesto', sub1: 'The Voice of the Silent Crowd and Another Window',
    swPhil: 'Software & Philosophy', sub2: 'Why a Software Approach That Puts the User First?',
    guncelTag: 'Current Analysis', guncelAuth: 'MSK Labs Current Evaluation',
    mebName: 'Exam-Free High School & University Transition Project',
    seriesAria: 'Post Series', seriesHead: '📚 Post Series: Exam-Free High School & University Transition Project (6 Parts)',
    readingNow: '(Currently reading this post)',
    mebSubs: [
      'Part 1 - Introduction: Why Was It Written, Why Was It Not Heard?',
      'Part 2 - Tiered Education and Subject Groups',
      'Part 3 - Student Exam, Dynamic Scoring, and Quota System',
      'Part 4 - Independent Examination Centers',
      'Part 5 - University Transition, Scoring, and 4-Stage Average System',
      'Part 6 - The Role of Teachers, Expertise Levels, and Supervision',
    ],
  },
  es: {
    manifesto: 'Manifiesto', sub1: 'La voz de la multitud silenciosa y otra ventana',
    swPhil: 'Software y Filosofía', sub2: '¿Por qué un enfoque de software que prioriza al usuario?',
    guncelTag: 'Análisis Actual', guncelAuth: 'Evaluación Actual de MSK Labs',
    mebName: 'Proyecto de Transición sin Examen a Secundaria y Universidad',
    seriesAria: 'Serie de artículos', seriesHead: '📚 Serie de artículos: Proyecto de Transición sin Examen (6 partes)',
    readingNow: '(Estás leyendo este artículo)',
    mebSubs: [
      'Parte 1 - Introducción: ¿Por qué se escribió y por qué no se escuchó?',
      'Parte 2 - Educación por niveles y grupos de materias',
      'Parte 3 - Examen estudiantil, puntuación dinámica y cuotas',
      'Parte 4 - Centros independientes de examen',
      'Parte 5 - Acceso a la universidad y promedio en 4 etapas',
      'Parte 6 - Rol del docente, niveles de especialidad y supervisión',
    ],
  },
  fr: {
    manifesto: 'Manifeste', sub1: 'La voix de la foule silencieuse et une autre fenêtre',
    swPhil: 'Logiciel & Philosophie', sub2: 'Pourquoi une approche logicielle centrée sur l’utilisateur ?',
    guncelTag: 'Analyse Actuelle', guncelAuth: 'Évaluation Actuelle de MSK Labs',
    mebName: 'Projet de Transition sans Examen vers le Lycée et l’Université',
    seriesAria: 'Série d’articles', seriesHead: '📚 Série d’articles : Projet de Transition sans Examen (6 parties)',
    readingNow: '(Vous lisez cet article)',
    mebSubs: [
      'Partie 1 - Introduction : Pourquoi écrit, pourquoi ignoré ?',
      'Partie 2 - Éducation par paliers et groupes de matières',
      'Partie 3 - Examen, notation dynamique et système de quotas',
      'Partie 4 - Centres d’examen indépendants',
      'Partie 5 - Accès universitaire et moyenne en 4 étapes',
      'Partie 6 - Rôle de l’enseignant, niveaux d’expertise et contrôle',
    ],
  },
  id: {
    manifesto: 'Manifesto', sub1: 'Suara Kerumunan yang Diam dan Jendela Lain',
    swPhil: 'Perangkat Lunak & Filsafat', sub2: 'Mengapa Pendekatan Perangkat Lunak yang Mengutamakan Pengguna?',
    guncelTag: 'Analisis Terkini', guncelAuth: 'Evaluasi Terkini MSK Labs',
    mebName: 'Proyek Transisi Tanpa Ujian ke SMA & Universitas',
    seriesAria: 'Seri Artikel', seriesHead: '📚 Seri Artikel: Proyek Transisi Tanpa Ujian ke SMA & Universitas (6 Bagian)',
    readingNow: '(Sedang membaca artikel ini)',
    mebSubs: [
      'Bagian 1 - Pendahuluan: Mengapa Ditulis, Mengapa Tak Terdengar?',
      'Bagian 2 - Pendidikan Bertingkat dan Kelompok Mata Pelajaran',
      'Bagian 3 - Ujian Siswa, Penilaian Dinamis, dan Sistem Kuota',
      'Bagian 4 - Pusat Ujian Independen',
      'Bagian 5 - Transisi Universitas dan Sistem Rata-Rata 4 Tahap',
      'Bagian 6 - Peran Guru, Jenjang Keahlian, dan Pengawasan',
    ],
  },
  ms: {
    manifesto: 'Manifesto', sub1: 'Suara Khalayak yang Diam dan Jendela Lain',
    swPhil: 'Perisian & Falsafah', sub2: 'Mengapa Pendekatan Perisian yang Mengutamakan Pengguna?',
    guncelTag: 'Analisis Semasa', guncelAuth: 'Penilaian Semasa MSK Labs',
    mebName: 'Projek Peralihan Tanpa Peperiksaan ke Sekolah Menengah & Universiti',
    seriesAria: 'Siri Artikel', seriesHead: '📚 Siri Artikel: Projek Peralihan Tanpa Peperiksaan (6 Bahagian)',
    readingNow: '(Sedang membaca artikel ini)',
    mebSubs: [
      'Bahagian 1 - Pengenalan: Mengapa Ditulis, Mengapa Tidak Didengari?',
      'Bahagian 2 - Pendidikan Berperingkat dan Kumpulan Subjek',
      'Bahagian 3 - Peperiksaan Pelajar, Pemarkahan Dinamik dan Kuota',
      'Bahagian 4 - Pusat Peperiksaan Bebas',
      'Bahagian 5 - Peralihan Universiti dan Sistem Purata 4 Peringkat',
      'Bahagian 6 - Peranan Guru, Tahap Kepakaran dan Pemantauan',
    ],
  },
  ru: {
    manifesto: 'Манифест', sub1: 'Голос безмолвной толпы и другое окно',
    swPhil: 'ПО и философия', sub2: 'Почему подход к ПО, ставящий пользователя на первое место?',
    guncelTag: 'Актуальный анализ', guncelAuth: 'Актуальная оценка MSK Labs',
    mebName: 'Проект перехода в лицей и университет без экзаменов',
    seriesAria: 'Серия статей', seriesHead: '📚 Серия статей: Проект перехода в лицей и университет без экзаменов (6 частей)',
    readingNow: '(Вы сейчас читаете эту статью)',
    mebSubs: [
      'Часть 1 - Введение: Почему написано и почему не услышано?',
      'Часть 2 - Ступенчатое образование и группы предметов',
      'Часть 3 - Экзамен, динамическое оценивание и система квот',
      'Часть 4 - Независимые экзаменационные центры',
      'Часть 5 - Поступление в университет и 4-этапная средняя система',
      'Часть 6 - Роль учителя, уровни квалификации и контроль',
    ],
  },
  tr: {
    mebName: 'Sınavsız Liseye ve Üniversiteye Geçiş Projesi',
  },
};

const MEB_SLUGS = [
  'meb-projesi-01-giris.html',
  'meb-projesi-02-kademeli-egitim.html',
  'meb-projesi-03-sinav-ve-kota.html',
  'meb-projesi-04-sinav-merkezleri.html',
  'meb-projesi-05-universite-gecis.html',
  'meb-projesi-06-ogretmen-ve-denetleme.html',
];

let count = 0;

for (const lang of LANGS) {
  const d = DATA[lang];

  // MEB series tag update in ALL 9 languages (including TR per user request!)
  for (let i = 0; i < MEB_SLUGS.length; i++) {
    const p = `${lang}/blog/${MEB_SLUGS[i]}`;
    if (!fs.existsSync(p)) continue;
    let h = fs.readFileSync(p, 'utf8');
    h = h.replace(
      /<span class="post-tag"[^>]*>[^<]*<\/span>/,
      `<span class="post-tag">${escapeHtml(d.mebName)} ${i + 1}/6</span>`,
    );

    if (lang !== 'tr') {
      // Subtitle
      h = h.replace(
        /(<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/,
        `$1${escapeHtml(d.mebSubs[i])}$2`,
      );
      // Series box
      const items = MEB_SLUGS.map((slug, idx) => {
        const label = `${idx + 1}. ${d.mebSubs[idx]}`;
        if (idx === i) {
          return `          <li style="padding: 0.65rem 0.85rem; border-radius: 8px; background: var(--bg-card, #ffffff); border: 1px solid var(--bizce-primary, #0284c7); display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">\n            <span style="font-weight: 700; color: var(--text-main, #0f172a);">${escapeHtml(label)}</span>\n            <span style="font-size: 0.78rem; font-weight: 600; color: var(--bizce-primary, #0284c7); background: rgba(2, 132, 199, 0.1); padding: 0.2rem 0.6rem; border-radius: 999px; white-space: nowrap;">${escapeHtml(d.readingNow)}</span>\n          </li>`;
        }
        return `          <li style="padding: 0.6rem 0.85rem; border-radius: 8px;"><a href="/${lang}/blog/${slug}" style="color: var(--bizce-primary, #0284c7); font-weight: 600; text-decoration: none; display: block;">${escapeHtml(label)}</a></li>`;
      }).join('\n');
      const box = `<nav id="postSeriesBox" class="post-series-box" aria-label="${escapeHtml(d.seriesAria)}" style="margin-top: 2rem; padding: 1.25rem; background: var(--bg-surface, #f8fafc); border: 1px solid var(--border-color, #e2e8f0); border-radius: 12px;">\n        <h4 style="margin: 0 0 0.85rem 0; font-size: 1rem; font-weight: 700; color: var(--text-main, #0f172a);">${escapeHtml(d.seriesHead)}</h4>\n        <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.45rem;">\n${items}\n        </ul>\n      </nav>`;
      h = h.replace(/<nav id="postSeriesBox"[\s\S]*?<\/nav>/, box);
    }

    fs.writeFileSync(p, h, 'utf8');
    count++;
  }

  if (lang === 'tr') continue;

  // 1. blog-nedir.html
  {
    const p = `${lang}/blog/blog-nedir.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<span class="post-tag">Manifesto<\/span>/, `<span class="post-tag">${escapeHtml(d.manifesto)}</span>`)
      .replace(/(<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/, `$1${escapeHtml(d.sub1)}$2`);
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }

  // 2. neden-ucretsiz.html
  {
    const p = `${lang}/blog/neden-ucretsiz.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<span class="post-tag">Yazılım &amp; Felsefe<\/span>/, `<span class="post-tag">${escapeHtml(d.swPhil)}</span>`)
      .replace(/(<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>)[\s\S]*?(<\/p>)/, `$1${escapeHtml(d.sub2)}$2`);
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }

  // 3. macin-ertelenme-dudugu-calar.html
  {
    const p = `${lang}/blog/macin-ertelenme-dudugu-calar.html`;
    let h = fs.readFileSync(p, 'utf8');
    h = h
      .replace(/<span class="post-tag">Güncel Analiz<\/span>/, `<span class="post-tag">${escapeHtml(d.guncelTag)}</span>`)
      .replace(/>MSK Labs GÜNCEL Değerlendirmesi</, `>${escapeHtml(d.guncelAuth)}<`);
    fs.writeFileSync(p, h, 'utf8');
    count++;
  }
}

console.log(`Updated tags, subtitles, author labels, and #postSeriesBox across ${count} blog post files.`);

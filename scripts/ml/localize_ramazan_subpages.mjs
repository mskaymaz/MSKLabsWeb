import fs from 'node:fs';
import { LANGS } from './config.mjs';
import { escapeHtml } from './md.mjs';

const ui = JSON.parse(fs.readFileSync('i18n/ui.json', 'utf8'));

const DL = {
  ar: { title: 'تحميل المفكرة — مفكرة رمضان 2027 | MSK Labs', header: '🌙 تحميل المفكرة', heading: 'تحميل المفكرة', cardTitle: 'العربية (AR) — 52 صفحة', cardDesc: 'ملف HTML مستقل ثابت جاهز للطباعة بحجم A4 بنسبة 100% والحفظ كملف PDF.', openBtn: 'فتح / طباعة (PDF)', dlBtn: 'تحميل HTML', file: 'Ramadan_Journal_2027_AR.html', others: 'لغات أخرى:', pdfTitle: 'الحفظ كملف PDF والإمساكية المخصصة', pdfDesc: 'تفتح جميع النسخ دون تسجيل الدخول. اضغط Ctrl+P (أو طباعة) بمقياس 100% وهوامش صفر لحفظ ملف A4 PDF. استخدم تبويب الإمساكية لطباعة جدول مدينتك بحجم A4 أو A5.' },
  de: { title: 'Tagebuch herunterladen — Ramadan-Tagebuch 2027 | MSK Labs', header: '🌙 DOWNLOAD', heading: 'Tagebuch herunterladen', cardTitle: 'Deutsch (DE) — 52 Seiten', cardDesc: 'Eigenständige statische HTML-Datei für 100%-A4-Druck und PDF-Export.', openBtn: 'Öffnen / Drucken (PDF)', dlBtn: 'HTML herunterladen', file: 'Ramadan_Journal_2027_DE.html', others: 'Weitere Sprachen:', pdfTitle: 'Als PDF speichern & Gebetszeiten', pdfDesc: 'Alle Ausgaben öffnen sich ohne Anmeldung. Drücken Sie Strg+P mit 100% Skalierung und ohne Ränder für ein A4-PDF. Nutzen Sie den Tab Gebetszeiten für Ihre Stadt.' },
  en: { title: 'Download Journal — Ramadan Journal 2027 | MSK Labs', header: '🌙 DOWNLOAD', heading: 'Download Journal', cardTitle: 'English (EN) — 52 Pages', cardDesc: 'Standalone static HTML reader ready for A4 100% print and Save as PDF.', openBtn: 'Open / Print (PDF)', dlBtn: 'Download HTML', file: 'Ramadan_Journal_2027_EN.html', others: 'Other languages:', pdfTitle: 'Saving as PDF & Custom Timetable', pdfDesc: 'All editions open without signing in. Press Ctrl+P (or Print) with 100% scale and zero margins to save an A4 PDF. Use the Timetable tab to print your city schedule in A4 or A5.' },
  es: { title: 'Descargar diario — Diario de Ramadán 2027 | MSK Labs', header: '🌙 DESCARGAR', heading: 'Descargar diario', cardTitle: 'Español (ES) — 52 páginas', cardDesc: 'Archivo HTML estático independiente listo para imprimir en A4 al 100% y guardar como PDF.', openBtn: 'Abrir / Imprimir (PDF)', dlBtn: 'Descargar HTML', file: 'Ramadan_Journal_2027_ES.html', others: 'Otros idiomas:', pdfTitle: 'Guardar como PDF y horarios', pdfDesc: 'Todas las ediciones se abren sin iniciar sesión. Pulsa Ctrl+P con escala 100% y sin márgenes para guardar en PDF A4. Usa la pestaña Horarios para tu ciudad.' },
  fr: { title: 'Télécharger — Journal du Ramadan 2027 | MSK Labs', header: '🌙 TÉLÉCHARGER', heading: 'Télécharger le journal', cardTitle: 'Français (FR) — 52 pages', cardDesc: 'Lecteur HTML statique autonome prêt pour impression A4 à 100% et export PDF.', openBtn: 'Ouvrir / Imprimer (PDF)', dlBtn: 'Télécharger HTML', file: 'Ramadan_Journal_2027_FR.html', others: 'Autres langues :', pdfTitle: 'Enregistrer en PDF & Horaires', pdfDesc: 'Toutes les éditions s’ouvrent sans connexion. Faites Ctrl+P avec échelle 100% et sans marges pour enregistrer un PDF A4. Utilisez l’onglet Horaires pour votre ville.' },
  id: { title: 'Unduh Jurnal — Jurnal Ramadan 2027 | MSK Labs', header: '🌙 UNDUH', heading: 'Unduh Jurnal', cardTitle: 'Bahasa Indonesia (ID) — 52 Halaman', cardDesc: 'File HTML statis mandiri siap cetak A4 100% dan simpan sebagai PDF.', openBtn: 'Buka / Cetak (PDF)', dlBtn: 'Unduh HTML', file: 'Ramadan_Journal_2027_ID.html', others: 'Bahasa lainnya:', pdfTitle: 'Simpan PDF & Jadwal Imsakiyah', pdfDesc: 'Semua edisi dapat dibuka tanpa masuk. Tekan Ctrl+P dengan skala 100% dan margin nol untuk menyimpan PDF A4. Gunakan tab Imsakiyah untuk kota Anda.' },
  ms: { title: 'Muat Turun Jurnal — Jurnal Ramadan 2027 | MSK Labs', header: '🌙 MUAT TURUN', heading: 'Muat Turun Jurnal', cardTitle: 'Bahasa Melayu (MS) — 52 Halaman', cardDesc: 'Fail HTML statik kendiri sedia cetak A4 100% dan simpan sebagai PDF.', openBtn: 'Buka / Cetak (PDF)', dlBtn: 'Muat Turun HTML', file: 'Ramadan_Journal_2027_MS.html', others: 'Bahasa lain:', pdfTitle: 'Simpan PDF & Jadual Imsakiyah', pdfDesc: 'Semua edisi dibuka tanpa log masuk. Tekan Ctrl+P dengan skala 100% dan jidar sifar untuk simpan PDF A4. Gunakan tab Imsakiyah untuk bandar anda.' },
  ru: { title: 'Скачать дневник — Дневник Рамадана 2027 | MSK Labs', header: '🌙 СКАЧАТЬ', heading: 'Скачать дневник', cardTitle: 'Русский (RU) — 52 страницы', cardDesc: 'Автономный статический HTML-файл для печати A4 (100%) и сохранения в PDF.', openBtn: 'Открыть / Печать (PDF)', dlBtn: 'Скачать HTML', file: 'Ramadan_Journal_2027_RU.html', others: 'Другие языки:', pdfTitle: 'Сохранение в PDF и расписание', pdfDesc: 'Все версии открываются без входа. Нажмите Ctrl+P (масштаб 100%, поля — нет) для PDF A4. Используйте вкладку Расписание для вашего города.' },
  tr: { title: 'Ajanda İndir — Ramazan Ajandası 2027 | MSK Labs', header: '🌙 AJANDA İNDİR', heading: 'Ajanda İndir', cardTitle: 'Türkçe (TR) — 52 Sayfa', cardDesc: 'Statik tek dosya HTML okuyucu ve A4 %100 baskı / PDF kaydetme sürümü.', openBtn: 'Aç / Yazdır (PDF)', dlBtn: 'HTML İndir', file: 'Ramazan_Ajandasi_2027_TR.html', others: 'Diğer diller:', pdfTitle: 'PDF Kaydetme ve Konumlu İmsakiye', pdfDesc: 'Tüm sürümler giriş yapmadan açılır. Tarayıcınızda Ctrl+P (veya Yazdır) seçeneğiyle ölçeği %100 ve kenar boşluğunu Yok ayarlayarak A4 PDF kaydedebilirsiniz. Yalnızca kendi il/ilçe imsakiyenizi A4 veya A5 boyutunda yazdırmak için İmsakiye sekmesini kullanın.' },
};

const IMS = {
  ar: { title: 'إمساكية رمضان 2027 | MSK Labs', header: '🌙 الإمساكية 2027', heading: 'إمساكية رمضان 2027', country: 'الدولة', prov: 'الولاية', dist: 'المنطقة', pickProv: 'اختر الولاية', pickDist: 'اختر المنطقة', apply: 'تطبيق الإمساكية', clear: 'مسح', openBook: 'فتح في المفكرة (ص 3)', status: 'يمكنك اختيار الدولة والمدينة دون تسجيل دخول.', a4: 'طباعة A4 / PDF', a5: 'طباعة A5 / PDF', metaLoc: 'المدينة / المنطقة', metaYear: 'السنة', metaSrc: 'المصدر', cols: ['اليوم','التاريخ','الإمساك','الشروق','الظهر','العصر','الإفطار','العشاء'], g1: 'رمضان هذا العام 29 يومًا.', g2: ' (8 فبراير – 8 مارس 2027؛ 9 مارس يوم العيد.) التزم بالتوقيت المحلي لمكان وجودك أثناء السفر.', g3: ' — اختر مدينتك في قسم مفكرة رمضان لإعداد إمساكيتك أو تحميلها أو طباعتها.' },
  de: { title: 'Ramadan-Gebetszeiten 2027 | MSK Labs', header: '🌙 ZEITEN 2027', heading: 'Ramadan-Gebetszeiten 2027', country: 'Land', prov: 'Region', dist: 'Stadt / Bezirk', pickProv: 'Region wählen', pickDist: 'Stadt wählen', apply: 'Übernehmen', clear: 'Leeren', openBook: 'Im Tagebuch öffnen (S. 3)', status: 'Sie können Land und Stadt ohne Anmeldung wählen.', a4: 'A4 Drucken / PDF', a5: 'A5 Drucken / PDF', metaLoc: 'Stadt / Bezirk', metaYear: 'Jahr', metaSrc: 'Quelle', cols: ['Tag','Datum','Imsak','Sonne','Dhuhr','Asr','Iftar','Isha'], g1: 'Der Ramadan dauert dieses Jahr 29 Tage.', g2: ' (8. Feb. – 8. März 2027; 9. März ist Festtag.) Folgen Sie auf Reisen den lokalen Zeiten.', g3: ' — wählen Sie Ihre Stadt, um Ihren Plan vorzubereiten, herunterzuladen oder zu drucken.' },
  en: { title: 'Ramadan Timetable 2027 | MSK Labs', header: '🌙 TIMETABLE 2027', heading: 'Ramadan Timetable 2027', country: 'Country', prov: 'Province', dist: 'District', pickProv: 'Select province', pickDist: 'Select district', apply: 'Apply Timetable', clear: 'Clear', openBook: 'Open in Journal (p.3)', status: 'You can select your country and city without signing in.', a4: 'Print A4 / PDF', a5: 'Print A5 / PDF', metaLoc: 'City / District', metaYear: 'Year', metaSrc: 'Source', cols: ['Day','Date','Fajr / Imsak','Sunrise','Dhuhr','Asr','Maghrib / Iftar','Isha'], g1: 'Ramadan is 29 days this year.', g2: ' (Feb 8 – Mar 8, 2027; Mar 9 is Eid.) Follow the local times of your current location when traveling.', g3: ' — select your city in the Ramadan Journal section to prepare, download, or print your timetable.' },
  es: { title: 'Horarios de Ramadán 2027 | MSK Labs', header: '🌙 HORARIOS 2027', heading: 'Horarios de Ramadán 2027', country: 'País', prov: 'Provincia', dist: 'Ciudad', pickProv: 'Seleccionar provincia', pickDist: 'Seleccionar ciudad', apply: 'Aplicar horario', clear: 'Limpiar', openBook: 'Abrir en diario (p. 3)', status: 'Puedes elegir país y ciudad sin iniciar sesión.', a4: 'Imprimir A4 / PDF', a5: 'Imprimir A5 / PDF', metaLoc: 'Ciudad / Distrito', metaYear: 'Año', metaSrc: 'Fuente', cols: ['Día','Fecha','Imsak','Amanecer','Dhuhr','Asr','Iftar','Isha'], g1: 'El Ramadán tiene 29 días este año.', g2: ' (8 feb – 8 mar 2027; 9 mar es Eid.) Sigue el horario local cuando viajes.', g3: ' — selecciona tu ciudad para preparar, descargar o imprimir tu horario.' },
  fr: { title: 'Horaires du Ramadan 2027 | MSK Labs', header: '🌙 HORAIRES 2027', heading: 'Horaires du Ramadan 2027', country: 'Pays', prov: 'Région', dist: 'Ville', pickProv: 'Choisir la région', pickDist: 'Choisir la ville', apply: 'Appliquer', clear: 'Effacer', openBook: 'Ouvrir dans le journal (p. 3)', status: 'Vous pouvez choisir votre ville sans connexion.', a4: 'Imprimer A4 / PDF', a5: 'Imprimer A5 / PDF', metaLoc: 'Ville / District', metaYear: 'Année', metaSrc: 'Source', cols: ['Jour','Date','Imsak','Lever','Dhuhr','Asr','Iftar','Isha'], g1: 'Le Ramadan dure 29 jours cette année.', g2: ' (8 fév – 8 mars 2027 ; 9 mars est l’Aïd.) Suivez les horaires locaux en voyage.', g3: ' — choisissez votre ville pour préparer, télécharger ou imprimer vos horaires.' },
  id: { title: 'Jadwal Imsakiyah 2027 | MSK Labs', header: '🌙 IMSAKIYAH 2027', heading: 'Jadwal Imsakiyah 2027', country: 'Negara', prov: 'Provinsi', dist: 'Kota / Kab.', pickProv: 'Pilih provinsi', pickDist: 'Pilih kota', apply: 'Terapkan Jadwal', clear: 'Bersihkan', openBook: 'Buka di Jurnal (hlm. 3)', status: 'Anda dapat memilih negara dan kota tanpa masuk.', a4: 'Cetak A4 / PDF', a5: 'Cetak A5 / PDF', metaLoc: 'Kota / Wilayah', metaYear: 'Tahun', metaSrc: 'Sumber', cols: ['Hari','Tanggal','Imsak','Terbit','Dzuhur','Ashar','Berbuka','Isya'], g1: 'Ramadan tahun ini 29 hari.', g2: ' (8 Feb – 8 Mar 2027; 9 Mar Hari Raya.) Ikuti waktu setempat saat bepergian.', g3: ' — pilih kota Anda untuk menyiapkan, mengunduh, atau mencetak jadwal.' },
  ms: { title: 'Jadual Imsakiyah 2027 | MSK Labs', header: '🌙 IMSAKIYAH 2027', heading: 'Jadual Imsakiyah 2027', country: 'Negara', prov: 'Negeri', dist: 'Bandar / Daerah', pickProv: 'Pilih negeri', pickDist: 'Pilih bandar', apply: 'Guna Jadual', clear: 'Padam', openBook: 'Buka di Jurnal (m.s. 3)', status: 'Anda boleh memilih negara dan bandar tanpa log masuk.', a4: 'Cetak A4 / PDF', a5: 'Cetak A5 / PDF', metaLoc: 'Bandar / Daerah', metaYear: 'Tahun', metaSrc: 'Sumber', cols: ['Hari','Tarikh','Imsak','Syuruk','Zohor','Asar','Berbuka','Isyak'], g1: 'Ramadan tahun ini 29 hari.', g2: ' (8 Feb – 8 Mac 2027; 9 Mac Hari Raya.) Ikuti waktu tempatan ketika bermusafir.', g3: ' — pilih bandar anda untuk menyediakan, memuat turun atau mencetak jadual.' },
  ru: { title: 'Расписание Рамадана 2027 | MSK Labs', header: '🌙 РАСПИСАНИЕ 2027', heading: 'Расписание Рамадана 2027', country: 'Страна', prov: 'Регион', dist: 'Город / Район', pickProv: 'Выберите регион', pickDist: 'Выберите город', apply: 'Применить', clear: 'Очистить', openBook: 'Открыть в дневнике (с. 3)', status: 'Вы можете выбрать страну и город без входа.', a4: 'Печать A4 / PDF', a5: 'Печать A5 / PDF', metaLoc: 'Город / Район', metaYear: 'Год', metaSrc: 'Источник', cols: ['День','Дата','Имсак','Восход','Зухр','Аср','Ифтар','Иша'], g1: 'Рамадан в этом году длится 29 дней.', g2: ' (8 фев – 8 мар 2027; 9 мар — праздник.) В поездках ориентируйтесь на местное время.', g3: ' — выберите свой город, чтобы подготовить, скачать или распечатать расписание.' },
  tr: { title: 'Ramazan İmsakiyesi 2027 | MSK Labs', header: '🌙 İMSAKİYE 2027', heading: 'Ramazan İmsakiyesi 2027', country: 'Ülke', prov: 'İl', dist: 'İlçe', pickProv: 'İl seçiniz', pickDist: 'İlçe seçiniz', apply: 'İmsakiyeyi Yerleştir', clear: 'Temizle', openBook: 'Ajandada Aç (3. Sayfa)', status: 'Üye olmadan ülke, il ve ilçe seçebilirsiniz. İlk açılışta şablon boştur.', a4: 'A4 Yazdır / PDF', a5: 'A5 Yazdır / PDF', metaLoc: 'Şehir / İlçe', metaYear: 'Yıl', metaSrc: 'İmsakiye Kaynağı', cols: ['Günler','Tarih','İmsak','Güneş','Öğle','İkindi','İftar','Yatsı'], g1: 'Ramazan bu yıl 29 gündür.', g2: ' (8 Şubat – 8 Mart 2027; 9 Mart bayramdır.) Seyahatte bulunduğunuz yerin yerel vakitlerini esas alınız.', g3: ' adresindeki Ramazan Ajandası bölümünden il ve ilçenizi seçerek imsakiyenizi hazırlayabilir, indirebilir veya yazdırabilirsiniz.' },
};

const HELP = {
  ar: ['طريقة الاستخدام','1. الإمساكية والطباعة / PDF','2. نظام العضوية','3. وضع الضيف','4. الطباعة الجماعية والتوزيع المؤسسي','5. الطباعة التجارية والبيع'],
  de: ['Anleitung','1. Gebetszeiten & Druck / PDF','2. Kontosystem','3. Gastmodus','4. Massendruck & Verteilung','5. Kommerzieller Druck & Verkauf'],
  en: ['How to Use','1. Timetable & Print / PDF','2. Account System','3. Guest Mode','4. Bulk Print & Institutional Distribution','5. Commercial Print & Sales'],
  es: ['Cómo usar','1. Horarios e impresión / PDF','2. Sistema de cuenta','3. Modo invitado','4. Impresión masiva y distribución','5. Impresión comercial y venta'],
  fr: ['Mode d’emploi','1. Horaires & Impression / PDF','2. Système de compte','3. Mode invité','4. Impression en masse & diffusion','5. Impression commerciale & vente'],
  id: ['Cara Pakai','1. Imsakiyah & Cetak / PDF','2. Sistem Akun','3. Mode Tamu','4. Cetak Massal & Distribusi','5. Cetak Komersial & Penjualan'],
  ms: ['Cara Guna','1. Imsakiyah & Cetak / PDF','2. Sistem Akaun','3. Mod Tetamu','4. Cetakan Pukal & Edaran','5. Cetakan Komersial & Jualan'],
  ru: ['Как пользоваться','1. Расписание и печать / PDF','2. Система аккаунта','3. Гостевой режим','4. Массовая печать и распространение','5. Коммерческая печать и продажа'],
  tr: ['Nasıl Kullanılır','1. İmsakiye ve Baskı / PDF','2. Üyelik Sistemi','3. Misafir Kullanımı','4. Toplu Baskı ve Kurumsal Dağıtım','5. Ticari Basım ve Satış'],
};

const HELP_DESC = {
  de: [
    ['Wählen Sie Ihre Stadt im Tab Gebetszeiten und klicken Sie auf Übernehmen.', 'Stellen Sie beim Drucken die Skalierung auf 100% und die Ränder auf Keine.', 'Drucken Sie den Plan in A4 oder A5 und legen Sie ihn auf Seite 3.'],
    ['Mit einem Konto greifen Sie auf Smartphone, Tablet und PC auf dieselben Notizen zu.', 'Ihre persönlichen Daten werden weder eingesehen noch anderweitig genutzt.', 'Bewahren Sie Passwort und Wiederherstellungscode sicher auf; es gibt kein Zurücksetzen.', 'Der Gastmodus steht jederzeit optional zur Verfügung.', 'Melden Sie sich auf gemeinsam genutzten Geräten immer ab.'],
    ['Lesen und blättern Sie alle 52 Seiten ohne Anmeldung.', 'Ihre Markierungen und Notizen werden lokal im Browser gespeichert.', 'Die gewählten Gebetszeiten werden getrennt von Ihren Notizen zwischengespeichert.'],
    ['Kein Entgelt oder Genehmigung für kostenlose Verteilung durch Vereine, Schulen oder Moscheen.', 'Sie können beliebig viele Exemplare drucken und verteilen.', 'Sie können Ihr eigenes Logo hinzufügen, solange das Design erhalten bleibt.', 'Bitte behalten Sie www.msklabs.org nach Möglichkeit sichtbar bei.'],
    ['Für den kommerziellen Druck und Verkauf ist keine Lizenz erforderlich.', 'Sie dürfen das Tagebuch online oder vor Ort drucken und verkaufen.', 'Auf allen Verkaufsexemplaren muss www.msklabs.org auf jeder Seite stehen.', 'Der Verkaufspreis darf höchstens das Doppelte der reinen Druckkosten betragen.'],
  ],
  es: [
    ['Elige tu ciudad en la pestaña Horarios y pulsa Aplicar horario.', 'En la impresión ajusta escala al 100% y márgenes a Ninguno.', 'Imprime la hoja en A4 o A5 y colócala en la página 3.'],
    ['Con una cuenta puedes sincronizar tus notas entre móvil, tableta y ordenador.', 'No inspeccionamos ni usamos tus datos personales.', 'Guarda tu contraseña y código de recuperación; no hay restablecimiento.', 'El modo invitado sigue disponible de forma opcional.', 'Cierra sesión siempre en dispositivos compartidos.'],
    ['Lee y recorre las 52 páginas sin registrarte.', 'Tus marcas y notas se guardan localmente en tu navegador.', 'Los horarios guardados en caché se mantienen separados de tus notas.'],
    ['No se exige pago ni permiso previo para distribución gratuita.', 'Puedes imprimir y repartir tantos ejemplares como desees.', 'Puedes añadir tu logotipo respetando el diseño original.', 'Por favor, conserva www.msklabs.org visible siempre que sea posible.'],
    ['No se requiere licencia comercial para imprimir y vender.', 'Puedes imprimir y vender el diario en tiendas físicas u online.', 'En toda copia vendida, www.msklabs.org debe aparecer en todas las páginas.', 'El precio de venta no puede superar el doble del costo base de impresión.'],
  ],
  fr: [
    ['Choisissez votre ville dans l’onglet Horaires et cliquez sur Appliquer.', 'Réglez l’échelle sur 100% et les marges sur Aucune.', 'Imprimez en A4 ou A5 et placez la feuille en page 3.'],
    ['Avec un compte, retrouvez vos notes sur téléphone, tablette et ordinateur.', 'Vos données personnelles ne sont jamais consultées ni exploitées.', 'Conservez mot de passe et code de récupération ; aucune réinitialisation.', 'Le mode invité reste entièrement optionnel.', 'Déconnectez-vous toujours sur un appareil partagé.'],
    ['Consultez les 52 pages sans créer de compte.', 'Vos notes et coches sont enregistrées localement dans votre navigateur.', 'Les horaires en cache sont séparés de vos notes personnelles.'],
    ['Aucun frais ni autorisation préalable pour une diffusion gratuite.', 'Vous pouvez imprimer et distribuer librement.', 'Vous pouvez ajouter votre logo en préservant le design.', 'Merci de garder www.msklabs.org visible autant que possible.'],
    ['Aucune licence commerciale n’est exigée pour l’impression et la vente.', 'Vous pouvez imprimer et vendre ce journal en boutique ou en ligne.', 'Sur tout exemplaire vendu, www.msklabs.org doit figurer sur chaque page.', 'Le prix de vente ne doit pas dépasser 2 fois le coût de fabrication.'],
  ],
  id: [
    ['Pilih kota Anda di tab Imsakiyah lalu tekan Terapkan Jadwal.', 'Atur skala cetak ke 100% dan margin ke Tidak ada.', 'Cetak dalam ukuran A4 atau A5 lalu tempatkan di halaman 3.'],
    ['Akun memungkinkan sinkronisasi catatan di ponsel, tablet, dan komputer.', 'Data pribadi Anda tidak pernah dilihat atau digunakan.', 'Simpan kata sandi dan kode pemulihan; reset kata sandi tidak tersedia.', 'Mode tamu tetap tersedia kapan saja secara opsional.', 'Selalu keluar saat menggunakan perangkat bersama.'],
    ['Baca dan balik seluruh 52 halaman tanpa mendaftar.', 'Catatan dan tanda centang disimpan secara lokal di browser.', 'Data jadwal kota disimpan terpisah dari catatan pribadi.'],
    ['Tidak ada biaya atau izin khusus untuk distribusi gratis.', 'Anda bebas mencetak dan membagikan dalam jumlah berapa pun.', 'Anda boleh menambahkan logo sendiri tanpa merusak desain.', 'Mohon pertahankan nama www.msklabs.org bila memungkinkan.'],
    ['Tidak diperlukan lisensi komersial untuk cetak dan penjualan.', 'Anda dapat mencetak dan menjual jurnal secara daring maupun luring.', 'Pada cetakan komersial, www.msklabs.org wajib terlihat di semua halaman.', 'Harga jual maksimal 2 kali biaya dasar produksi.'],
  ],
  ms: [
    ['Pilih bandar anda di tab Imsakiyah lalu tekan Guna Jadual.', 'Tetapkan skala cetakan 100% dan jidar kepada Tiada.', 'Cetak dalam saiz A4 atau A5 dan letakkan pada halaman 3.'],
    ['Akaun membolehkan penyegerakan nota antara telefon, tablet dan komputer.', 'Data peribadi anda tidak pernah dilihat atau digunakan.', 'Simpan kata laluan dan kod pemulihan; tetapan semula tidak tersedia.', 'Mod tetamu sentiasa tersedia secara pilihan.', 'Sentiasa log keluar pada peranti kongsi.'],
    ['Baca kesemua 52 halaman tanpa mendaftar.', 'Nota dan tanda semak disimpan secara setempat di pelayar.', 'Data jadual bandar disimpan berasingan daripada nota peribadi.'],
    ['Tiada bayaran atau kebenaran khas diperlukan untuk edaran percuma.', 'Anda bebas mencetak dan mengedar seberapa banyak salinan.', 'Anda boleh menambah logo sendiri tanpa merosakkan reka bentuk.', 'Sila kekalkan www.msklabs.org jika boleh.'],
    ['Tiada lesen komersial diperlukan untuk cetakan dan jualan.', 'Anda boleh mencetak dan menjual jurnal secara dalam talian atau fizikal.', 'Pada setiap salinan jualan, www.msklabs.org mesti dipaparkan pada semua halaman.', 'Harga jualan maksimum ialah 2 kali kos asas pengeluaran.'],
  ],
  ru: [
    ['Выберите город на вкладке Расписание и нажмите Применить.', 'При печати задайте масштаб 100% и поля «Нет».', 'Распечатайте лист в формате A4 или A5 и поместите на 3-ю страницу.'],
    ['Аккаунт позволяет синхронизировать заметки между телефоном, планшетом и ПК.', 'Мы не просматриваем и не используем ваши личные данные.', 'Сохраните пароль и код восстановления; сброс пароля не поддерживается.', 'Гостевой режим всегда доступен по желанию.', 'На общих устройствах обязательно выходите из аккаунта.'],
    ['Листайте и читайте все 52 страницы без регистрации.', 'Заметки и отметки хранятся локально в вашем браузере.', 'Кэш расписания хранится отдельно от личных заметок.'],
    ['Для бесплатной печати и раздачи не требуется оплата или разрешение.', 'Вы можете печатать и распространять любое количество экземпляров.', 'Допускается добавлять свой логотип, не нарушая дизайн.', 'По возможности сохраняйте адрес www.msklabs.org.'],
    ['Коммерческая лицензия для печати и продажи не требуется.', 'Дневник можно печатать и продавать офлайн и онлайн.', 'На всех продаваемых экземплярах www.msklabs.org должен быть на каждой странице.', 'Цена продажи не должна превышать двукратную себестоимость печати.'],
  ],
};

for (const lang of LANGS) {
  const dirAttr = ui[lang].dir === 'rtl' ? ' dir="rtl"' : '';

  // 1. indir.html — simplify to active language card + small other languages row
  const dlPath = `${lang}/ramazan/indir.html`;
  if (fs.existsSync(dlPath)) {
    const d = DL[lang];
    let h = fs.readFileSync(dlPath, 'utf8');
    h = h
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(d.title)}</title>`)
      .replace(/<div class="header-page-title" id="stickyHeaderTitle"><span>[\s\S]*?<\/span><\/div>/, `<div class="header-page-title" id="stickyHeaderTitle"><span>${escapeHtml(d.header)}</span></div>`)
      .replace(/<h1 class="rmz-heading"[^>]*>[\s\S]*?<\/h1>/, `<h1 class="rmz-heading">${escapeHtml(d.heading)}</h1>`);

    const otherLinks = LANGS.filter((l) => l !== lang)
      .map((l) => `<a href="/${l}/ramazan/indir.html" style="font-size:0.85rem;padding:4px 10px;border:1px solid var(--border-color,#cbd5e1);border-radius:999px;text-decoration:none;color:inherit;">${escapeHtml(ui[l].name)} (${ui[l].code})</a>`)
      .join('\n      ');

    const singleCard = `<div style="max-width:560px;margin:0 auto 1.25rem;">
    <article class="rmz-card"${dirAttr}>
      <h2>${escapeHtml(d.cardTitle)}</h2>
      <p class="rmz-muted">${escapeHtml(d.cardDesc)}</p>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <a class="rmz-btn rmz-btn-primary" style="justify-content:center;" href="/${lang}/ramazan/kitap/" target="_blank" rel="noopener">${escapeHtml(d.openBtn)}</a>
        <a class="rmz-btn" style="justify-content:center;" href="/${lang}/ramazan/kitap/" download="${d.file}">${escapeHtml(d.dlBtn)}</a>
      </div>
    </article>
  </div>
  <div style="text-align:center;margin-bottom:1.5rem;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;">
    <span class="rmz-muted" style="font-size:0.85rem;margin-inline-end:4px;">${escapeHtml(d.others)}</span>
      ${otherLinks}
  </div>`;

    h = h.replace(/<div class="rmz-grid-3">[\s\S]*?<\/div>\s*(?=<section class="rmz-card">)/, `${singleCard}\n\n  `);
    h = h.replace(/<section class="rmz-card">\s*<h2[^>]*>[\s\S]*?<\/h2>\s*<p[^>]*>[\s\S]*?<\/p>\s*<\/section>/,
      `<section class="rmz-card">\n    <h2>${escapeHtml(d.pdfTitle)}</h2>\n    <p>${escapeHtml(d.pdfDesc)}</p>\n  </section>`);
    fs.writeFileSync(dlPath, h, 'utf8');
  }

  // 2. imsakiye.html
  const imsPath = `${lang}/ramazan/imsakiye.html`;
  if (fs.existsSync(imsPath)) {
    const t = IMS[lang];
    let h = fs.readFileSync(imsPath, 'utf8');
    h = h
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(t.title)}</title>`)
      .replace(/<div class="header-page-title" id="stickyHeaderTitle"><span>[\s\S]*?<\/span><\/div>/, `<div class="header-page-title" id="stickyHeaderTitle"><span>${escapeHtml(t.header)}</span></div>`)
      .replace(/<h1 class="rmz-heading"[^>]*>[\s\S]*?<\/h1>/, `<h1 class="rmz-heading">${escapeHtml(t.heading)}</h1>`)
      .replace(/<label for="rmzCountry"[^>]*>[\s\S]*?<\/label>/, `<label for="rmzCountry">${escapeHtml(t.country)}</label>`)
      .replace(/<label for="rmzProvince"[^>]*>[\s\S]*?<\/label>/, `<label for="rmzProvince">${escapeHtml(t.prov)}</label>`)
      .replace(/<option value="">İl seçiniz<\/option>/, `<option value="">${escapeHtml(t.pickProv)}</option>`)
      .replace(/<label for="rmzDistrict"[^>]*>[\s\S]*?<\/label>/, `<label for="rmzDistrict">${escapeHtml(t.dist)}</label>`)
      .replace(/<option value="">İlçe seçiniz<\/option>/, `<option value="">${escapeHtml(t.pickDist)}</option>`)
      .replace(/<button id="rmzApplyCity"[^>]*>[\s\S]*?<\/button>/, `<button id="rmzApplyCity" type="button" class="rmz-btn rmz-btn-primary">${escapeHtml(t.apply)}</button>`)
      .replace(/<button id="rmzClearCity"[^>]*>[\s\S]*?<\/button>/, `<button id="rmzClearCity" type="button" class="rmz-btn">${escapeHtml(t.clear)}</button>`)
      .replace(/<a id="rmzOpenInBook"[^>]*>[\s\S]*?<\/a>/, `<a id="rmzOpenInBook" class="rmz-btn" href="/${lang}/ramazan/">${escapeHtml(t.openBook)}</a>`)
      .replace(/<span id="rmzImsStatus"[^>]*>[\s\S]*?<\/span>/, `<span id="rmzImsStatus" class="rmz-muted" aria-live="polite">${escapeHtml(t.status)}</span>`)
      .replace(/<button id="rmzPrintA4"[^>]*>[\s\S]*?<\/button>/, `<button id="rmzPrintA4" type="button" class="rmz-btn">${escapeHtml(t.a4)}</button>`)
      .replace(/<button id="rmzPrintA5"[^>]*>[\s\S]*?<\/button>/, `<button id="rmzPrintA5" type="button" class="rmz-btn">${escapeHtml(t.a5)}</button>`)
      .replace(/<div class="rmz-meta-box"><span class="lbl"[^>]*>[\s\S]*?<\/span><span class="val" id="rmzMetaLoc">/, `<div class="rmz-meta-box"><span class="lbl">${escapeHtml(t.metaLoc)}</span><span class="val" id="rmzMetaLoc">`)
      .replace(/<div class="rmz-meta-box"><span class="lbl"[^>]*>[\s\S]*?<\/span><span class="val" id="rmzMetaYear">/, `<div class="rmz-meta-box"><span class="lbl">${escapeHtml(t.metaYear)}</span><span class="val" id="rmzMetaYear">`)
      .replace(/<div class="rmz-meta-box"><span class="lbl"[^>]*>[\s\S]*?<\/span><span class="val" id="rmzMetaSrc">/, `<div class="rmz-meta-box"><span class="lbl">${escapeHtml(t.metaSrc)}</span><span class="val" id="rmzMetaSrc">`)
      .replace(/<thead>\s*<tr>[\s\S]*?<\/tr>\s*<\/thead>/, `<thead>\n        <tr>\n${t.cols.map((c) => `          <th>${escapeHtml(c)}</th>`).join('\n')}\n        </tr>\n      </thead>`)
      .replace(/<p class="rmz-cal-guide">[\s\S]*?<\/p>/, `<p class="rmz-cal-guide">\n      <strong>${escapeHtml(t.g1)}</strong><span>${escapeHtml(t.g2)}</span><br>\n      <a href="https://www.msklabs.org/${lang}/ramazan/imsakiye.html">www.msklabs.org</a><span>${escapeHtml(t.g3)}</span>\n    </p>`)
      .replace(/<p class="rmz-cal-gift">[\s\S]*?<\/p>/, `<p class="rmz-cal-gift">${escapeHtml(ui[lang].rmz.giftNote)}</p>`);
    fs.writeFileSync(imsPath, h, 'utf8');
  }

  // 3. nasil-kullanilir.html
  const helpPath = `${lang}/ramazan/nasil-kullanilir.html`;
  if (fs.existsSync(helpPath)) {
    const hs = HELP[lang];
    let h = fs.readFileSync(helpPath, 'utf8');
    h = h
      .replace(/<div class="header-page-title" id="stickyHeaderTitle"><span>[\s\S]*?<\/span><\/div>/, `<div class="header-page-title" id="stickyHeaderTitle"><span>🌙 ${escapeHtml(hs[0].toUpperCase())}</span></div>`)
      .replace(/<h1 class="rmz-heading"[^>]*>[\s\S]*?<\/h1>/, `<h1 class="rmz-heading">${escapeHtml(hs[0])}</h1>`);

    // For tr/en/ar use existing data-i18n-{lang} attributes directly!
    if (lang === 'tr' || lang === 'en' || lang === 'ar') {
      const attr = `data-i18n-${lang}`;
      const re = new RegExp(`(<(h2|li|span)[^>]*${attr}="([^"]+)"[^>]*>)([\\s\\S]*?)(<\\/\\2>)`, 'g');
      h = h.replace(re, (_, open, _tag, val, _old, close) => `${open}${val}${close}`);
    } else if (HELP_DESC[lang]) {
      const secs = HELP_DESC[lang];
      let si = 0;
      h = h.replace(/<section class="rmz-card">[\s\S]*?<\/section>/g, () => {
        const items = secs[si] || [];
        const heading = hs[si + 1] || '';
        si++;
        return `<section class="rmz-card">\n    <h2>${escapeHtml(heading)}</h2>\n    <ol class="rmz-step-list">\n${items.map((it) => `      <li>${escapeHtml(it)}</li>`).join('\n')}\n    </ol>\n  </section>`;
      });
    }
    fs.writeFileSync(helpPath, h, 'utf8');
  }
}

console.log('Localized indir, imsakiye, nasil-kullanilir across 9 languages.');

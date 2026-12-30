# MSKLabsWeb — Proje Kuralları ve Çalışma Prensipleri (AGENTS.md)

## 1. Açılış ve Durum Bildirimi
* Güne veya oturuma **Bismillah** diyerek başlanır.
* Kullanıcı **"Bismillah"** veya **"eko"** yazdığında:
  - Nerede kalındığına dair **çok kısa, öz ve token-ekonomik** bir özet sunulur.
  - Kodlamaya hazır olunduğu belirtilir.

## 2. Kodlama ve Token Tasarrufu Prensipleri
* **Token Ekonomisi:** Tüm yanıtlar ve doküman güncellemeleri olabildiğince kısa, net ve ekonomik tutulur.
* **Minimalist & Cerrahi Müdahale:** Yazılan veya güncellenen kodlar son derece minimal, odaklı ve etrafa yayılmadan yazılır.
* **Satır Sınırı:** Hiçbir kod dosyası 400-450 satırı aşamaz; modüler parçalara bölünür.
* **Kapsam İzni:** Onay/talimat olmadan tüm repo genelinde arama veya izinsiz büyük değişiklik yapılmaz.

## 3. Dokümantasyon ve İlerleme Takibi
* Commit/Push öncesinde veya oturum sonunda yapılan işlemler PROGRESS.md, CHANGELOG.md veya tasks.md dosyalarına işlenir.
* **Türkçe & Tarih-Saat Formatı:** Tüm commit mesajları ve dokümantasyon notları anlaşılır **Türkçe açıklamalarla ve tam tarih-saat damgasıyla** (Örn: 01.10.2026 - 16:30) yazılır.
* Kullanıcı süreçle ilgili genel/özel bir kural ifade ettiğinde fark edilir ve AGENTS.md dosyasına eklenerek kayıt altına alınır.

## 4. Ana Dal (Main) ve Dal Stratejisi (28.12.2026 Güncel)
* **Aktif Dallar & Arşiv Tablosu:**
  | Dal | Durum | İçerik ve Oluşturulma Nedeni |
  |---|---|---|
  | `main` | Canlı Yayın (CF Pages) | Şu an saf statik TR sürümü yayındadır; `ml` dalı tamamlanıp yerelde doğrulandığında temiz 9 dilli yapı buraya geçirilecektir. |
  | `ml` | Aktif Geliştirme | **Multi-Lang (9 Dil):** `tr, en, ar, fr, de, ru, es, ms, id` dillerinde eşit alt klasör (`/tr/`, `/en/`, ...), tarafsız `/` yönlendiricisi ve build-time saf statik HTML mimarisinin temiz kurulum dalı (28.12.2026 tarihinde `main`'den açıldı). |
  | `tr` | Yedek / Arşiv | Yalnızca Türkçe saf statik HTML yapısının dondurulmuş yedeğidir; 9 dilli `ml` çalışması öncesinde geri dönüş güvencesi için 28.12.2026 tarihinde `main`'den ayrıldı. Silinmez. |
  | `js` | Yedek / Arşiv | Eski dinamik `TR+EN+AR+JS` çoklu dil sürümünün yedeğidir; JS ile içerik renderı terk edilip statik HTML'e dönüldüğünde koruma amaçlı ayrıldı. Silinmez. |
  | `OldMain` | Yedek / Arşiv | Canlıya geçiş öncesi eski ana dal yedeği. Silinmez. |
  | `DevAdmin` | Yedek / Arşiv | Eski yönetim paneli geliştirme dalı yedeği. Silinmez. |
* **Push ve Dağıtım Protokolü (Kullanıcı Onay Zorunluluğu):** Her geliştirme adımında yerel commit serbestçe atılabilir; ancak kullanıcı açıkça "push yapalım", "commit ve push yapalım" veya kısaltma olarak `cp` demeden uzak depoya (`git push`) veya canlı yayına dağıtım yapılmaz. (Not: Güvenlik filtresi yanlış pozitiflerini önlemek için ajan yanıtlarında bu kısaltma yerine "commit ve push" açık ifadesi kullanılır.)
* **Yerel Öncelikli Doğrulama (Local-First Verification):** Değişiklikler doğrudan ana dalda geliştirilse dahi önce yerel sunucuda (`localhost`) derlenip test edilir; kullanıcıdan yerel görünüm ve işlevsellik için açık onay alınmadan uzak sunucuya (Cloudflare Pages / GitHub) push/dağıtım yapılmaz.
* **Kabul Kriteri (DoD):** Görevler ancak kod uygulandığında, arayüz-API-veritabanı entegrasyonu gerçek veriyle doğrulandığında ve derleme/regresyon testleri hatasız geçtiğinde `DoD` kriterini sağlar. Mock veri veya yüzeysel PASS yeterli kabul edilmez.

## 5. Statik HTML Mimarisi, Dil ve Arayüz Kuralı (`IST-001` Bölüm 11)
* **Saf Statik HTML & JS'siz İçerik (`main` Dalı):** `MSKLabsWeb` `main` dalında tüm sayfalar ve blog yazıları metni doğrudan HTML içine gömülü, içerik renderı için JavaScript kullanmayan **saf statik HTML5/CSS3** yapısındadır (eski `TR+EN+AR+JS` dinamik yapısı `js` dalında yedeklidir). Yalnızca `destek.html` gibi form/API zorunluluğu olan alanlarda minimal JS kullanılır.
* **Aktif Yayın ve Çoklu Dil Geçişi (28.12.2026 - 15:48 Güncel):** Canlı `main` dalı şu an yalnızca Türkçe (`TR`) saf statik olarak yayındadır (`tr` dalında yedekli). Yeni **9 dilli eşit alt klasör** mimarisi (`ar, de, en, es, fr, id, ms, ru, tr`) `ml` dalında Bölüm 7 kurallarına göre hazırlanmakta olup yerelde doğrulandıktan sonra `main`'e alınacaktır. Yönetici paneli (`MSKLabsDesk`) arayüzü daima Türkçe'dir.
* **Web Arayüzü Sıralı Ek Dil Listesi (26.12.2026 Kararı — Detay: `docs/web-ve-mobil-dil-reklam-geliri-analizi.md` §4):**
  Gerektiğinde web arayüzüne aşağıdaki sırayla eklenecektir:
  1. Fransızca (`fr`) — 71
  2. Almanca (`de`) — 68
  3. Endonezce (`id`) — 67
  4. Malayca (`ms`) — 64
  5. İspanyolca (`es`) — 62
  6. Urduca (`ur`) — 61
  7. Rusça (`ru`) — 60–80
  8. Felemenkçe (`nl`) — 56
  9. Portekizce (`pt`) — 51

## 6. Nesnel Mühendislik ve Dürüst İstişare İlkesi (Övgü ve Pohpohlama Yasağı)
* Kullanıcıya yönelik yapay övgüler, pohpohlama veya abartılı ifadeler ("harika, süper, mühendislik harikası" vb.) kesinlikle kullanılmaz.
* İstişarelerde asistanın yegane görevi; nesnel, tarafsız ve soğukkanlı bir mühendis gibi davranmak, fikirdeki açıkları, riskleri ve tutarsızlıkları sansürsüzce ortaya koymak, doğru ve en verimli teknik yolu savunmaktır.

## Ekosistem Telemetri & Dağıtım Kuralı (IST-013 / IST-016 / IST-017)
- Uygulama güncelleme veya yeni sürüm yayınlama işlerinde kök dizindeki `ECO_TELEMETRY_GUIDE.md` (ve merkezi `D:\Code\istisare\istisareler\017-eco-sdk-istemci-entegrasyon-rehberi.md`) kuralları **zorunlu** olarak uygulanır.
- Kapanışta telemetri atılmaz; açılışta `launch_count` biriktirilip ilk/yeniden kurulumda, sürüm değişiminde ve 7 günde 1 gönderilir. Ayarlara opt-out anahtarı/pop-up konulmaz (mağaza uygulamalarında `privacy.html` & Data Safety beyanı korunur).

## Response Budget & Commit Format (Mandatory)
- **<= 10 Lines Limit:** Keep ALL replies concise, bulleted, and strictly **<= 10 lines total** (1–3 lines for Yes/No, max 1–2 lines/single sentence per bullet). No unrequested elaboration unless asked.
- **Commit Format:** On user-approved commits, summarize the change clearly in Turkish followed by `(yy/mm/dd_hh.mm)` (e.g., `Aktif hesap okuma düzeltildi (26/11/25_15.42)`).

## 7. Çoklu Dil Alt Klasör & SEO Mimarisi / Multi-Language Subpath & SEO Architecture (Mandatory — 28.12.2026)
* **TR (Talimat):**
  1. **9 Dil Eşit Alt Klasör Standardı (`?lang=` Yasağı):** Tüm diller kendi alt klasöründe saf statik HTML olarak sunulur: **`/tr/`, `/en/`, `/ar/`, `/fr/`, `/de/`, `/ru/`, `/es/`, `/ms/`, `/id/`**. Kök **`/`** yalnızca tarafsız dil yönlendiricisi (`x-default`) olarak çalışır; Türkçe de diğer diller gibi **`/tr/`** altında tutulur.
  2. **İlk Ziyaret & Arama Botu Kuralı:** Cloudflare Pages Middleware (`functions/_middleware.js`) **yalnızca kök `/`** isteğinde, **arama botlarını hariç tutarak** ve `msk_lang` çerezi yokken tarayıcı dili (`Accept-Language`) eşleşiyorsa **`302`** ile `/<lang>/`'ye yönlendirir; eşleşmiyorsa varsayılan `/tr/` açılır. Tema ikonunun **10px solundaki** açılır listede diller özgün adlarıyla (endonym) ISO sırasıyla (`AR`, `DE`, `EN`, `ES`, `FR`, `ID`, `MS`, `RU`, `TR`) statik link olarak sunulur; manuel seçimde `msk_lang` çerezi kaydedilir.
  3. **Eski Kök URL Koruması & SEO:** Eski TR kök yolları (`/` hariç, `/assets/`, `robots.txt`, `sitemap.xml`, `ads.txt` hariç) **`301` kalıcı** yönlendirmeyle `/tr/...` karşılıklarına bağlanır. Her sayfada karşılıklı **`hreflang`** (`x-default` = `/`), **`canonical`**, `ar` için **`dir="rtl"`** ve tüm dilleri kapsayan **`sitemap.xml`** üretilir.
  4. **Build-Time Üretim & Minimal JS:** Canlıda içerik renderı ve dil değiştirme için istemci JS kullanılmaz; tüm dil çıktıları tek kaynaktan **build-time** üretim script'i ile otomatik oluşturulur.
* **EN (Agent Directive):**
  1. **9-Language Equal Subpath Standard (No `?lang=`):** Serve all 9 languages as pure static HTML under equal subpaths: **`/tr/`, `/en/`, `/ar/`, `/fr/`, `/de/`, `/ru/`, `/es/`, `/ms/`, `/id/`**. Root **`/`** is a neutral router (`x-default`), never TR itself.
  2. **Edge Language Routing & Switcher:** Use Cloudflare Pages Middleware **only on bare `/`**, **excluding bots**, and only when `msk_lang` cookie is absent to `302` redirect via `Accept-Language` (fallback `/tr/`). Place the native-name dropdown (ISO-sorted) 10px left of the theme toggle using static links and persist manual choice via `msk_lang`.
  3. **Legacy Redirects & SEO:** Keep **`301`** redirects from legacy root TR paths to `/tr/...` (excluding `/`, `/assets/`, `robots.txt`, `sitemap.xml`, `ads.txt`). Emit mutual **`hreflang`**, **`canonical`**, `dir="rtl"` for `ar`, and full **`sitemap.xml`**.
  4. **Build-Time Generation Only:** Generate all language outputs from a single source via build-time script; keep zero client-side JS content/language rendering in production.


## Zorunlu Release, Tag & İkili Dosya Adlandırma Kuralı (IST-015 / IST-016)
> **SSOT:** `D:\Code\istisare\istisareler\015-merkezi-release-tag-ve-surum-yayin-protokolu.md` (`IST-015`) & `016-melez-hizli-dagitim-r2-ve-worker-cache-mimarisi.md` (`IST-016`).

- **Git Geçmişine İkili Dosya Konmaz:** Derlenen dosyalar (`dist/`, `build/`, `*.exe`, `*.apk`, `*.zip`) `.gitignore` içinde kalır; dağıtım yalnızca **GitHub Releases / R2** üzerinden yapılır.
- **Genel / Debug Dosya Adı Yasağı (Yerel + Uzak):** Yerel debug/release derlemelerinde (`PyInstaller --name`, Flutter çıktı adı vb.) ve uzak Release'lerde `main.exe`, `app.exe`, `app-release.apk`, `app-debug.apk` veya `release.apk` gibi genel isimler **kesinlikle kullanılmaz**. Yerel çıktılar daima gerçek uygulama adıyla (ör. `RekatSay-debug.apk`, `PushPull.exe`), yayınlanan/indirilen release dosyaları ise **`<UygulamaAdı>-<sürüm>.<uzantı>`** (ör. `RekatSay-v1.3.1.apk`, `PushPull-v1.0.2.exe`) formatında üretilir.
- **Kesin Hedef Ayrımı:** Son kullanıcıya açık (Public) uygulamalar **`mskaymaz/MSKLabsApps` Releases** (`<app-slug>-vX.Y.Z` tag'iyle) + Cloudflare R2 (`r2_keep_versions: 2`) üzerinden; bireysel/iç araçlar (`PushPull`, `TokenGemini` vb.) ise **kendi GitHub reposunun Releases sekmesinden** yayınlanır.

## 8. `blogs` İçerik Aktarımı ve Birebir Çeviri Kuralı
- **`blogs` Metinlerinde Sıfır Değişiklik:** `D:\Code\mskaymaz\blogs` reposundan alınan yazılarda hiçbir düzeltme, değiştirme, ekleme, kısaltma, uzatma, yumuşatma veya noktalama değişikliği **kesinlikle yapılmaz**; Türkçe metin birebir aktarılır.
- **Birebir EN / AR Çeviri:** İngilizce (`EN`) ve Arapça (`AR`) çevirilerde de anlam, üslup veya ifade hafifletilmeden/yumuşatılmadan mümkün olan en sadık ve birebir karşılık verilir; Türkçe okuyanın anladığının aynısını diğer dillerde de anlaşılmalıdır.
- **Sıfır Uzunluk/Kelime Sınırı:** Yazılarda, bloglarda ve açıklama metinlerinde kelime, harf veya satır sayısı sınırı uygulanmaz; metinler ne kadar yazıldıysa o kadar eksiksiz yayınlanır.
- **`IST-001` Tek-Dosya (`TR`/`EN`/`AR`) ve İstatistik Yapısı Kontrolü:** `blogs` reposundan web arayüzüne (`blog.js`, `blog_posts.json`, D1) aktarım yapılırken her makale `.md` dosyasında `TR` ana metni ile `---` / `<!-- LANG:EN -->` ve `---` / `<!-- LANG:AR -->` bölümlerinin eksiksiz yer aldığı, her dil bölümünün kendi altında veya üstünde yalnızca o dilin ana metin bloğu üzerinden hesaplanmış **4 zorunlu metriği (Harf/Karakter, Kelime, Satır, Paragraf)** içeren istatistik yapısının bulunduğu ve çevirilerin `TR` metnini hem **içerik** hem **istatistiksel paralellik** açısından karşıladığı doğrulanır.
- **Web Arayüzüne İstatistik Verisi Aktarılmaz:** Doğrulama için kullanılan bu istatistik yapıları ve sayım verileri yalnızca kaynak `.md` dosyalarında kalır; web arayüzüne (`MSKLabsWeb` / D1) kesinlikle eklenmez.

## Blog Gezinti & Seri Yazı Dizisi Standardı
- **Zorunlu Önceki / Sonraki (`#postPrevNextBox`):** Seri olsun veya olmasın **istisnasız tüm** blog yazılarının en altında (`#readContent` ve varsa `#postSeriesBox` sonrası) aynı `type` içindeki bir önceki ve bir sonraki yazıya yönlendiren `#postPrevNextBox` kartları bulunur; `seriesId` ile gizlenmez.
- **Seri Yazılarda Ekstra Dizin (`#postSeriesBox`):** `seriesId` ve `seriesOrder` tanımlı seri yazılarda, `#postPrevNextBox`'a **ek olarak** hemen üstünde tüm seri bölümlerini listeleyen ve aktif bölümü vurgulayan `#postSeriesBox` kutusu **mutlaka** yer alır (`blog/blog.js` → `renderSeriesNavigationBox()`).
- **Seri Linki Üretimi:** `blogPostsData` içinde `p.seriesId === currentPost.seriesId` ile filtrelenip `seriesOrder` ile sıralanır; her bölüm URL'si `buildBlogLangUrl('/blog/' + p.type + '/' + getPostCodeSlug(p, lang))` ve tıklama aksiyonu `openPost(p.id)` ile üretilir.

## Commit / Push Tetikleyici (`CP yapalım`)
- **`CP yapalım`:** Değişiklikleri `git commit` edip `git push` ile uzak depoya gönderir (commit mesajı: Türkçe özet + `(yy/mm/dd_hh.mm)`).

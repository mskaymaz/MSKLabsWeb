# MSKLabsWeb — 9 Dilli Saf Statik HTML (`ml`) Geçiş Planı (`tasks_ml.md`)

> **Oluşturulma:** 30.12.2026 - 10:11 (`ml` dalı)
> **Kapsam:** `ar` (RTL), `de`, `en`, `es`, `fr`, `id`, `ms`, `ru`, `tr` (9 eşit alt klasör)
> **Kaynaklar:**
> - Kurumsal (16) + Uygulama (7) + Blog (14): `D:\Code\mskaymaz\blogs` (`kurumsal/`, `apps/`, `blog/` — 9 dil `.md`)
> - Ramazan Ajandası kitapları (8 denetlenmiş dil + TR): `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027` (`Ramadan_Journal_<LANG>.html/.pdf` + `Ramazan_Ajandası_web.html`)
> - Küçük ortak UI etiketleri (menü/footer, `blog/blog.html` liste ekranı, `ramazan/` kabuk ekranları): `i18n/ui.json` (build-time)

## Değişmez Temel Kurallar
1. **%100 Saf Statik HTML (Sıfır JS Metin Basımı):** Sayfa gövdeleri, üst/alt menü, kartlar, blog listesi, Önceki/Sonraki (`#postPrevNextBox`), Seri dizini (`#postSeriesBox`) ve Ramazan Ajandası dahil hiçbir metin/içerik tarayıcıda JS ile üretilmez; tümü build-time HTML içine gömülür.
2. **Zorunlu İşlevsel JS İstisnaları:** Yalnızca `destek`/`contact` form gönderimi, Ramazan `imsakiye` konum seçimi ve üyelik/not senkronizasyonu, tema/mobil menü toggle, dil değiştirme `msk_lang` çerez kaydı, çerez onayı, analitik ve reklam script'leri.
3. **Eşit Alt Klasör & Kök Yönlendirme:** Tüm diller `/<lang>/...` altında tutulur; kök `/` tarafsızdır (`x-default`). `functions/_middleware.js` **yalnızca `/`** isteğinde (botlar hariç, `msk_lang` yokken) `Accept-Language` ile `302` yönlendirir (varsayılan `/tr/`). Eski TR kök yolları `_redirects` ile `301` → `/tr/...` olur.
4. **Reklam & Arama Motoru Etiketleri (Statik):** Mevcut aktif sayfalardaki Yandex RTB (`yandex-ads.js?v=5`, Site ID `20739662`), Google AdSense (`ca-pub-2352990136419931`), `analytics.js`, `canonical`, karşılıklı `hreflang` (`x-default` = `/`), `meta`, OG/Twitter, JSON-LD ve `ar` için `dir="rtl"` etiketleri her dilin HTML'ine statik gömülür (`hesap.html` ve `kitap/*.html` reklam hariç tutulma kuralı korunur).
5. **Kaynak İçerik Bütünlüğü (`AGENTS.md` §8):** `blogs` metinlerinde sıfır değişiklik/kısaltma yapılır; `.md` içindeki istatistik blokları web arayüzüne aktarılmaz.

---

## Aşamalar ve Görev Listesi

### Aşama 1 — Şablon & Reklam/SEO Envanteri [x]
- [x] **1.1:** Aktif 46 HTML sayfası tarandı (`30.12.2026`):
  - **Yandex RTB (`yandex-ads.js?v=5`):** 35 sayfa `YES` | Hariç (11): `404, cookies, kvkk, maintenance, privacy, status, terms, ramazan/hesap, ramazan/kitap/{ar,en,tr}`.
  - **Google AdSense (`adsbygoogle.js` / `ca-pub-2352990136419931`):** 28 sayfa `YES` | Hariç (18): yukarıdaki 11 + `app, contact, destek, ramazan/imsakiye, ramazan/indir, ramazan/nasil-kullanilir`.
  - **Analytics (`analytics.js`):** 42 sayfa `YES` | Hariç (4): `ramazan/hesap, ramazan/kitap/{ar,en,tr}`.
  - **SEO (`canonical` / `OG` / `JSON-LD`):** Tüm içerik sayfalarında mevcut; `404, maintenance, ramazan/hesap` tasarım gereği hariç.
- [x] **1.2:** Kaynak doğrulaması tamamlandı (`0` eksik):
  - `D:\Code\mskaymaz\blogs`: 37 klasör × 9 dil = **333 `.md` dosyası** eksiksiz (`16 kurumsal + 7 apps + 14 blog`).
  - Slug eşleştirmesi: `001-neden-yaziyoruz` → `blog-nedir`; `002`–`014` → `NNN-` öneki atılır.
  - `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027`: 8 denetlenmiş kitap HTML+PDF (`AR, DE, EN, ES, FR, ID, MS, RU`) + TR `Ramazan_Ajandası_web.html` eksiksiz.

### Aşama 2 — Ortak UI Sözlüğü (`i18n/ui.json`) & Dil Değiştirici [x]
- [x] **2.1:** 9 dilli (`ar, de, en, es, fr, id, ms, ru, tr`) ortak UI sözlüğü `i18n/ui.json` oluşturuldu (nav/footer, blog liste/gezinti, Ramazan kabuk/yardım metinleri).
- [x] **2.2:** Saf HTML `<details>` tabanlı, tema ikonunun `10px` solundaki ISO sıralı özgün-adlı açılır liste CSS'i (`assets/css/lang-switcher.css`) ve yalnızca `msk_lang` çerezini kaydeden minimal helper (`assets/js/lang-cookie.js`) hazırlandı.

### Aşama 3 — Build-Time Statik Üretim Script'i (`scripts/`) [x]
- [x] **3.1:** Modüler build-time script'ler (`scripts/ml/{config,md,layout,build_ml}.mjs`) yazıldı; `396` saf statik HTML üretildi (`ar, de, en, es, fr, id, ms, ru, tr`, `STAT_LEAKS=0`, `AR_RTL=True`, `hreflang=10`, Yandex/AdSense/GA kuralları doğrulandı).
- [x] **3.2:** 9 dilde `blog/index.html` liste sayfası ve 14 yazıda statik `#postPrevNextBox` + `#postSeriesBox` build-time üretildi.
- [x] **3.3:** `UcAylar` 8 denetlenmiş kitap HTML + TR web HTML `/<lang>/ramazan/kitap/index.html` olarak bağlandı; 5 kabuk sayfa 9 dil için ayrı statik HTML üretildi (`ramazan/index.html` tüm dillerde Yandex+AdSense+GA+SEO içerir). *(İyileştirme notu: `imsakiye`/`hesap`/`indir` form-API gövdeleri ve `kurumsal`/`apps` kart tasarımları yerel önizleme sonrası zenginleştirilecek.)*
- [x] **3.4 — Ramazan Otomatik Gün Açılışı (`30.12.2026`):** `ramazan/assets/ramazan-ui.js` içine `RAMAZAN_START_ISO = '2027-02-08'` kuralı eklendi. Ramazan öncesi kapak (`s1`), Ramazan 1. günden (`2027-02-08`) itibaren `s9` (`data-page="9"`) ve sonraki her gün otomatik olarak ilgili günün sayfası açılır (`?day=1..29` ile yerelde test edilebilir). *(Not: Resmi Diyanet Ramazan başlangıç günü netleştiğinde yalnızca `RAMAZAN_START_ISO` sabiti güncellenir; 9 kitap HTML dosyasına dokunulmaz.)*

### Aşama 4 — Yönlendirme, Tarafsız Kök & Sitemap [x]
- [x] **4.1:** Yalnızca kök `/` için bot hariç, `msk_lang` öncelikli `Accept-Language` `302` (varsayılan `/tr/`) yapan `functions/_middleware.js` oluşturuldu.
- [x] **4.2:** Eski TR kök yolları için `_redirects` (`301` → `/tr/...`) kuralları eklendi.
- [x] **4.3:** 9 dilin karşılıklı `hreflang` + `x-default` kayıtlarını içeren **`sitemap.xml` (`360 URL`)**, tüm 9 dilde **"Tamamen Ücretsiz Ramazan Ajandası 2027"** SEO/OG/JSON-LD etiketleri ve 8 dilde `blog/index.html` kart çevirileri tamamlandı.

### Aşama 5 — Yerel Doğrulama & `main` Geçişi [ ]
- [ ] **5.1:** `BizKimiz2.jpg` (`about.html`) tarayıcı kırık ikon teşhisi (HTTP 200 & sağlam 2,15 MB JPEG; istenirse `BizKimiz2.webp` dönüşümü).
- [ ] **5.2:** Yerelde (`http://localhost:5174`) 9 dil, RTL (`ar`), `TR ▾` menüsü, Ramazan `?day=1..29`, `destek.html` formu, `blog/index.html` kartları ve `app.html` (eksik `msk-lang-dd`) son kontrolü.
- [ ] **5.3:** `npm test`, `npx tsc --noEmit`, `npx vite build` doğrulaması; onaydan sonra `ml` dalını commit/push edip `main`'e geçiş.

---

## Oturum Devir Notu (`30.12.2026 - 11:36` · `ml` Dalı)
- **Canlıya (`main`) gönderilen:** 4 Ramazan sayfasında mobil sandviç menü (`.is-active`) düzeltmesi commit (`7da9303`) ve `origin/main` push edildi.
- **9 Dilli Statik HTML (`ml` dalında yerel — henüz commit/push edilmedi):**
  - `i18n/ui.json`, `assets/css/lang-switcher.css`, `assets/js/lang-cookie.js` (`AR..TR ▾` `<details>` açılır liste, tema ikonunun `10px` solunda).
  - `scripts/ml/{config,md,layout,build_ml,clone_index,clone_templates,clone_all_langs,translate_body_blocks,update_seo_blog_and_stage4,translate_destek}.mjs`.
  - **Orijinal canlı tasarım birebir korunarak 9 dile kopyalandı** (`387` sayfa + `9` denetlenmiş Ramazan kitabı HTML): `Inter`+`Montserrat`, antet/header, kartlar, ikonlar, görseller, `Yandex RTB v5` / `AdSense` / `Analytics` / `canonical` / 9-lang `hreflang` + `x-default` / `ar` `dir="rtl"`.
  - **184/184** kurumsal & uygulama sayfasının gövde metinleri `D:\Code\mskaymaz\blogs` (`.md`, sıfır istatistik sızıntısı) üzerinden yerleştirildi (`ALIGNED=184 UPDATED=183 SKIPPED=0`).
  - **14 blog yazısı** × 9 dil gövdesi + statik `#postSeriesBox` / `#postPrevNextBox` + 8 dilde `blog/index.html` kart başlık/özetleri güncellendi.
  - **`destek.html`:** Tüm form etiketleri, açılır listeler, `placeholder`, taslak, captcha, makbuz ve `MSK Labs Genel` 8 dilde çevrildi.
  - **Ramazan Ajandası:** `UcAylar` 8 denetlenmiş kitap + TR `/<lang>/ramazan/kitap/index.html` altına bağlandı; `ramazan-ui.js` 9 dili tanır, dili `/<lang>/` yolundan okur ve `RAMAZAN_START_ISO = '2027-02-08'` ile Ramazan'da otomatik gün sayfasına (`s9`–`s37`, test: `?day=1..29`) açılır; 9 dilde **"Tamamen Ücretsiz Ramazan Ajandası 2027"** SEO/OG/Twitter/JSON-LD (`isAccessibleForFree: true`, `price: "0"`) eklendi.
  - **Mobil & Yeşil Ton (`assets/css/global.css`):** `a[href$="/ramazan/"]` ve `.mobile-drawer-menu a.active-nav-link` %20 daha açık yeşil (`#e9fded`, koyu tema `rgba(74, 222, 128, 0.14)`).
  - **Edge Routing & Sitemap:** `functions/_middleware.js` (yalnızca `/`, bot hariç, `msk_lang` öncelikli `Accept-Language` `302`), `_redirects` (`301` → `/tr/...`) ve `sitemap.xml` (`360 URL`).
- **Açık Kalan Küçük Maddeler (Yeni Chat İlk Sıra):**
  1. `about.html` → `BizKimiz2.jpg` kırık ikon teşhisi / `BizKimiz2.webp` dönüşümü.
  2. `app.html` (`MISSING_DD=9`) içine statik `TR ▾` dil değiştirici eklenmesi.
  3. `npm test` / `tsc` / `vite build` → kullanıcı onayıyla `ml` commit/push ve `main` geçişi.

# MSKLabsWeb — Görev Listesi (Tasks)

> 28.12.2026 - 14:43: **9 Dilli Statik HTML (`ml`) Geçiş Kararı ve Dal Ayrımı:**
> - **Dal düzeni:** Mevcut canlı TR sürümü **`tr`** yedek dalına donduruldu; 9 dilli temiz saf statik HTML mimarisi için **`ml`** geliştirme dalı açıldı (eski dinamik `TR+EN+AR+JS` sürümü **`js`** dalında yedekli kalmaya devam eder). Tüm dal açıklamaları `AGENTS.md` §4'e işlendi.
> - **Hedef mimari (`AGENTS.md` §7):** 9 eşit alt klasör (`/tr/`, `/en/`, `/ar/`, `/fr/`, `/de/`, `/ru/`, `/es/`, `/ms/`, `/id/`), tarafsız `/` yönlendiricisi (`Accept-Language`, botlar hariç, `msk_lang` çerezi), eski TR kök yolları için `301` yönlendirme, tema ikonunun `10px` solunda ISO sıralı özgün-adlı açılır liste, karşılıklı `hreflang` + `canonical` + `ar` için `dir="rtl"` + `sitemap.xml` ve build-time tek kaynaklı üretim.
> - **Ramazan Ajandası mobil geçiş notu (28.12.2026 - 14:54):** Mevcut tek `<iframe>` `src` değiştirme yapısı (`ramazan-ui.js`) her dil geçişinde belgeyi sıfırdan yükleyip yeniden boyutlandırıyor. `ml` mimarisinde mobil RAM ve senkronizasyon riskine girmemek için çoklu gizli `iframe` yerine **her dil için ayrı statik sayfa** (`/tr/ramazan/`, `/en/ramazan/`, ...) kullanılacak; `ramazan-ui.js`/`ramazan-sync.js` dili `?lang=` yerine `/xx/` yolundan okuyacak.
> - **Bayram Namazı (`Eid/{cityId}`) 2027 hatırlatması (31.12.2026 - 11:36):** `D:\Code\mskaymaz\Avkat` üzerinden Diyanet `awqatsalah.diyanet.gov.tr/api/PrayerTime/Eid/{cityId}` uç noktasının hem TR hem global konumlar için Ramazan (`eidAlFitr*`) ve Kurban (`eidAlAdha*`) bayramı namaz saatlerini döndürdüğü doğrulandı. OpenAPI şemasında `year`/`date` parametresi olmadığı için 31.12.2026'da `2026/1447` dönüyor; **1 Ocak 2027 sonrasında tekrar kontrol edilip** `2027/1448` verisi döndüğünde tüm şehirler için çekilerek R2'ye eklenecek.

## ML-I18N-001 — 9 Dilli Saf Statik HTML (`ml`) Mimarisi [ ]
- **Detaylı Takip Dosyası:** Tüm kurallar, kaynak yolları (`blogs` + `UcAylar`), reklam/SEO gömme şartları ve 5 aşamalı kontrol listesi **`tasks_ml.md`** dosyasına taşındı (`30.12.2026 - 10:11`).
- **Özet:** 9 eşit alt klasör (`/ar/`, `/de/`, `/en/`, `/es/`, `/fr/`, `/id/`, `/ms/`, `/ru/`, `/tr/`), **%100 saf statik HTML** (sıfır JS metin basımı), tarafsız `/` yönlendiricisi, `_redirects` (`301`), Yandex RTB + AdSense + SEO/hreflang/canonical gömülmesi.

> 28.12.2026 - 14:01: Yandex RTB reklam boyutları sabitlendi ve `yandex-ads.js?v=5` olarak 35 aktif HTML sayfasında güncellendi (`3cc0667`).
> - **Yandex Advertising Network / RTB (public):** Site ID `20739662` — `assets/js/yandex-ads.js?v=5` ile 4 blok: `R-A-20739662-1` (Sol Dikey `160×600`, `width:160px`, `>=1250px`), `R-A-20739662-2` (Sağ Dikey `160×600`, `width:160px`, `>=1250px`), `R-A-20739662-3` (Alt Yatay `970×90`, CSS: `max-width:994px; max-height:90px; overflow:hidden`), `R-A-20739662-4` (Orta Yatay hedef `90px` yükseklik / CSS: `max-width:728px`; şu an aktif sayfalarda kullanılmıyor, ekleneceği zaman `max-height:90px; overflow:hidden` uygulanacak). `hesap.html` ve `kitap/{tr,en,ar}.html` hariç; `@media print` ile yazdırmada gizli. *(Şifre, telefon ve kişisel veriler repo içine yazılmaz.)*

> 25.12.2026 - 11:35: SEO (`sitemap.xml` 38 URL + `TR/EN/AR` `hreflang`, `Book`/`CollectionPage` JSON-LD, `robots.txt` `/ramazan/hesap.html`), arama motoru kayıtları (Google Search Console yeniden gönderildi, Bing Webmaster GSC'den içe aktarıldı, Yandex Webmaster `yandex_307358a4bc9d2785.html` ile doğrulandı) ve reklam entegrasyonları tamamlandı.
> - **Google AdSense (public):** `pub-2352990136419931` (`ads.txt` aktif, `index.html` + `ramazan/index.html` doğrulama script'i eklendi). 22.12.2026 red sebebi: yetersiz içerik / kalite; yeni sayfaların indekslenmesi ve içerik artışı sonrası yeniden başvurulacak.

> 24.12.2026 - 16:41: Üye hesaplarında `location_id` (imsakiye) kayıt/geri yükleme ve 2 sn gecikmeli otomatik not eşitlemesi eklendi (`ramazan-sync.js?v=5`, `imsakiye.js?v=4`).

> 24.12.2026 - 16:20: Ramazan Ajandası canlıda (`/ramazan/`, `Diyanet Namaz Vakitleri Yapısı`, 208 ülke / 8.608 konum R2 imsakiye) doğrulandı. Sonraki aşama: kullanıcıların login yapıları ile imsakiye ve not kaydı senkronizasyonunun doğrulanması.

> 24.12.2026 - 15:14: Genel ajanda yapısı tamamlandı, imsakiye ekleme yapısı ve eposta ile login olma yapısı kontrol edilecek. (Ayrıca canlıda `/ramazan/` klasör kök 404 yönlendirmesi de kontrol edilecek.)

> 09.12.2026 - 10:49: Kullanıcının mevcut ve uzun dönemli TR kullanım kapsamı AGENTS.md dosyasına kaydedildi; Analytics ve AdSense değerlendirmesi bu kapsamda ele alındı.

> **AI Kod Ajanı Talimatı (28.12.2026 - 15:48 Güncel):** Her görevde yalnızca ilgili dosyalara cerrahi müdahale yapın, mevcut çalışan yapıları bozmayın ve doğrulamadan `[x]` işaretlemeyin. `ml` dalında hedef çoklu dil kapsamı: **9 eşit alt klasör (`ar` [RTL], `de`, `en`, `es`, `fr`, `id`, `ms`, `ru`, `tr`)** (`AGENTS.md` §7).

---

## WEB-DIST-001 — Uygulama İndirme Altyapısının R2/CDN ve Merkezi Katalog Sistemine Taşınması [x]
- **Amaç:** Web sitesindeki yavaş doğrudan GitHub `raw/` ve `releases/download/` linklerini kaldırıp, tüm indirmeleri merkezi `app_catalog.json` ve `msklabsdesk-backend` (`/dl/...` → R2 `302 Redirect` / Eski Sürüm Worker Cache Proxy) altyapısına bağlamak.
- **Sebep:** `24.11.2026` ölçümünde GitHub CDN hızı `~196 KB/s` seviyesinde kalmakta; ayrıca `apps/*.html` ve `download.html` içine gömülü sabit GitHub linkleri sürüm yönetimini ve D1 indirme sayımını engellemektedir.
- **Tasarlanan Değişiklik:** Web vitrinindeki `"GitHub (APK)"` kartı **"Doğrudan İndir (Hızlı CDN)"** olur; tüm indirme butonları `MSKLabsApps/app_catalog.json` (`update_manifest.json` ile uyumlu) üzerinden `msklabsdesk-backend.msklabs-org.workers.dev/dl/<app-slug>/<version>` adresine yönlendirilir.
- **Beklenen Sonuç:** Ziyaretçiler aktif sürümleri Cloudflare R2 hızıyla, eski sürümleri Worker Cache Proxy hızıyla indirir; her indirme `MSKLabsDesk` D1 paneline anlık işlenir ve yeni sürümlerde HTML dosyalarına dokunulmaz.
- **Geçiş Sırası Önkoşulu (`IST-016` Bölüm 6.D):** Bu görev yalnızca **R2 yüklemesi → `MSKLabsDesk` (`DIST-CDN-001`) → `MSKLabsApps` (`app_catalog.json`)** adımları canlıda doğrulandıktan sonra uygulanır (aksi halde canlı sitede 404 oluşur).
- **Referans Kararlar:**
  - `D:\Code\istisare\istisareler\016-melez-hizli-dagitim-r2-ve-worker-cache-mimarisi.md` (`IST-016`)
  - `D:\Code\istisare\istisareler\013-ekosistem-telemetri-cihaz-kimligi-ve-istatistik-mimarisi.md` (`IST-013`)
- **Mimari Kurallar:**
  1. **Sıfır Sabit GitHub Linki:** `apps/*.html` ve `download.html` içinde elle yazılmış `github.com/.../raw/` veya `releases/download/` indirme bağlantısı bırakılmaz.
  2. **Vitrin Etiketi:** Ziyaretçiye gösterilen `"GitHub (APK)"` başlığı yerine kurumsal **"Doğrudan İndir (Hızlı CDN)"** (`TR/EN/AR` uyumlu) kullanılır.
  3. **Tek Kaynak Katalog:** Tüm indirme URL'leri `SITE_CONFIG.fetchCatalog()` (`app_catalog.json`) ve `apps-data.js` fallback'i üzerinden çözülür.

### 📋 Takip Edilebilir Görev Listesi

- [ ] **Task 1 — `app.html` İndirme Kartı ve Etiket Güncellemesi:**
  - [ ] 1.1: `app.html` (satır ~1030–1055) içindeki `"GitHub (APK)"` kart başlığı ve ikonunun `TR / EN / AR` uyumlu **"Doğrudan İndir (Hızlı CDN)"** yapısına dönüştürülmesi.
  - [ ] 1.2: `app_catalog.json` içindeki `cdn_url` / `download_url` alanının öncelikli okunması; varsa eski sürüm listesinin (`versions[]`) de gösterilmesi.
- [ ] **Task 2 — Statik HTML Sayfalarındaki Sabit GitHub Linklerinin Tasfiyesi:**
  - [ ] 2.1: `apps/date_counter.html` (satır ~520) içindeki sabit `D_DateCounter/releases/download/...` bağlantısının merkezi katalog/CDN yapısına bağlanması.
  - [ ] 2.2: `apps/rekatsay.html` (satır ~432, ~452) içindeki sabit `M_RekatSay/raw/main/RekatSay*.apk` bağlantılarının merkezi katalog/CDN yapısına bağlanması.
  - [ ] 2.3: `apps/haydinamaza.html` (satır ~490) içindeki sabit `MSKLabsApps/raw/main/releases/HaydiNamaza.apk` bağlantısının merkezi katalog/CDN yapısına bağlanması.
  - [ ] 2.4: `download.html` (satır ~196–197) içindeki sabit `DateCounter.exe` fallback bağlantılarının güncellenmesi.
- [ ] **Task 3 — Merkezi Worker `/dl/` Yönlendirmesi & `config.js` Uyumu:**
  - [ ] 3.1: `assets/js/config.js` ve `assets/js/apps-data.js` içinde varsayılan indirme URL şablonunun `https://msklabsdesk-backend.msklabs-org.workers.dev/dl/<app-slug>/<version>` ile uyumlu hale getirilmesi (R2 aktif + eski sürüm Cache Proxy).
  - [ ] 3.2: İndirme butonuna tıklandığında hem hızın R2/CDN üzerinden aktığının hem de `MSKLabsDesk` D1 `download_stats` sayacının tetiklendiğinin doğrulanması.
- [ ] **Task 4 — Çoklu Dil (`TR / EN / AR` + RTL) ve Yerel Tarayıcı Doğrulaması:**
  - [ ] 4.1: `app.html`, `download.html` ve `apps/*.html` sayfalarının yerel önizlemede 3 dilde hatasız açılıp indirme linklerinin doğru çözüldüğünün doğrulanması.
  - [ ] 4.2: **Google Play / App Store & Sessiz Telemetri Hatırlatması (`IST-013`):** `privacy.html` (TR/EN/AR) içine *"Uygulama kalitesi ve sürüm takibi için kişisel bilgi içermeyen anonim teknik/sürüm verileri işlenir"* cümlesinin eklendiğinin doğrulanması (uygulama içlerinde opt-out/pop-up konulmadığı için mağaza Data Safety uyumu sağlar).

---
### İndirme Bağlantıları & Favicon Güncellemesi (25.11.2026 - 14:55)
- [x] **İndirme & Mağaza Kanalları:** Google Play ve Microsoft Store pasife alındı; `app.html`, `download.html`, `apps-data.js` ve statik uygulama sayfalarındaki kırık (404) linkler temizlenerek çalışan Hızlı CDN ve Google Drive linklerine bağlandı.
- [x] **Favicon Standardizasyonu:** Yeni `img/MSKLabsFavicon.png` (ve orijinal `img/MSKLabsBroIco.svg` yedeği) eklenerek 40 kamu HTML sayfasına uygulandı; `app.html` ve alt sayfalardaki eksik ikon sorunu giderildi.


## 30–31.12.2026 — 9 Dilli Canlı Yayın, Denetim ve Yandex YAN Tamamlandı
- **Worker yönlendirme düzeltmesi (`4dc4989`):** `src/index.ts` içinde eski TR-only yönlendirmeler kaldırıldı; `/` botlara tarafsız `200`, kullanıcılara `msk_lang` / `Accept-Language` (yoksa `/tr/`) ile `302`, 9 dil alt klasörü ve `index.html` dizin çözümlemesi aktif edildi.
- **TR Ramazan SEO temizliği (`f0a002e`):** `tr/ramazan/index.html` mükerrer eski `hreflang` satırları temizlendi ve `og:url` → `https://msklabs.org/tr/ramazan/` olarak güncellendi.
- **9 dil yayın denetimi (`55a7f51` — 157 dosya):**
  - 9 dil `app.html` dil menüsü (`.html.html` → `.html`), `date_counter`/`rekatsay`/`librarya` kılavuz linkleri (`.html` + `TR/EN/AR` eşleme ve `(EN)`/`(TR)` etiketi) düzeltildi (`BROKEN_LOCAL_REFS: 0`, `BAD_DIR: 0`, `SITEMAP: 360 / 0 eksik`).
  - 9 dil `ramazan/kitap/index.html` dosyalarına `canonical`, karşılıklı 9 `hreflang` ve `x-default` eklendi (`9 / 9`).
  - 8 yabancı dildeki 29'ar ortak Türkçe UI kalıntısı (`404.html`, `maintenance.html`, `cookies.html`, `contact.html` JSON-LD, `title="MSK Labs Ana Sayfa"`, `app.html`/`date_counter.html` uyarıları) çevrildi.
- **Yandex YAN & `ads.txt` (`81a0a64` — 21 dosya):**
  - `ads.txt` dosyasına Google AdSense `DIRECT` satırı korunarak Yandex'in 8 yetkili satırı (`yandex.com, 338966035, DIRECT` dahil) eklendi.
  - `assets/js/yandex-ads.js` (`min-height:90px`, `darkTheme`, 9 dilli `aria-label`, `msk_cookie_consent` / `msk_cookie_consent_updated` rıza kontrolü) ve `cookie-consent.js` + 18 `privacy.html`/`cookies.html` dosyası güncellendi.
- **Orta Yandex reklam yuvası (`016a75c` — 126 dosya):** 9 dil × 14 blog yazısının dikey ortasına (`</p>` sonrası, metin değiştirilmeden) `<div data-yandex-slot="middle"></div>` eklendi.
- **Dış / Panel Takibi (bekleyen):**
  - Yandex Partner panelindeki YAN anlaşma onayının (5 iş günü) tamamlanması ve istenirse `Aile filtresi`nin açılması.
  - Google Search Console, Yandex Webmaster ve Bing Webmaster'da `sitemap.xml` (360 URL) dizinleme durumunun kontrolü.

## 02.01.2027 - 03:35 — Ramazan Ajandası 9 Dil Ortak Yapı & SEO Senkronu
- `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027\mobilweb` altındaki 9 dil güncel HTML (gömülü `@font-face` + 52 `<section>`) ve 9 PDF, mevcut `MSKLabsWeb` arayüz mantığı (`RMZ-STANDALONE-V3`, `#rmzStandaloneChrome`, `rmz-st-btn`, `__rmzSetZoom`, `rmz-in-frame`) korunarak tüm `<lang>/ramazan/kitap/` dizinlerine entegre edildi.
- 9 `ramazan/kitap/index.html` dosyasına `canonical`, karşılıklı 9 `hreflang` + `x-default`, `meta description`, `robots`, `og:*`, `twitter:*` ve `Book` JSON-LD (`isAccessibleForFree: true`) eklendi; `sitemap.xml` `369 URL` olarak güncellendi (`+9` kitap URL).

## 02.01.2027 - 14:28 — DE ve TR Yeni Demo (`mobil/`) Canlı Test İçin Entegre Edildi
- `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027\mobil` altındaki `DE` ve `TR` HTML demoları (9 gömülü font, güncel CSS, 52 `<section>`, `fitArabic`/`fitText`/`layout(root)` gizli sayfa & `scale > 0` korumalı) mevcut araç çubuğu, `RMZ-STANDALONE-V3`, `3165` `data-field`, imsakiye/senkronizasyon ve SEO etiketleri korunarak `de/ramazan/kitap/index.html` ve `tr/ramazan/kitap/index.html` içine alındı. PDF'ler canlı onay sonrası güncellenecek.

## 02.01.2027 - 14:44 — TR ve DE Sayfa Altı Taşma Düzeltmesi (`layout(sheet)` & `refreshFonts`)
- `tr/ramazan/kitap/index.html` ve `de/ramazan/kitap/index.html` dosyalarında `show()` içinde `fitArabic(sheet)` yerine yeni `layout(sheet)` çağrısı yapıldı; font yüklemesi sonrası görünür sayfayı yeniden hesaplayan `refreshFonts()` (`document.fonts.ready` + `loadingdone`) eklendi. SEO, araç çubuğu, iframe ve `data-field` yapıları eksiksiz korundu.

## 02.01.2027 - 14:48 — 52 Sayfalık Ajandada İmsakiye Vakitlerinin Sıfırlanması Düzeltildi
- `ramazan/assets/ramazan-sync.js`: `restoreAgenda()` içine `if (key && key.indexOf('calendar.') === 0 && !has) continue;` koruması eklenerek otomatik doldurulan `calendar.*` vakit/konum alanlarının misafir/üye geri yükleme sırasında silinmesi engellendi.
- `ramazan/assets/imsakiye.js`: Kaydedilen şehir nesnesine `eidFitrTime` eklendi; 9 `<lang>/ramazan/index.html` ve `ramazan/index.html` dosyalarında `ramazan-sync.js?v=7` önbellek sürümü yükseltildi.

## 02.01.2027 - 15:05 — Kalan 7 Dil (`mobil/`) Entegre Edildi ve 468 Sayfa Chrome Denetimi Tamamlandı
- `ar, en, es, fr, id, ms, ru` dilleri `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027\mobil` altından gömülü fontlar (`ar/ru`: 12, diğerleri: 9), güncel CSS, 52 `<section>`, `layout(sheet)`, `refreshFonts()`, mevcut araç çubuğu/iframe/imsakiye katmanı ve tam SEO etiketleriyle `ramazan/kitap/index.html` içine alındı.
- Başsız Chrome (`468 sayfa`) denetimi: `0` JS hatası, `0` sayfa numarası (`footer`) binmesi; `AR/DE/ES/FR` `52/52` temiz, `EN #s33` (`1.9mm`), `ID/MS/RU #s40` (`1.0mm`), `TR #s33` (`0.9mm`) `main` altından hafif taşma (footer'a `4.6–5.5mm` boşluk var). 9/9 `ramazan/index.html`'de Yandex, AdSense, Analytics, `canonical`, `hreflang` doğrulandı.

## 02.01.2027 - 16:14 — 9 Dilli Yeni PDF'ler (52/52 Denetimli) Yerleştirildi & Eski `ramazan/kitap/` Temizlendi
- `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027\mobil` altındaki **9 PDF** (`AR, DE, EN, ES, FR, ID, MS, RU, TR` · `16.2–17.0 MB`) isim sırasıyla `52/52` sayfa görsel denetiminden geçirildi (0 taşma, 0 kesilme, 0 footer binmesi, 0 bozuk glif) ve `<lang>/ramazan/kitap/Ramadan_Journal_<LANG>.pdf` altına byte-for-byte yerleştirildi.
- Hiçbir aktif dosya tarafından referans verilmeyen eski `ramazan/kitap/{ar,en,tr}.html` dosyaları (`~6.7 MB`) ve klasörü temizlendi. *(Aktif ortak `ramazan/assets/*` ve `ramazan/data/*` korundu.)*

## Sıradaki Planlanan İşler (02.01.2027 - 18:58)
- [x] **R2 PDF Dağıtımı (`msklabs-media` — 02.01.2027 - 19:30):** 9 adet `Ramadan_Journal_<LANG>.pdf` (~140 MB, `application/pdf`, `Cache-Control: public, max-age=86400`) `https://media.msklabs.org/ramazan/2027/` altına yüklendi ve 9 `<lang>/ramazan/indir.html` sayfasına doğrudan **PDF İndir** butonları eklendi. *(Yedek PDF'ler kullanıcı tercihiyle şimdilik repoda tutuldu; canlı buton güncellemeleri için commit/push onayı bekleniyor.)*
- [ ] **Tüm Sayfalarda Paylaşım & Önizleme (OG) Çalışması ("9 Farklı Dilde" Vurgusu):** Tüm sayfalara ayrı ayrı düzgün paylaşım vurgusu ve arayüz çalışması yapılması; link paylaşıldığında alakasız/tuhaf önizleme çıkmaması için her dilde (`ar, de, en, es, fr, id, ms, ru, tr`) hem **metin yapısında** (`og:title`, `og:description`, `twitter:*`, paylaşım metni) hem **önizleme görsellerinde** (`og:image`, 1200×630) **"9 farklı dilde"** vurgusunun yer alması.

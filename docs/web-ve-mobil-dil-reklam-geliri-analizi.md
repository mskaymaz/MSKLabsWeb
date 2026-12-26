# IST-021: Web ve Mobil Platform Dil Sıralaması ve Reklam Geliri Analizi

## 1. Meta Bilgiler
- Tarih ve katılımcılar — 2026-12-26 · MSK Labs ekibi & AI istişare
- Durum — 🟡 İstişare Sürüyor / Açık
- Öncelik — Yüksek
- **Uygulama aşaması** — ⬜ Başlanmadı
- Son değerlendirme — 2026-12-26
- İlgili kayıtlar — `MSKLabsWeb` yerel istişare kaydı (`AGENTS.md` §5 ve §7 ile uyumlu)

## 2. Problem ve İhtiyaç Tanımı
- **Amaç:** `MSKLabsWeb` (web) ve mobil uygulamalar (dini, teknik, oyun vb.) için `TR / EN / AR` dışındaki hedef dilleri; **küresel kullanım, web/mobil davranışı, reklam geliri (AdSense/AdMob/Yandex RTB), SEO/ASO kolaylığı ve içerik uyumu** ölçütleriyle sıralamak.
- **Kapsam:** Web reklam vs mobil uygulama reklam gelir karşılaştırması, 20 dil web değerlemesi, 17 yeni dil önceliklendirme, 20 dil mobil uygulama değerlemesi ve kesinleşen Web yayın sırası.
- **Kapsam dışı:** Masaüstü (`D_*`) platforma özel ayrı dil/gelir araştırması (ayrı turda yapılacak), çeviri metin üretimi ve doğrudan kod değişikliği.

## 3. İncelenen Alternatifler ve Değerlendirmeler

### 3.1. Web vs Mobil Uygulama Reklam Geliri (2025–2026 Türkiye Ortalaması, USD)
- **Web (Page RPM):** Yandex RTB / AdSense genel-teknoloji TR ortalaması **`$0.60 – $1.50`** *(1 sayfa = 3 reklam bloğu: sol+sağ+alt)*.
- **Mobil Uygulama (eCPM):** AdMob / YAN TR ortalaması — Banner **`$0.07`**, Geçiş (Interstitial) **`$0.65`**, Ödüllü Video (Rewarded) **`$0.95`**.

| Gösterim / Sayfa | Web Sitesi ($0.60–$1.50) | Uygulama Banner ($0.07) | Uygulama Geçiş ($0.65) | Uygulama Ödüllü ($0.95) |
|---:|---:|---:|---:|---:|
| 10 | $0.006 – $0.015 | $0.0007 | $0.0065 | $0.0095 |
| 50 | $0.03 – $0.075 | $0.0035 | $0.033 | $0.048 |
| 500 | $0.30 – $0.75 | $0.035 | $0.33 | $0.48 |
| 1.000 | **$0.60 – $1.50** | **$0.07** | **$0.65** | **$0.95** |
| 5.000 | $3.00 – $7.50 | $0.35 | $3.25 | $4.75 |
| 10.000 | **$6.00 – $15.00** | **$0.70** | **$6.50** | **$9.50** |
| 50.000 | $30 – $75 | $3.50 | $32.50 | $47.50 |
| 100.000 | $60 – $150 | $7.00 | $65.00 | $95.00 |

- **Tier sınıflandırması:** Tier-1 (ABD, İngiltere, Almanya, Fransa, Kanada vb. — TR'nin ~4×–6× üstü) · Tier-2 (TR, Brezilya, Meksika, Polonya vb.) · Tier-3 (Hindistan, Pakistan, Endonezya, Bangladeş vb.).

### 3.2. Web Arayüzü İçin 20 Dil Değerleme Tablosu (`/400`)

| # | Dil | Konuşur | Yaygınlık | Web Payı | Reklam | İlgi/Uyum | **Toplam (/400)** | Yön / Alfabe | SEO Rekabet | Ağ Gücü |
|---:|---|---:|---:|---:|---:|---:|---:|:---:|:---:|:---:|
| 1 | **İngilizce (`EN`) ✅** | ~1.50 mr | 100 | 100 | 92 | 90 | **382** | LTR / Latin | Çok Yüksek | AdSense |
| 2 | **Fransızca (`FR`)** | ~310 mn | 72 | 78 | 76 | 80 | **306** | LTR / Latin | Yüksek | AdSense |
| 3 | **Almanca (`DE`)** | ~135 mn | 52 | 88 | 92 | 72 | **304** | LTR / Latin | Yüksek | AdSense |
| 4 | **İspanyolca (`ES`)** | ~561 mn | 85 | 86 | 64 | 62 | **297** | LTR / Latin | Yüksek | AdSense |
| 5 | **Arapça (`AR`) ✅** | ~335 mn | 74 | 42 | 64 | 98 | **278** | RTL / Arapça | Orta | AdSense |
| 6 | **Rusça (`RU`)** | ~255 mn | 66 | 80 | 50 | 68 | **264** | LTR / Kiril | Orta | İkisi (Yandex güçlü) |
| 7 | **Türkçe (`TR`) ✅** | ~90 mn | 42 | 72 | 52 | 95 | **261** | LTR / Latin | Orta | İkisi |
| 8 | Portekizce (`PT`) | ~265 mn | 68 | 74 | 54 | 58 | **254** | LTR / Latin | Orta-Yüksek | AdSense |
| 9 | Japonca (`JA`) | ~125 mn | 50 | 84 | 78 | 38 | **250** | LTR / CJK | Çok Yüksek | AdSense |
| 10 | Felemenkçe (`NL`) | ~25 mn | 24 | 80 | 86 | 56 | **246** | LTR / Latin | Orta | AdSense |
| 11 | İtalyanca (`IT`) | ~68 mn | 36 | 76 | 72 | 50 | **234** | LTR / Latin | Orta-Yüksek | AdSense |
| 12 | Endonezce (`ID`) | ~200 mn | 60 | 48 | 22 | 96 | **226** | LTR / Latin | Düşük-Orta | AdSense |
| 13 | Malayca (`MS`) | ~77 mn | 38 | 56 | 44 | 88 | **226** | LTR / Latin | Düşük | AdSense |
| 14 | Çince (`ZH`) | ~1.18 mr | 96 | 38 | 44 | 45 | **223** | LTR / CJK | Yüksek | Yerel/AdSense |
| 15 | Korece (`KO`) | ~82 mn | 40 | 72 | 68 | 36 | **216** | LTR / Hangul | Yüksek | AdSense |
| 16 | Lehçe (`PL`) | ~45 mn | 30 | 74 | 58 | 52 | **214** | LTR / Latin | Orta | AdSense |
| 17 | Hintçe (`HI`) | ~611 mn | 88 | 18 | 16 | 74 | **196** | LTR / Devanagari | Düşük | AdSense |
| 18 | Urduca (`UR`) | ~232 mn | 62 | 22 | 14 | 94 | **192** | RTL / Arapça | Düşük | AdSense |
| 19 | Farsça (`FA`) | ~110 mn | 46 | 48 | 12 | 86 | **192** | RTL / Arapça | Düşük | Yandex/Sınırlı |
| 20 | Bengalce (`BN`) | ~278 mn | 70 | 20 | 12 | 82 | **184** | LTR / Bengal | Düşük | AdSense |

### 3.3. Web Arayüzü İçin Sıralı 17 Yeni Dil (`Taban×2 + Bonus/200 = /1000`)

| Sıra | Dil | Kod | Taban (×2) | Bonus (/200) | **Puan (/1000)** | Ekleme Gerekçesi |
|---:|---|:---:|---:|---:|---:|---|
| 1 | Fransızca | `fr` | 612 | 148 | **760** | Fransa/Kanada Tier-1 geliri + Fas/Cezayir/Tunus yoğun Ramazan trafiği; LTR Latin. |
| 2 | Almanca | `de` | 608 | 142 | **750** | En yüksek Tier-1 birim gelir + Almanya/Avusturya/İsviçre büyük diaspora; LTR Latin. |
| 3 | İspanyolca | `es` | 594 | 126 | **720** | Webde #2 dil, ABD/İspanya geliri yüksek; teknik araç/blog tarafında dev pazar. |
| 4 | Rusça | `ru` | 528 | 152 | **680** | Mevcut Yandex RTB ağınızla en uyumlu dil + Orta Asya Müslüman trafiği; orta SEO. |
| 5 | Malayca | `ms` | 452 | 168 | **620** | Düşük SEO rekabeti, LTR Latin; Endonezceye göre 2× iyi RPM + yüksek dini uyum. |
| 6 | Endonezce | `id` | 452 | 158 | **610** | ~240M Müslüman nüfusla en büyük organik hacim; düşük RPM ama LTR ve düşük SEO. |
| 7 | Portekizce | `pt` | 508 | 97 | **605** | Brezilya büyük web/mobil hacmi; teknik araç/uygulama büyümesi için uygun, LTR. |
| 8 | Felemenkçe | `nl` | 492 | 103 | **595** | Tier-1 yüksek RPM + Hollanda/Belçika güçlü Türk/Müslüman diaspora; orta SEO. |
| 9 | Urduca | `ur` | 384 | 141 | **525** | `AR` sayesinde RTL altyapısı hazır; çok yüksek dini uyum ve düşük SEO. |
| 10 | İtalyanca | `it` | 468 | 47 | **515** | İyi web RPM ve LTR Latin; ancak İslami içerik uyumu sınırlı. |
| 11 | Lehçe | `pl` | 428 | 82 | **510** | AB orta RPM, LTR Latin ve orta SEO; teknik/genel araçlarda istikrarlı web trafiği. |
| 12 | Japonca | `ja` | 500 | 5 | **505** | Yüksek Tier-1 RPM ancak CJK font/çeviri yükü, çok yüksek SEO ve düşük dini uyum. |
| 13 | Çince | `zh` | 446 | 34 | **480** | Dev nüfus ama kapalı web ekosistemi, CJK bakım yükü ve sınırlı dış reklam erişimi. |
| 14 | Farsça | `fa` | 384 | 86 | **470** | `AR` RTL hazır, yüksek dini uyum ve düşük SEO; AdSense kısıtı/yaptırımı büyük eksi. |
| 15 | Korece | `ko` | 432 | 28 | **460** | İyi web RPM fakat Hangul bakım maliyeti, yüksek SEO ve düşük dini uyum. |
| 16 | Hintçe | `hi` | 392 | 58 | **450** | Çok büyük nüfus ama neredeyse tamamen mobil-only, Devanagari font yükü ve düşük RPM. |
| 17 | Bengalce | `bn` | 368 | 52 | **420** | Yüksek Müslüman nüfus ve düşük SEO; çok düşük RPM, mobil-only ve Bengal alfabe yükü. |

### 3.4. Mobil Uygulamalar İçin 20 Dil Değerleme Tablosu (`/400`)

| # | Dil | Konuşur | Mobil Hacim | Gelir (eCPM+IAP) | ASO Kolaylığı* | Genel Uyum | **Toplam (/400)** | Öne Çıkan Kategori | Mağaza / Platform Notu |
|---:|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | **İngilizce (`EN`) ✅** | ~1.50 mr | 100 | 96 | 20 | 98 | **314** | Karma (Tümü) | iOS + Android lider |
| 2 | İspanyolca (`ES`) | ~561 mn | 88 | 66 | 48 | 90 | **292** | Oyun / Teknik / Karma | LatAm Android + ABD iOS |
| 3 | Fransızca (`FR`) | ~310 mn | 74 | 78 | 52 | 86 | **290** | Karma (Dini+Teknik+Oyun) | FR/CA iOS + Afrika Android |
| 4 | Almanca (`DE`) | ~135 mn | 56 | 94 | 54 | 80 | **284** | Teknik / Oyun / IAP | Yüksek iOS + Android eCPM |
| 5 | Portekizce (`PT`) | ~265 mn | 76 | 56 | 62 | 84 | **278** | Oyun / Teknik | Brezilya dev Android pazarı |
| 6 | **Arapça (`AR`) ✅** | ~335 mn | 72 | 64 | 62 | 78 | **276** | Dini / Oyun / Karma | Körfez iOS + MENA Android |
| 7 | Rusça (`RU`) | ~255 mn | 66 | 50 | 68 | 82 | **266** | Teknik / Oyun / Dini | Android + RuStore + Yandex güçlü |
| 8 | Endonezce (`ID`) | ~200 mn | 82 | 26 | 76 | 80 | **264** | Dini / Oyun | Dev Android indirme hacmi |
| 9 | **Türkçe (`TR`) ✅** | ~90 mn | 58 | 52 | 64 | 88 | **262** | Karma (Dini+Teknik+Oyun) | Android ağırlıklı, yüksek etkileşim |
| 10 | Malayca (`MS`) | ~77 mn | 44 | 46 | 84 | 82 | **256** | Dini / Karma | Kolay ASO, dengeli Android+iOS |
| 11 | Japonca (`JA`) | ~125 mn | 62 | 95 | 24 | 70 | **251** | Oyun / IAP | Çok yüksek iOS & IAP |
| 12 | Korece (`KO`) | ~82 mn | 52 | 86 | 34 | 72 | **244** | Oyun / Teknik | Yüksek Android/iOS IAP |
| 13 | İtalyanca (`IT`) | ~68 mn | 44 | 72 | 58 | 68 | **242** | Teknik / Oyun | Dengeli AB pazarı |
| 14 | Felemenkçe (`NL`) | ~25 mn | 32 | 88 | 60 | 60 | **240** | Teknik / Karma | Çok yüksek Tier-1 eCPM + IAP |
| 15 | Hintçe (`HI`) | ~611 mn | 94 | 18 | 70 | 56 | **238** | Oyun / Dini / Video | Devasa Android hacmi, çok düşük eCPM |
| 16 | Lehçe (`PL`) | ~45 mn | 36 | 58 | 72 | 70 | **236** | Teknik / Oyun | Orta AB eCPM, kolay ASO |
| 17 | Urduca (`UR`, RTL) | ~232 mn | 64 | 16 | 82 | 68 | **230** | Dini / Video | `AR` RTL hazır, düşük eCPM |
| 18 | Bengalce (`BN`) | ~278 mn | 68 | 14 | 86 | 60 | **228** | Dini / Hafif Araç | Yüksek Android hacim, çok düşük eCPM |
| 19 | Çince (`ZH`) | ~1.18 mr | 96 | 52 | 28 | 50 | **226** | Oyun / Teknik | Google Play yok (yerel mağaza + iOS) |
| 20 | Farsça (`FA`, RTL) | ~110 mn | 48 | 14 | 88 | 64 | **214** | Dini / Araç | Play/AdMob kısıtlı (yerel mağaza) |

*\*`ASO Kolaylığı`: Yüksek puan = mağazada daha düşük rekabet.*

## 4. Alınan Karar ve Gerekçesi

### Kesinleşen Web Yayın Öncelik Kararı (`IST-020` ile uyumlu)

| Öncelik | Dil | Web yayın puanı /100 |
| ---: | --- | ---: |
| 1 | Fransızca (`fr`) | 71 |
| 2 | Almanca (`de`) | 68 |
| 3 | Endonezce (`id`) | 67 |
| 4 | Malayca (`ms`) | 64 |
| 5 | İspanyolca (`es`) | 62 |
| 6 | Urduca (`ur`) | 61 |
| 7 | Rusça (`ru`) | 60–80 |
| 8 | Felemenkçe (`nl`) | 56 |
| 9 | Portekizce (`pt`) | 51 |

- **Uygulama yaklaşımı:** Tüm siteyi tek seferde çevirmek yerine, önce yüksek dönüşümlü sayfalar (`/ramazan/`, `/apps/`) alt klasör mimarisiyle (`/fr/`, `/de/`, `/id/`…) açılıp gerçek trafik ve RPM verisi ölçülecektir.
### Kesinleşen Mobil Uygulama 11 Aday Dil Sıralaması (3 Model Ortak Analiz)

*Mevcut diller: **`tr`, `en`, `ar`**. **`hi` (Hintçe)** kullanıcı kararıyla elendi. Üç değerlendirme (GPT 6.3, Gemini, Google AI) `/100` ölçeğine dönüştürülüp eşit ağırlıkla birleştirilmiştir.*

| Sıra | Dil | Kod | GPT 6.3 | Gemini | Google AI | **Ortak (/100)** |
|---:|---|:---:|---:|---:|---:|---:|
| 1 | Almanca | `de` | 74 | 78 | 83 | **78,3** |
| 2 | Endonezce | `id` | 88 | 67,6 | 74 | **76,5** |
| 3 | Fransızca | `fr` | 69 | 78,4 | 77,5 | **75,0** |
| 4 | İspanyolca | `es` | 69 | 70,8 | 81 | **73,6** |
| 5 | Portekizce | `pt` | 73 | 65,2 | 77 | **71,7** |
| 6 | Rusça | `ru` | 70 | 68,4 | 72 | **70,1** |
| 7 | Felemenkçe | `nl` | — | 64,8 | 75 | **69,9** |
| 8 | Malayca | `ms` | 66 | 66,4 | 71 | **67,8** |
| 9 | Urduca | `ur` | 75 | 58,2 | 62 | **65,1** |
| 10 | Japonca | `ja` | 59 | 57,8 | 71,5 | **62,8** |
| 11 | Bengalce | `bn` | — | 52,0 | — | **60,0** *(GPT 6.3 özeti)* |

**Mühendislik değerlendirme notları:**
- **İlk 9 dil (`de`, `id`, `fr`, `es`, `pt`, `ru`, `nl`, `ms`, `ur`):** Dini, teknik, Office/PDF ve utility portföyü için dengeli ve tutarlıdır.
- **`nl` (Felemenkçe) metodoloji notu:** 3 yerine **2 model ortalamasıyla** (`69,9`) hesaplandığından puanı kısmen iyimserdir; Tier-1 geliriyle ilk 10'da kalmayı hak eder.
- **`ja` ve `bn` kullanım ayrımı (ikisi de listede, toplam 11 aday):**
  - **PDF / Office / Utility / DeskPilot ağırlıklı uygulamalarda:** **`ja` (Japonca)** IAP ve eCPM açısından önceliklidir.
  - **Dini uygulamalarda:** **`bn` (Bengalce)** hedef kitle ve dinî içerik uyumu açısından uygundur *(çok düşük eCPM + Bengal alfabe bakım yükü)*.

- **Açık konu:** Masaüstü (`D_*`) uygulamalar için ayrı platform/dil araştırması henüz yapılmadı.
- **Değişiklik günlüğü:**
  - `2026-12-26`: Web/mobil 20 dil analizi, 17 yeni dil `/1000` sıralaması, TR reklam gelir tablosu, 9 dilli Web yayın puanı (`/100`) ve 3-model ortak **11 aday mobil dil sıralaması** (`hi` elendi; `ja` + `bn` birlikte eklendi) kaydedildi (MSK Labs ekibi; gerçek RPM/trafik sapması halinde güncellenir).

## 5. Nerede Kaldık?
- **Web ilk adım:** `/ramazan/` ve `/apps/` sayfalarında `en` + `ar` ile birlikte ilk 3 aday (`fr`, `de`, `id`) için alt klasör yayın testini planlamak.
- **Mobil sonraki adım:** Yeni sohbette **masaüstü (`D_*`) platformlar** için aynı dil/gelir analizini yapmak.

## 6. Önemli Riskler ve Öğrenilen Dersler
- **Eşit ağırlık riski:** Yüksek nüfuslu ama düşük RPM'li dillerin (`hi`, `bn`, `ur`) reklam geliri beklentisi şişirilmemelidir; *hacim* ile *birim gelir* ayrı okunmalıdır.
- **Çok-ülkeli diller:** `en`, `ar`, `es`, `fr` hem Tier-1 hem Tier-3 ülkelerde konuşulduğundan gerçek gelir gelen trafiğin ülke dağılımına bağlıdır.
- **Ağ/yaptırım farkı:** `ru` ve Orta Asya için **Yandex RTB** avantajlıdır; `fa` (AdSense kısıtlı) ve `zh` (Google Play kapalı) için yerel kısıtlar dikkate alınmalıdır.
- **Bakım maliyeti:** Yeni dil eklemede CJK/Devanagari/Hangul yerine LTR Latin ve mevcut `ar` altyapısını kullanan RTL diller (`ur`) daha düşük bakım maliyeti üretir.

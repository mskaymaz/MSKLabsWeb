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

### 3.5. Mobil Uygulama: Finansal Sürdürülebilirlik ve Ücretli Uygulama Stratejisi (2026-12-26)

*Tekrar araştırma gerektirmemesi için 12 gündem maddesinin doğrulanmış verileri, tahmin/varsayım ayrımları ve mühendislik değerlendirmeleri aşağıda tek çatı altında toplanmıştır.*

#### 3.5.1. Yıllık Gerçek ve Muhtemel Giderler (USD, KDV/kur farkı hariç)

| Kalem | Tür | Yıllık | Kaynak / Durum |
| --- | --- | --- | --- |
| GPT + Gemini (`$40/ay`) | Sabit | `$480` | Kullanıcı beyanı |
| Claude Pro (`$20/ay`; yıllık `$200`) | Planlanan | `$200–$240` | Doğrulandı (`claude.com`) |
| Apple Developer Program | Sabit (iOS) | `$99` | Doğrulandı (`apple.com`) |
| Google Play (ayrı 2. hesap açılırsa) | Tek sefer | `$25` | Doğrulandı (`google.com`) |
| Domain / DNS / Cloudflare R2 / Sunucu | Altyapı | `$15–$100` | Tahmin (ücretsiz kota aşımı dahil) |
| **Toplam (Mac donanım hariç)** | **Baz → Tam** | **`$480` → `$794–$944`** | **Mac yoksa bulut CI `+$100–200/yıl` (tahmin)** |

- **Not:** Claude ve Apple eklenmeden bile yıllık **`$480`** sabit gider mevcuttur; Türkiye'de dijital aboneliklerde KDV/banka kur makası **+%10–20** ekler (tahmin).

#### 3.5.2. Platform Ücret, Komisyon ve Gizli Maliyetler (Doğrulandı: 2026)

| Platform | Üyelik Ücreti | Komisyon (Küçük Geliştirici) | Gizli / Kritik Maliyet |
| --- | --- | --- | --- |
| Google Play | `$25` (tek sefer) | **%15** (ilk `$1M`, manuel başvuru şartlı; 2026 US/UK/EEA'da %10 servis + %5 ödeme) | Yeni bireysel hesapta kapalı test/onay yükü, KDV sonrası pay |
| Apple App Store | `$99/yıl` | **%15** (Small Business Program, `$1M` altı, manuel başvuru şartlı) | Her yıl sabit `$99` + Mac/CI build ihtiyacı |
| Microsoft Store | `$0` (bireysel ve şirket ücretsiz) | **%15** uygulama / %12 oyun (**%0** kendi ödemenle) | Düşük mobil/keşif trafiği, masaüstü odaklı |
| Huawei AppGallery | `$0` | %30 (teşvikle %10–15) | Sınırlı cihaz tabanı, HMS uyum maliyeti |
| Lemon Squeezy / Paddle (MoR) | `$0` | **%5 + `$0,50`** (+%1,5 yurt dışı kart, +%0,5 abonelik) | **`$0,50–$1` fiyatta sabit kesinti geliri sıfırlar** |
| Gumroad | `$0` | %10 sabit | Ödeme altyapısı kesintileri eklenebilir |

- **Kritik uyarı:** `$0,50` sabit kesintili web MoR sistemleri sembolik fiyatlandırmada çalışmaz. Mağazalarda KDV/vergi payı komisyondan önce düşer; döviz kur makası, ödeme eşiği ve iade kesintileri net geliri ayrıca aşındırır.

#### 3.5.3. Android vs iOS Kullanıcı Harcama ve Ücretli Uygulama Alışkanlıkları

*Önemli metodoloji kuralı: Toplam tüketici harcaması (**IAP + abonelik + peşin**) ile **peşin ücretli uygulama indirme** oranları birbirine karıştırılmamıştır.*

| Metrik | Google Play (Android) | Apple App Store (iOS) | Kapsam / Kaynak |
| --- | --- | --- | --- |
| Toplam indirme payı (~150B global) | **~%73–75** | **~%25–27** | Tüm uygulamalar (Sensor Tower / data.ai) |
| Toplam tüketici harcaması (`$167B` global)* | **~%30–35** | **~%65–70** | **IAP + abonelik + peşin** (Sensor Tower) |
| Peşin ücretli uygulama oranı (katalog) | **~%3** (ücretsiz ~%97) | **~%5** (ücretsiz ~%95) | Katalog dağılımı (42matters) |
| Peşin satışın toplam gelirdeki payı | Çok düşük (tek hane, <%2–5) | Düşük (tek hane, <%2–5) | Genel sektör eğilimi; ana gelir IAP/abonelik |

- **Çıkarım:** iOS'un "~2× daha fazla kazandırması" ağırlıkla **abonelik ve IAP** kaynaklıdır. "İndirirken para öde" (peşin ücretli) modeli her iki mağazada da marjinalleşmiştir.

#### 3.5.4. Ödeme Modellerinin Karşılaştırması ve IAP Tanımı

- **IAP (In-App Purchase / Uygulama İçi Satın Alma):** Kullanıcının uygulamayı ücretsiz indirip içeride dijital özellik/ürün için mağaza üzerinden ödeme yapmasıdır:
  1. *Tek seferlik (Non-consumable):* Bir kez alınır, ömür boyu açılır (ör. filigransız PDF dışa aktarma, reklamsız Pro kilit).
  2. *Tüketilebilir (Consumable):* Kullanıldıkça biter, tekrar alınır (ör. AI özet kredisi, destek/bahşiş).
  3. *Abonelik (Subscription):* Aylık/yıllık otomatik yenilenir (ör. bulut senkronizasyon, düzenli AI maliyeti).

| Model | Dönüşüm / Erişim | Gelir Öngörülebilirliği | Kullanıcı Tepkisi | MSK Labs Uygunluğu |
| --- | --- | --- | --- | --- |
| Peşin ücretli | Çok düşük (deneme yok) | Düşük (tek sefer) | Yüksek duvar, iade/korsan APK riski | **Zayıf** (ücretsiz alternatif çok) |
| Tek seferlik IAP (Lifetime) | Orta (önce ücretsiz dene) | Düşük–Orta | Düşük (en sevilen) | **Güçlü** (Office/PDF araçları) |
| Tüketilebilir IAP / Destek | Çok düşük (%0,5–2) | Düzensiz | Çok olumlu | **Tamamlayıcı** ("kahve/destek") |
| Abonelik | Düşük–Orta | **Yüksek (tekrarlayan)** | Yüksek ("abonelik yorgunluğu") | **Yalnızca sunucu/AI maliyetli araçta** |

#### 3.5.5. Ülke, Dil ve Kategoriye Göre Satın Alma Eğilimleri (Adapty / RevenueCat)

| Segment | Satın Alma / ARPU | Fiyat Duyarlılığı | Öne Çıkan Dinamik |
| --- | --- | --- | --- |
| ABD / UK / Almanya / BAE | **Yüksek** | Düşük | BAE'de bazı kategorilerde ABD üstü LTV ve düşük iade |
| Suudi Arabistan (Körfez) | **Orta–Yüksek** | Orta | ABD paritesine yakın fiyatlandırma potansiyeli |
| Türkiye | **Düşük** (hacim yüksek) | Çok yüksek | Yerel/düşük fiyat olmadan dönüşüm zayıf |
| Office / PDF / Utilities | **Yüksek** | Düşük–Orta | Somut iş çözer; Utilities'de indirim oranı yalnızca ~%1,2 |
| İslami Uygulamalar | **Çok düşük** (tahmin) | Çok yüksek | "Ücretsiz olmalı" beklentisi ve etik tepki riski |

- **Dönüşüm benchmarkı (RevenueCat):** Freemium medyan dönüşüm **~%2,1**, hard paywall **~%10,7–12,1** (35. gün). Satın alma/deneme kararının **%50–80'i ilk gün (Day 0)** verilir. Üretkenlik uygulamalarında aylık (~%38) ve yıllık (~%43) planlar baskındır; araçlarda (Utilities) haftalık (%36) ve yıllık (%39) dengelidir.
- **Dil gerçeği:** Yalnızca Türkçe (`TR`) odağıyla yüksek gelir hedefleri çok zorlaşır; ödeme gücü İngilizce (global) ve Arapça (Körfez) pazarındadır.

#### 3.5.6. Ücretsiz/Ücretli Kalite Algısı ve Fiyat Psikolojisi

| Fiyat Bandı | Algılanan Kalite | Satın Alma Sürtünmesi | Risk / Eleştirel Gerçek |
| --- | --- | --- | --- |
| Ücretsiz (`$0`) | Nötr (yorum/UI belirler) | Sıfır | "Sıfır fiyat etkisi" ile indirme hacmi patlar |
| **3–5 TL / `$0,50–$1`** | **En düşük ("ucuz/acemi")** | Yüksek (kart girme eşiği) | **İki dünyanın da kötüsü:** ne kitle gelir ne ciddiyet |
| `$2,99–$4,99` (yerel dengeli) | Orta / "Ciddi araç" | Orta (makul) | Güven ve net gelir dengesi en sağlıklı bant |
| `$9,99+` (Pro / Tek sefer) | Yüksek / "Profesyonel" | Yüksek (deneme şart) | Peşin değil, ücretsiz dene → Pro aç şeklinde çalışır |

- **Kritik çelişki:** Asıl psikolojik eşik **0 TL'den 1 kuruşa geçmektir** (kart doğrulama/güven duvarı). `$0,50` ile `$2,99` arasındaki dönüşüm farkı çoğu zaman sanılandan küçüktür (tahmin). Kullanıcı kaliteyi fiyattan önce **ekran görüntüsü, sade UI, reklamsızlık, puan/yorum ve geliştirici güveninden** okur.

#### 3.5.7. Mağaza Politikaları: Farklı Marka/Hesapla Benzer Uygulama Riski (Doğrulandı)

| Platform / Kural | İhlal Kriteri | Yaptırım / Risk |
| --- | --- | --- |
| Google Play — *Repetitive Content* | Benzer kod, arayüz ve işlevin farklı isim/tasarımla yüklenmesi | Uygulama kaldırma + **tekrarda hesap kapatma** |
| Google Play — *Associated Accounts* | Aynı kimlik, kart, IP, cihaz veya imza anahtarıyla 2. hesap bağı | **Zincirleme ban:** MSK Labs ana hesabı da kapanır |
| Apple — *Guideline 4.3(a) Spam* | Aynı/yeniden paketlenmiş binary veya çoklu marka klonu | Doğrudan ret, tekrarında hesap incelemesi |
| Apple — *Guideline 4.3(b)* | Doymuş kategoride özgün değer üretmeyen benzer araç | Mağazaya kabul edilmeme |

- **Net mühendislik uyarısı:** Mevcut ücretsiz uygulamayı isim/tasarım değiştirip ayrı hesapta ücretli yayınlamak **en yüksek riskli** senaryodur; tüm geliştirici kimliğini riske atar. Güvenli yol: tek uygulama içinde **Pro/IAP** sunmak veya kod tabanı, iş akışı ve özelliği gerçekten farklı yeni bir ürün geliştirmektir.

#### 3.5.8. Web ve Mobil Reklam Gelirleriyle Gider Karşılanabilirliği

| Kanal / Bölge | Tipik RPM / eCPM | `$480/yıl` (Mevcut) İçin | `$900/yıl` (Tam Plan) İçin | Kaynak / Durum |
| --- | --- | --- | --- | --- |
| Web (TR, AdSense baz) | `$0,40–$1,50` (baz `$0,80`) | ~50.000/ay (600B/yıl) | ~94.000/ay (1,13M/yıl) | Tahmin + TR piyasa |
| Web (TR, Yandex YAN) | Çoğu zaman AdSense ≤ | ~50–100B+/ay | ~100–190B+/ay | Tahmin (daha dar havuz) |
| Mobil Banner (TR Android) | `$0,15–$0,35` (baz `$0,25`) | ~160B/ay (1,92M/yıl) | ~300B/ay (3,6M/yıl) | AdMob benchmark |
| Mobil Banner (ABD iOS) | `$0,70–$1,20+` (baz `$0,95`) | ~42B/ay (505B/yıl) | ~79B/ay (947B/yıl) | AdMob benchmark |

- **Eleştirel gerçek:** Yalnızca TR web/Yandex trafiğiyle `$480–$900/yıl` çıkarmak ciddi ve sürekli SEO trafiği ister; teknoloji/araç kullanıcılarında reklam engelleyici oranı bu rakamı daha da aşağı çeker.

#### 3.5.9. Satış Adedi ve Fiyat Bazlı Net Gelir Tablosu (USD, %15 komisyon sonrası %85 net)

| Fiyat (Brüt) | 10 | 50 | 100 | 500 | 1.000 | 5.000 | 10.000 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **`$0,10` (~4–5 TL)** | `$0,85` | `$4,25` | `$8,50` | `$42,50` | `$85` | `$425` | `$850` |
| **`$0,50`** | `$4,25` | `$21,25` | `$42,50` | `$212,50` | `$425` | `$2.125` | `$4.250` |
| **`$1,00`** | `$8,50` | `$42,50` | `$85` | `$425` | `$850` | `$4.250` | `$8.500` |
| **`$2,99`** | `$25` | `$127` | `$254` | `$1.271` | `$2.542` | `$12.708` | `$25.415` |
| **`$4,99`** | `$42` | `$212` | `$424` | `$2.121` | `$4.242` | `$21.208` | `$42.415` |

- **Vergi uyarısı:** Tablo **KDV/gelir vergisi/iade öncesi** mağaza netidir; KDV dahil yerel fiyatlamada ve TR vergisiyle ele geçen tutar ~%20–30 daha düşük olabilir (varsayım). 3–5 TL (`$0,10`) fiyatında **yıllık 5.650 satış** bile sadece `$480`'i karşılar; `$2,99`'da **189 satış** aynı noktaya ulaşır.

#### 3.5.10. Yıllık Net Hedef İçin Gerekli Satış / Reklam Gösterimi (%15 komisyon sonrası)

| Yıllık Hedef | `$0,50` Satış | `$1,00` Satış | `$2,99` Satış | `$4,99` Satış | TR Web (`$0,80` RPM) | TR Banner (`$0,25` eCPM) |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| **`$500`** | 1.177 | 589 | 197 | 118 | 625B (52B/ay) | 2,0M (167B/ay) |
| **`$750`** | 1.765 | 883 | 296 | 177 | 938B (78B/ay) | 3,0M (250B/ay) |
| **`$1.000`** | 2.353 | 1.177 | 394 | 236 | 1,25M (104B/ay) | 4,0M (333B/ay) |
| **`$1.500`** | 3.530 | 1.765 | 591 | 354 | 1,88M (156B/ay) | 6,0M (500B/ay) |
| **`$2.000`** | 4.706 | 2.353 | 787 | 472 | 2,50M (208B/ay) | 8,0M (667B/ay) |

- **Kıyas:** `$1.000/yıl` için TR web'de ~104B/ay sayfa görüntüleme veya 1.177 adet `$1` satış gerekir; `$4,99`'da ise günde 1'den az (**0,65 satış/gün**, %2 dönüşümde ~11.800 indirme/yıl) yeterlidir.

#### 3.5.11. Ücretsiz Felsefeyi Koruyan Alternatif Modeller

| Model | Felsefeye Uyum | Gerçekçi Gelir | Avantaj / Dezavantaj |
| --- | --- | --- | --- |
| **Açık Çekirdek (Freemium Pro)** | **Yüksek** | **En güçlü** | Temel iş %100 ücretsiz; toplu PDF/otomasyon tek seferlik IAP |
| **Gönüllü Destek / Sponsor** | Çok yüksek | Düşük (ek katkı) | Tek başına `$500–1.000` sabit gideri nadiren karşılar |
| **B2B / Kurumsal Lisans** | **Çok yüksek** | **Yüksek (az müşteri)** | Masaüstü Office/PDF araçlarında 2–5 firma bile `$500–1.500` verir |
| **BYOK (Kendi API Anahtarını Gir)** | Yüksek | Doğrudan tasarruf | AI kullanan araçlarda sunucu/token maliyetini sıfırlar |
| **Satış Ortaklığı / Rehber Web** | Orta | Orta | İlgili yazılım/donanım incelemelerinde reklamdan yüksek getirir |

#### 3.5.12. Riskler ve Gerekçeli Nihai Strateji Özeti

| Strateji | Risk | Beklenen Sürdürülebilirlik | Karar |
| --- | --- | --- | --- |
| Ayrı hesap/marka + klon ücretli | **Çok yüksek** (zincirleme hesap banı) | Düşük (çift bakım + zayıf dönüşüm) | **Önerilmiyor** |
| Yalnızca TR web/Yandex reklamı | Orta (düşük RPM, adblock) | Yavaş (yüksek trafik şartı) | **Tek başına yetersiz** |
| 3–5 TL / `$0,50` sembolik fiyat | Yüksek (algı + sürümden düşme) | Çok düşük (binlerce satış şart) | **Önerilmiyor** |
| **Tek marka + Hibrit (Ücretsiz + Pro IAP)** | **Düşük** (politika uyumlu) | **En gerçekçi (`$500–1.500/yıl`)** | **Önerilen ana yol** |

- **Önerilen 4 adım:** (1) İslami uygulamaları tamamen ücretsiz ve reklamsız tut. (2) Office/PDF/masaüstü araçlarında temel işi ücretsiz bırakıp ileri özellikleri **tek seferlik `$2,99–$4,99` IAP** ile aç (ayrı hesap yok). (3) Yeni gelir gelmeden Claude + Apple (`$99/yıl`) sabit giderini artırma. (4) Satın alma gücü için bu ücretli araçlara `EN`/`AR` desteği ekle.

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

- **Açık konu:** (1) Masaüstü (`D_*`) uygulamalar için ayrı platform/dil araştırması henüz yapılmadı. (2) Finansal sürdürülebilirlik istişaresinde önerilen 3 ek madde (**TR vergi/tahsilat**, **çift marka bakım/zaman maliyeti**, **İslami içerik etik/itibar riski**) ilerleyen turda incelenebilir.
- **Değişiklik günlüğü:**
  - `2026-12-26`: Web/mobil 20 dil analizi, 17 yeni dil `/1000` sıralaması, TR reklam gelir tablosu, 9 dilli Web yayın puanı (`/100`) ve 3-model ortak **11 aday mobil dil sıralaması** (`hi` elendi; `ja` + `bn` birlikte eklendi) kaydedildi (MSK Labs ekibi; gerçek RPM/trafik sapması halinde güncellenir).
  - `2026-12-26 (17:08)`: **§3.5 Mobil Uygulama Finansal Sürdürülebilirlik ve Ücretli Uygulama Stratejisi** (12 gündem maddesi: giderler, komisyonlar, Android/iOS ayrımı, IAP modelleri, fiyat psikolojisi, mağaza politikaları, gelir/hedef tabloları ve nihai öneri) eksiksiz eklendi.

## 5. Nerede Kaldık?
- **Web ilk adım:** `/ramazan/` ve `/apps/` sayfalarında `en` + `ar` ile birlikte ilk 3 aday (`fr`, `de`, `id`) için alt klasör yayın testini planlamak.
- **Mobil sonraki adım:** (1) İstenirse ek 3 finansal maddeyi (vergi/tahsilat, bakım maliyeti, etik/itibar) tamamlamak. (2) Yeni sohbette **masaüstü (`D_*`) platformlar** için aynı dil/gelir analizini yapmak.

## 6. Önemli Riskler ve Öğrenilen Dersler
- **Eşit ağırlık riski:** Yüksek nüfuslu ama düşük RPM'li dillerin (`hi`, `bn`, `ur`) reklam geliri beklentisi şişirilmemelidir; *hacim* ile *birim gelir* ayrı okunmalıdır.
- **Çok-ülkeli diller:** `en`, `ar`, `es`, `fr` hem Tier-1 hem Tier-3 ülkelerde konuşulduğundan gerçek gelir gelen trafiğin ülke dağılımına bağlıdır.
- **Ağ/yaptırım farkı:** `ru` ve Orta Asya için **Yandex RTB** avantajlıdır; `fa` (AdSense kısıtlı) ve `zh` (Google Play kapalı) için yerel kısıtlar dikkate alınmalıdır.
- **Bakım maliyeti:** Yeni dil eklemede CJK/Devanagari/Hangul yerine LTR Latin ve mevcut `ar` altyapısını kullanan RTL diller (`ur`) daha düşük bakım maliyeti üretir.

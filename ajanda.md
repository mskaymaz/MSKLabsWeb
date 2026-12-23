# Ramazan Ajandası — Web Entegrasyon Özeti ve Görev Planı (`ajanda.md`)

> **Kaynak:** `D:\Code\mskaymaz\UcAylar` reposu (`docs/web/{GEMINI,TEKNIK,KABUL}.md`, `docs/istisare/Ramazan_Ajandasi.md`, `DEVIR_NOTLARI.md`, `CORE.md`, `STATE.md`, `tasks.md`).  
> **Oluşturulma:** 23.12.2026  
> **Kapsam Notu:** Bu belge yalnızca **web arayüzü ve `www.msklabs.org` entegrasyonu** için gereken tüm kararları, teknik sözleşmeleri, kabul ölçütlerini ve adım adım uygulama planını tek yerde toplar. Konya nüshası ve Atlas Kırtasiye PDF baskıları web görevinin dışındadır.  
> **Devam Eden Not (23.12.2026 - 17:33):** Üst panel kısmı düzeltmeye devam edecek. Düzeltilecekler: **paylaşma yapıları yukarı alınacak**; **il/ilçe seçme yapıları da uygun yere (modal/üst katman) taşınacak**; yerel `wrangler dev` (`8787`) + D1 `0016` testi yapılacak.

---

## 1. Üst Menü, Rotalar ve Bayram Sonrası Planı
- **Menü Konumu:** Üst navigasyonda **Ana Sayfa** ile **Blog** arasında **`RAMAZAN AJANDASI`** (`Ramazan Ajandası`) bağlantısı.
- **Dört Alt Sekme (Gerçek `<a href>` bağlantıları):**
  1. **İmsakiye** — Üyeliksiz ülke/il/ilçe seçimi, önizleme, A4/A5 tek çizelge yazdırma ve PDF kaydetme.
  2. **Online Ramazan Ajandası** — Boş 52 sayfalık ajandanın giriş zorlamadan açıldığı, sayfa çevrilebilen ve geçici işaret/not alınabilen okuyucu.
  3. **Ajanda İndir** — Her dilde ana A4 PDF ve tek dosya HTML indirme (misafir 3. sayfayı önizleyip yazdırabilir).
  4. **Nasıl Kullanılır** — Misafir vs üye farkı, kurtarma kodu, kalıcı oturum, çıkış, bekleyen eşitleme, veri indirme, gerçek boyutta baskı/yapıştırma adımları.
- **URL Politikası:** Önerilen kısa yollar `/ramazan` ve `/imsakiye` canlı varsayılmaz; gerçek menüden itibaren doğrulanıp kurulur.
- **Bayram Sonrası (2027):** Ramazan Bayramı'na (9 Mart 2027) kadar tam yapı aktif kalır; bayramdan sonra menüden kaldırılır **veya** `Namaz Vakitleri` adıyla yalnızca vakit yayınlayan sade yapıya indirgenir.

---

## 2. Çoklu Dil (`TR`, `EN`, `AR`) ve RTL Mimarisi
- **Sıra:** Önce hazır olan **`TR`** yapısı web'e entegre edilir; **`EN`** ve **`AR`** sürümleri kaynak/anlam denetiminden geçip hazır oldukça `UcAylar` reposundan alınır. Denetlenmemiş çeviri yayına hazır sayılmaz.
- **Bayrak/Ülke Kodu Yasağı:** Dil seçicide yalnızca düz **`TR`**, **`EN`**, **`AR`** kullanılır. Dil değişimi mümkünse açık sayfayı korur.
- **Yön ve BiDi Kuralları:**
  - `TR` / `EN`: LTR; ileri hareket sağa basma veya sola kaydırma.
  - `AR`: Arayüz ve kitap tamamen **RTL**; ilk iç sayfa sağda, ileri hareket sola basma veya sağa kaydırma, oklar/sürükleme tersine döner.
  - Latin dillerdeki Arapça ayetler kendi içinde RTL kalır; sûre no, saat, URL ve yönsüz kodlarda çift yönlü düzen korunur.
- **Hediye Satırı (Son Karar — 23.12.2026):**
  - **TR / EN / AR web + web baskıları:** Hediye yalnızca **`www.msklabs.org`** ekibine atfedilir (`"Bu Ajanda **www.msklabs.org** ekibinin mübarek **Üç Aylar** hediyesidir."`). Önceki `KDK/MAK/HTK` kısaltmaları ve avatarlar **kaldırıldı**; hiçbir web sayfasına avatar/kısaltma eklenmez.
- **Dil Seçici Hassasiyeti:** Bayrak/ülke kodu kullanılmaz; `TR` | `EN` | **`/img/ElArabiye.svg`** (koyu temada otomatik invert) kullanılır.
- **Açık/Koyu Tema & Sosyal Paylaşım:** `/ramazan/` kabuğu `data-theme="dark"` uyumludur (baskı çizelgesi beyaz kâğıt zeminlidir); `og:*`/`twitter:*` meta ve kişisel veri içermeyen paylaşım çubuğu (WhatsApp, X, Telegram, link kopyalama, Web Share API) eklidir.

---

## 3. Tek Kaynak Dosya ve 52 Sayfalık Kitap Yapısı
- **Tek Başlangıç HTML'si:** `D:\Code\mskaymaz\UcAylar\docs\ajanda\2027\Ramazan_Ajandası_web.html` *(dosya adındaki **"ı"** noktasızdır; ~1.86 MB)*.
- **Yeniden Üretim Komutu (gerekirse):** `UcAylar` içinde `python -X utf8 -B tools/ajanda/build_web.py`.
- **Statik HTML Zorunluluğu:**
  - Her dilde 52 ayrı `<section>` (`#s1`…`#s52`), tüm metin, tablo, seçenek, kutu, etiket ve not alanları **ilk HTML yanıtında** bulunur.
  - JS ile `fetch` sonrası sayfa kurma, şablon çoğaltma, `innerHTML`, belgeye sonradan metin/kontrol/menü öğesi ekleme **yasaktır**.
  - JS kapalıyken metin ve baskı erişilebilir kalır; JS yalnızca geçiş, ölçüm, mevcut denetimlerin durumu, yerel girdi ve eşitlemeyi yönetir.

| Sayfa | İçerik ve Davranış |
|---|---|
| `1–2` | Ön kapak, ad, niyet ve hazırlık. Kişisel bilgi ortak HTML'ye yazılmaz. |
| `3` | İmsakiye (`section#s3.times`). İlk açılışta konum, yıl, kaynak ve vakitler **boştur**; 2027 şablonu **29 satırdır**. Konum yalnız `#s3` bölümüne uygulanır. |
| `4–8` | Aylık takip, hatim/ezber (iki ayrı 9 satırlık tablo; sol sonda İhlâs, sağda Felak-Nâs + 7 boşluk, tek satır sûre önerisi), sabah/akşam, dualar, 60 hedef. Aylık ve günlük **18 ibadet** aynı gün/maddeyle eşleşir. |
| `9–28` | Ramazan `1–20.` gün (1. gün = sayfa 9, 20. gün = sayfa 28). |
| `29` | **Kadir Gecesi** (gün no ile sayfa no karıştırılmaz). |
| `30–39` | Ramazan `21–30.` gün (21. gün = sayfa 30). 2027 Türkiye imsakiyesi 29 gündür; 30. gün şablonu kitapta kalır ama **bayram saati atanmaz**. |
| `40–42` | Değerlendirme, Bayram, Şevval. |
| `43–51`, `52` | 56 kaynak kaydı (ek bağlantıları ve dönüşler korunur), arka kapak. |

### Kitap Gezinme & Baskı Kuralları
- **Düzen:** Masaüstünde karşılıklı `1, 2–3, 4–5, …, 50–51, 52`; mobilde tek `1…52`. Dikey sayfa yığını yok.
- **Etkileşim:** Etkin olmayan sayfalar odak ve erişilebilirlik ağacından çıkarılır. Form alanlarında ok tuşları metni düzenler; seçim/yakınlaştırma/link/avatar dokunuşu sayfa çevirmez. `prefers-reduced-motion` animasyonu kaldırır.
- **Form Alanları:** Çizgi/kutu olan tüm kişisel alanlar HTML üretiminde erişilebilir form denetimine çevrilir. Kayıt anahtarı çeviride değişmeyen sabit kimliklerdir (`day.01.worship.fajr`, `day.01.note.01`, `memorization.09.meal` vb.).
- **3. Sayfa Görsel Standardı:**
  - Üstte 3 yuvarlatılmış kutu: `Şehir / İlçe`, `Yıl`, `İmsakiye Kaynağı`.
  - Sütunlar: `Günler, Tarih, İmsak, Güneş, Öğle, İkindi, İftar, Yatsı`.
  - Satır çerçeve renk döngüsü (kesintisiz yuvarlatılmış): pembe `#dfa0af` → yeşil `#90c6a5` → mor `#bda6db` → mavi `#92bddb`.
  - Yalnızca **İmsak** ve **İftar** hücrelerinin zemini `%18` çerçeve rengi + `%82` beyazdır; diğerleri şeffaftır.
  - Alt metin: *"Ramazan bu yıl 29 gündür."* (seçilen takvime göre değişir) + yolculuk uyarısı + tıklanabilir site yönlendirmesi (*"www.msklabs.org adresindeki Ramazan Ajandası bölümünden il ve ilçenizi seçerek imsakiyenizi hazırlayabilir, indirebilir veya yazdırabilirsiniz."*).
- **Baskı CSS:** `nav`, hesap ve eylem çubukları gizlenir; tüm sayfalar doğal sırayla gösterilir. A4 `210 × 297 mm`, ölçek `%100`, kenar boşluğu `0`. Bağımsız çizelge A4 `.calendar` ölçüsündedir; A5 `148 × 210 mm` orantılı küçültülür. Kesim çizgileri veri alanı dışındadır. PDF çıktısı tarayıcı baskı penceresinden alınır.

---

## 4. Onaylı TR Avatarları (`KDK`, `MAK`, `HTK`)
- **Kaynaklar:** `D:\Code\mskaymaz\UcAylar\docs\web\avatarlar\` altında (`KDK.png`, `MAK.png`, `HTK.png`). Büyük/küçük harf birebir korunur.
- **Kural:** Derlemede küçük web kopyalarına çevrilir; her sayfaya gömülmez, 3 ortak dosyaya bağlanır. Orijinal vesikalıklar yayın paketine **konmaz**.
- **Eşleşme:** HTML'deki `data-person` değerleriyle birebir eşleşir (`KDK`, `MAK`, `HTK`). Her çizim bağımsız güncellenebilir.
- **Etkileşim:** Kısaltmalar metin görünümlü, odaklanabilir düğmedir. Hover, klavye odağı veya dokunuşta yalnız ilgili portre ismin üstünde açılır (yerleşim oynamaz, kenarda kırpılmaz). Başka isme geçiş, `blur`/alan çıkışı, ikinci dokunuş, dış dokunuş, `Escape` ve sayfa çevirme kapatır. Baskı ve PDF'de çizim/düğme gizlenir, sadece yazı kalır.

---

## 5. Vakit Verisi ve Önbellek Zinciri (`R2`)
- **Kaynak URL:** `https://media.msklabs.org/prayer/{year}/cities/{cityId}.json` (Diyanet yerleşim kimliği kullanılır; örn. Konya Merkez = `9676`).
- **Yanıt Şeması:** `id`, `year`, `days` (ISO tarih, İmsak, Güneş, Öğle, İkindi, Akşam/İftar, Yatsı — yerel saat; ziyaretçi cihaz saat dilimine çevrilmez).
- **Üç Kademeli Arama:**
  1. **Tarayıcı (`Cache Storage` / `IndexedDB`):** Yerleşim kimliği + Ramazan yılı + veri sürümü eşleşirse ağ isteği atılmaz. Dil değişiminde vakit yeniden çekilmez.
  2. **Ortak Sunucu Kaydı:** Yerelde yoksa herkese açık imsakiye ucuna sorulur. Eşzamanlı üretim tekilleştirilir, doğrulanmış 29/30 gün ortak kaydedilir. Hatalı/eksik yanıt saklanmaz; kota hatasında döngüye girilmez.
  3. **R2'den Talep Üzerine Üretim:** İzinli konum dizininden doğrulanan gerçek konum için ilgili yıl (gerekirse ikinci takvim yılı) çekilir, yerel Ramazan tarih aralığıyla sınırlandırılır, bayram eklenmez. Tüm konumlar peşinen üretilmez.
- **Doğrulama:** Eksik, yinelenen, sıra dışı tarih, hatalı saat, yanlış yıl veya yakın şehir sessizce ikame edilmez. Yerel referans dizinler `M_HaydiNamaza` reposundadır (`assets/data/prayer/diyanet/2027/index.json`, `assets/data/qibla/locations.latest.json`).
- **Açık Kaynak Farkı (Bilgi):** 23.12.2026 kontrolünde Konya `9676` için Diyanet web tablosu ile R2 arasında 2 fark görüldü (13 Şubat ikindi `16.05`/`16.06`, 1 Mart öğle `13.08`/`13.07`); dağıtım öncesi kaynak sorumlusuyla netleştirilecek.

---

## 6. İsteğe Bağlı Üyelik, Gizlilik ve Ücretsiz Kota (`0 USD`)
- **Öncelik:** Hesapsız okuma, konum önizleme, imsakiye yazdırma ve PDF indirme **her zaman** açıktır; üyelik yalnızca kalıcı kişisel takip ve cihazlar arası eşitleme içindir.
- **Gider Sınırı:** **`0 USD`** (Cloudflare ücretsiz katman: Workers + D1 + statik varlıklar). Statik dosyalar Worker çalıştırmadan sunulur.
  - **Üye Tavanı:** `3.000` toplam hesap (atomik denetim/ayırma; 5.000'e otomatik artış yok; yoğunlukta önce yeni kayıt durur, statik erişim sürer).
  - **Güncel Ücretsiz Limitler (yayında tekrar doğrulanır):** Workers `100K istek/gün` & `10 ms CPU`, D1 `5M okuma/gün`, `100K yazma/gün`, `500 MB/DB`.
- **Önerilen API Uçları (Aynı Köken):** `POST /api/register`, `/api/login`, `/api/recover`, `/api/logout`, `GET /api/agenda`, `PUT /api/agenda`, `DELETE /api/account`. Özel yanıtlar `no-store`; çerez `Secure, HttpOnly, SameSite`; durum değiştiren isteklerde CSRF/Origin kontrolü.
- **Kimlik ve Güvenlik:**
  - E-posta yalnız giriş adıdır (doğrulama, giden e-posta, bülten veya e-posta sıfırlama yok).
  - Şifre: en az `4 karakter`, her türlü karakter serbest (tahmin riski kullanıcıya metinle bildirilir); güncel/güvenli tuzlu özet kullanılır.
  - Hata bekleme (sunucu taraflı): ilk 3 hata `5 dk`, sonraki 3 hata `30 dk`.
  - Kurtarma kodu: güvenli rastgele, **bir kez** gösterilir, özeti saklanır; sıfırlamada kod yenilenir ve eski oturumlar iptal edilir.
- **Veri Şeması & Eşitleme:**
  - `schema_version=1`, `season`, `revision`, `location_id`, `bookmark`, `completed_days`, `fields`.
  - Misafir verisi **yalnız bellekte**; kapanınca/çıkınca silinir. Üye verisi `IndexedDB`'de hesap+yıl ayrımıyla tutulur.
  - Hedef: günde **2 toplu gönderim**, pencere kapanırken istek yok; çevrimdışı kuyruk + revizyon çatışmasında iki sürüm gösterimi. Kayıt başarısızsa sahte "Kaydedildi" mesajı yok.
  - Veri dışa aktarma ve hesap silme sunulur.
- **Log & Gizlilik:** Açık e-posta, ham IP, şifre, kurtarma kodu ve notlar loglanmaz.

---

## 7. Açık Kararlar ve Blokajlar
Yayın öncesinde netleştirilmesi gereken (hesapsız akışı **engellemeyen**) kararlar:
1. **`CORE.md` PII Uzlaşısı:** Kişisel hesap/not hizmetinin gizlilik ve saklama kapsamı (3 ay sonrası otomatik silme yapılmayacak; süre kararlaştırılmadı).
2. **Gün & Ayraç Önceliği:** Girişte son ayraç mı, yerel Ramazan günü mü, kapak mı öncelikli olacak; akşam ezanı gün geçiş kuralı.
3. **Cloudflare Ücretsiz Kapasite Ölçümü:** Mevcut diğer uygulamaların tüketimi, Worker CPU (özellikle parola hash maliyeti), D1 indeks yazıları ve disk payı ölçülmeden üyelik açılmaz.
4. **EN / AR Çeviri ve Kaynak Kontrolü:** `docs/ajanda/A4_taslak_04_kaynak_kontrolu.md` içindeki 5 öncelikli bulgunun (sayfa 19, 22, 31, 32, 38) ve yeni `EN`/`AR` metinlerinin onayı.
5. **Bayram Sonrası Karar:** Ramazan Bayramı sonrası linkin kaldırılması mı yoksa `Namaz Vakitleri`'ne dönüşmesi mi?

---

## 8. Kabul Özeti (`KABUL.md` Kontrol Noktaları)
- Erişim (menü, 4 sekme, doğrudan URL, geri/ileri, dil geçişi)
- JS kapalıyken 52 bölüm, metin, form ve bağlantı erişimi
- Masaüstü çift sayfa / mobil tek sayfa / RTL yönü / klavye ve odak / azaltılmış hareket
- Baskı (`A4 %100`, `A5` küçültme, kesim çizgileri, gizlenen UI, korunan hediye metni ve bağlantılar)
- 3. sayfa (boş 3 kutu, 29 satır, 4 renkli çerçeve, İmsak/İftar zemin) & 5. sayfa (iki 9'lu tablo)
- TR hediye (`KDK, MAK, HTK` avatar açma/kapama, baskıda gizli; `EN/AR`'da avatar yok)
- Konum & önbellek (bayramsız 29/30 gün, yanlış şehir/yıl ikamesi yok, tekrar istekte sıfır vakit sorgusu)
- Üyelik, gizlilik, eşitleme ve `3.000` kota sınırı (statik erişim her koşulda açık)

---

## 9. Uygulama Görev Planı (`tasks` — Minik Adımlar)

### Faz A — Menü ve Statik TR/EN/AR Altyapısı (Tamamlandı)
- [x] **A1.** Üst menüye **Ana Sayfa** ile **Blog** arasında **`Ramazan Ajandası`** linkini ekle (37 statik HTML dosyasında masaüstü ve mobil menü güncellendi).
- [x] **A2.** `/ramazan/` ana sayfasını ve 4 gerçek sekmeyi (`Online Ramazan Ajandası`, `İmsakiye`, `Ajanda İndir`, `Nasıl Kullanılır`) oluştur (`data-theme="dark"` uyumlu, paylaşım çubuklu).
- [x] **A3.** `Ramazan_Ajandası_web.html`, `Ramadan_Journal_EN.html` ve `Ramadan_Journal_AR.html` dosyalarını `ramazan/kitap/{tr,en,ar}.html` olarak doğrudan taşı (avatarsız, `www.msklabs.org` hediyeli).
- [x] **A4.** `ElArabiye.svg` ile bayraksız `TR | EN | AR` dil seçiciyi kur (aktif sekmeyi korur, `AR` için RTL).
- [x] **B1–B3 (İmsakiye):** 81 il / 869 ilçe seçici (`tr-2027-index.json`), 3 kademeli önbellek (`localStorage` / `Cache Storage` / `R2`), 29 satırlı 4 renkli çerçeve + İmsak/İftar zemin, A4/A5 yazdır/PDF kaydet.

### Faz B — Üyeliksiz İmsakiye, Konum ve Önbellek
- [ ] **B1.** `İmsakiye` sekmesine ülke/il/ilçe seçici ve `"İmsakiyeyi Yerleştir"` akışını ekle (izinli yerleşim diziniyle doğrulamalı).
- [ ] **B2.** `Cache Storage`/`IndexedDB` yerel önbellek → ortak kayıt → `https://media.msklabs.org/prayer/{year}/cities/{cityId}.json` zincirini kur.
- [ ] **B3.** Seçilen veriyi yalnız `section#s3.times` içine (29/30 gün, bayramsız) yerleştir; diğer 51 bölümü ve girilmiş alanları koru; tek çizelge ve tam ajanda A4/A5 yazdır/PDF kaydet akışını doğrula.
- [ ] **B4.** `Ajanda İndir` ve `Nasıl Kullanılır` sekmelerini (TR PDF + tek dosya HTML bağlantıları, kısa kullanım adımları) tamamla.

### Faz C — `EN` ve `AR` Çoklu Dil & RTL Entegrasyonu
- [ ] **C1.** `UcAylar` reposunda `EN` ve `AR` tam statik HTML/PDF hazır olduğunda siteye al (`TR`/`EN`/`AR` düz metin seçici, bayrak/ülke kodu yok).
- [ ] **C2.** `AR` için RTL kitap sırası, ters ok/sürükleme, BiDi düzeltmeleri ve `EN`/`AR`'da avatarsız yalnız site hediye satırını doğrula.

### Faz D — İsteğe Bağlı Üyelik & Senkronizasyon (Açık Kararlar Sonrası)
- [ ] **D1.** `CORE.md` gizlilik/saklama kapsamı, gün/ayraç önceliği ve Cloudflare ücretsiz kota ölçümünü tamamla.
- [ ] **D2.** D1 şeması + Workers API uçları (`/api/register`, `/login`, `/recover`, `/logout`, `/agenda`, `/account`), `3.000` atomik sınır, hız/hata bekleme ve CSRF/cookie güvenliğini kur.
- [ ] **D3.** Misafir bellek-içi çalışma, üye `IndexedDB` kaydı, çevrimdışı kuyruk, günde 2 toplu eşitleme, çatışma çözümü, dışa aktarma ve hesap silmeyi doğrula.

### Faz E — Doğrulama ve Bayram Sonrası Geçiş
- [ ] **E1.** `KABUL.md` senaryolarının tamamını yerel ortamda test et ve sonuçları kaydet (canlıya push yalnızca kullanıcı onayıyla).
- [ ] **E2.** Ramazan Bayramı sonrası (9 Mart 2027) kararı uygula: linki kaldır veya `Namaz Vakitleri` sade görünümüne geçir.

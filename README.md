# Siner Oto Lastik — Modern Web Sitesi Redesign

Bu proje, Sancaktepe / Sarıgazi, İstanbul'da yerleşik **Siner Oto Lastik** için sıfırdan tasarlanmış ve geliştirilmiş, 7/24 mobil lastik servisi ve yol yardım odaklı, yüksek dönüşüm oranına sahip modern bir web sitesidir.

---

## 🌟 Öne Çıkan Özellikler

- **Modern Otomotiv Tasarım Kimliği:** Derin grafit (#0B0F14, #111827), canlı turuncu (#EA580C) ve acil durum WhatsApp yeşili (#22C55E) ile şık, profesyonel ve kurumsal arayüz.
- **Mobile-First Acil Durum UX:** Yolda kalan sürücüler için ekranın altında sabitlenmiş **Hemen Ara | WhatsApp | Yol Tarifi** aksiyon çubuğu ve tek dokunuşla arama / konum gönderme.
- **7 Tam Kapsamlı Hizmet Kartı & Detay Modalı:** Lastik Değişimi, Lastik Tamiri & Yama, Akü Takviyesi & Değişimi, 7/24 Acil Yol Yardım, Araç Çekme & Kurtarma, Mobil Lastikçi, Balans & Montaj.
- **Gerçek ve Doğrulanmış İletişim Formu:** Gerçek giriş doğrulaması (telefon formatı, isim, hizmet, konum), `localStorage` kayıt mekanizması, benzersiz takip kodu üretimi ve tek tıkla WhatsApp'a aktarma özelliği.
- **Yerel SEO & Zengin Yapısal Veri (Schema.org):** Google ve Yandex için optimize edilmiş `AutomotiveBusiness`, `AutoRepair` ve `FAQPage` JSON-LD yapısal verileri, Open Graph etiketleri, `sitemap.xml` ve `robots.txt`.
- **Statik HTML Önceden İşleme (Pre-rendering):** Arama motoru botları için JS çalıştırmadan da indekslenebilen 100% crawlable tam HTML çıktısı.
- **Sıfır Dış CDN Bağımlılığı:** Tüm otomotiv görselleri, logolar ve font stilleri yerel olarak optimize edilmiş ve paketlenmiştir.

---

## 📞 Doğrulanmış İşletme & İletişim Bilgileri

| Alan | Bilgi |
| :--- | :--- |
| **İşletme Adı** | Siner Oto Lastik |
| **Resmi Adres** | Sarıgazi Mahallesi, Necip Fazıl Kısakürek Caddesi, No:14/A, Sancaktepe, İstanbul, Türkiye |
| **Ana / Sabit Telefon** | `+90 532 689 73 00` (Görünüm: `0532 689 73 00`) |
| **Acil Durum & WhatsApp** | `+90 507 856 42 83` (Görünüm: `0507 856 42 83`) |
| **E-Posta** | `info@sinerotolastik.com` |
| **Çalışma Saatleri** | 7 Gün 24 Saat Açık (Kesintisiz Nöbetçi Ekip) |
| **Harita Koordinatları** | `40.9929° N, 29.2344° E` |
| **Kapsama Alanı** | Sancaktepe, Sarıgazi, Çekmeköy, Ümraniye, Sultanbeyli, Ataşehir ve bağlantı otoyolları |

---

## 🚀 Yerel Olarak Çalıştırma (Local Development)

Gereksinimler: Node.js 18+ veya 20+ / 24+ ve npm.

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   Web sitesi yerel olarak `http://localhost:3000` adresinde çalışacaktır.

---

## 📦 Üretim İçin Derleme (Production Build)

Statik ve SEO uyumlu üretim paketini oluşturmak için:

```bash
npm run build
```

Bu komut:
1. Vite ile optimize edilmiş istemci bundle'larını oluşturur.
2. SSR ortamında React ağacını çalıştırarak `dist/index.html` içerisine tüm DOM'u önceden basar (`prerender.js`).
3. `dist/` klasörü altında sunucu bağımsız, herhangi bir hosting servisine doğrudan yüklenebilir statik dosyaları hazır hale getirir.

Oluşturulan paketi yerel olarak test etmek için:
```bash
npm run preview
```

---

## 🌐 Yayına Alma (Deployment)

Derleme sonucunda oluşan `dist/` klasörü doğrudan aşağıdaki platformlara yüklenebilir:

### 1. Standart Hosting / cPanel / Apache / Nginx
- `dist/` klasörünün içindeki tüm dosyaları sunucunuzun `public_html` veya `www` klasörüne kopyalayın.

### 2. Vercel
```bash
npx vercel deploy --prod dist
```

### 3. Netlify
```bash
npx netlify deploy --prod --dir=dist
```

### 4. Cloudflare Pages
- Dağıtım klasörü olarak `dist` seçin, derleme komutu olarak `npm run build` girin.

---

## ⚙️ Bilgileri Güncelleme Rehberi

### 1. İletişim Bilgilerini Güncelleme
Tüm telefon numaraları, WhatsApp bağlantısı, adres ve koordinatlar tek bir merkezden yönetilir:
- **Dosya:** [src/data/siteData.ts](file:///home/ubuntu/Desktop/sineroto/src/data/siteData.ts)
- `BUSINESS_INFO` nesnesi içindeki `mainPhone`, `emergencyPhone`, `legalAddress`, `email` alanlarını güncelleyebilirsiniz.
- Ayrıca arama motoru yapısal verileri için [index.html](file:///home/ubuntu/Desktop/sineroto/index.html) içerisindeki JSON-LD şemasını kontrol edebilirsiniz.

### 2. Hizmet Bilgilerini Güncelleme
Hizmet listesi, açıklamaları, maddeleri ve resimleri:
- **Dosya:** [src/data/siteData.ts](file:///home/ubuntu/Desktop/sineroto/src/data/siteData.ts)
- `SERVICES` dizisi içerisindeki ilgili hizmet objesini düzenleyebilir veya yeni hizmet ekleyebilirsiniz.

### 3. Hizmet Bölgeleri ve SSS (FAQ) Güncelleme
- **Hizmet Bölgeleri:** `src/data/siteData.ts` -> `SERVICE_AREAS`
- **Sıkça Sorulan Sorular:** `src/data/siteData.ts` -> `FAQ_ITEMS`

---

## 🛡️ Güvenlik ve Doğrulama Kuralları
- Ana iş telefon numarası `0532 689 73 00` ile acil WhatsApp numarası `0507 856 42 83` kesinlikle birbirine karıştırılmamıştır.
- İletişim formu sahte istek göndermez; istemci tarafında doğrulanır, yerel depolamada saklanır ve kullanıcıya anlık takip numarası ile WhatsApp'a iletme seçeneği sunar.
- Asılsız istatistiki iddialar (örn: %99.9 memnuniyet, 10.000 müşteri vb.) kullanılmamış; dürüst, gerçekçi ve kurumsal bir dil benimsenmiştir.

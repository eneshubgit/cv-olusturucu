# 📄 CV Oluşturucu (CV Maker)

> Profesyonel ve modern bir özgeçmiş (CV) oluşturma web uygulaması.

**🔗 Canlı Demo:** [https://cv-maker-enes.vercel.app](https://cv-maker-enes.vercel.app) *(Vercel'e deploy edildikten sonra güncellenecektir)*

---

## 📌 Proje Bilgileri

| Bilgi | Detay |
|---|---|
| **Proje Adı** | CV Oluşturucu (CV Maker) |
| **Öğrenci** | Muhammed Enes Aktaş |
| **Öğrenci No** | 24010501136 |
| **Ders** | CPP214 |
| **GitHub** | [github.com/zzernits-hub](https://github.com/zzernits-hub) |

---

## 1. Proje Özeti

### 🎯 Amaç
CV Oluşturucu, kullanıcıların profesyonel görünümlü özgeçmişlerini hızlı ve kolay bir şekilde oluşturmasına olanak tanıyan bir web uygulamasıdır.

### 👥 Hedef Kullanıcı Kitlesi
- İş arayan profesyoneller
- Yeni mezunlar ve staj arayan öğrenciler
- Freelancer ve serbest çalışanlar
- CV'sini hızlıca güncellemek isteyen herkes

### ❓ Çözmek İstediği Problem
Geleneksel CV hazırlama süreci genellikle Word veya benzeri programlarda uzun zaman alan bir formatlama işlemi gerektirir. Bu uygulama, kullanıcıların bilgilerini basitçe form alanlarına girerek **anlık önizleme** ile profesyonel bir CV oluşturmasını ve **tek tıkla PDF olarak indirmesini** sağlar.

### ✨ Temel Özellikler
- ✅ **Anlık Önizleme:** Sol panelde bilgi girilirken sağ panelde CV anında güncellenir
- ✅ **Fotoğraf Yükleme:** Profil fotoğrafı yükleme ve önizleme
- ✅ **Dinamik Bölümler:** İş deneyimi, eğitim, sertifika, yetenek ve dil bölümleri dinamik olarak eklenip silinebilir
- ✅ **Yetenek Barı:** Yetenek seviyesi görsel çubuk (progress bar) ile gösterilir
- ✅ **PDF İndirme:** Oluşturulan CV tek tıkla A4 formatında PDF olarak indirilebilir
- ✅ **Modern Tasarım:** Dark mode form paneli, profesyonel CV şablonu
- ✅ **Responsive Print:** Yazdırma için optimize edilmiş CSS

---

## 2. Kullanılan Teknolojiler ve Kütüphaneler

| Teknoloji | Kullanım Amacı |
|---|---|
| **HTML5** | Sayfa yapısı ve semantik işaretleme |
| **CSS3** | Stil, layout (CSS Grid, Flexbox), animasyonlar |
| **JavaScript (Vanilla)** | Uygulama mantığı, DOM manipülasyonu, olay dinleyiciler |
| **Google Fonts** | Inter ve Playfair Display yazı tipleri |
| **html2pdf.js** | HTML içeriğini PDF'e dönüştürme (CDN üzerinden) |
| **Vercel** | Canlı yayına alma (deployment) |

---

## 3. Kullanılan AI Araçları

Bu proje geliştirilirken aşağıdaki yapay zekâ araçlarından yararlanılmıştır:

### 🎨 UI Tasarımı
- **Gemini (Google AI):** Arayüz tasarım fikirleri ve renk paleti önerileri için kullanıldı

### 💻 Kod Üretimi
- **Gemini Antigravity (Claude):** HTML yapısı, CSS stilleri ve JavaScript etkileşim kodlarının üretilmesi ve düzenlenmesinde kullanıldı
- **GPT:** Kodun farklı bölümlerinin optimize edilmesinde yardımcı olarak kullanıldı

### 📝 Dokümantasyon
- **Gemini Antigravity (Claude):** README dosyasının hazırlanmasında kullanıldı

### ⚠️ AI Kullanım Detayı
Projenin **tamamında** yapay zekâ araçlarından faydalanılmıştır:
- `index.html` → Sayfa yapısı ve form alanları AI ile üretildi
- `css/style.css` → Tüm stiller AI ile üretildi ve düzenlendi
- `js/app.js` → Tüm JavaScript etkileşim mantığı AI ile üretildi
- `README.md` → Dokümantasyon AI ile hazırlandı

---

## 4. Prompt Kütüphanesi

Proje sürecinde kullanılan en başarılı prompt örnekleri aşağıda sunulmuştur:

### 🎨 UI Üretim Promptları

**Prompt 1 – Ana tasarım:**
```
"Profesyonel bir CV oluşturucu web uygulaması tasarla. Sol panelde dark mode form alanları, 
sağ panelde A4 boyutunda beyaz CV önizlemesi olsun. Modern, minimal ve şık bir tasarım istiyorum. 
Form bölümleri numaralandırılmış olsun (01 Kişisel Bilgiler, 02 İletişim vb.). 
CV şablonunda üstte mavi header, solda sidebar (iletişim, yetenekler, diller), 
sağda ana içerik (deneyim, eğitim, sertifikalar) olsun."
```

**Prompt 2 – Renk paleti:**
```
"Dark mode form paneli için koyu lacivert tonlarında bir renk paleti öner. 
Accent renk olarak soft mor-mavi tonu kullan. CV önizleme tarafında klasik 
kurumsal mavi (#1a237e) kullan."
```

### 💻 Kod Üretim Promptları

**Prompt 3 – Dinamik bölüm ekleme:**
```
"JavaScript ile dinamik olarak iş deneyimi ekleme/silme fonksiyonu yaz. 
Her yeni deneyim eklendiğinde hem form tarafında bir kart, hem de CV 
önizleme tarafında ilgili alan oluşturulmalı. Form alanlarındaki değişiklikler 
anlık olarak CV'ye yansımalı. Silme butonu ile hem form kartı hem CV 
alanı birlikte silinmeli."
```

**Prompt 4 – PDF dışa aktarma:**
```
"html2pdf.js kütüphanesi kullanarak CV alanını A4 formatında yüksek 
kaliteli PDF olarak indirme fonksiyonu yaz. Scale 4 olsun, JPEG 
formatında quality 0.98 olsun. İndirme sırasında buton disabled 
olsun ve 'Hazırlanıyor...' yazsın."
```

**Prompt 5 – Yetenek barı:**
```
"Yetenek seviyesini 0-100 arası bir sayı olarak alıp, CV'de animasyonlu 
bir progress bar olarak gösteren fonksiyon yaz. Bar rengi gradient 
olsun (koyu maviden açık maviye)."
```

### 📄 İçerik Üretim Promptları

**Prompt 6 – README hazırlama:**
```
"GitHub projesi için kapsamlı bir README.md hazırla. İçinde proje özeti, 
kullanılan AI araçları, prompt kütüphanesi, kurulum adımları, klasör yapısı, 
ekran görüntüleri bölümü ve canlı demo linki olsun. Türkçe yaz, 
emoji ve tablolar kullan."
```

### 🔧 Veri Üretim Promptları

**Prompt 7 – Örnek CV verisi:**
```
"Bir yazılım mühendisi için örnek CV verisi oluştur: ad soyad, unvan, 
kısa özet, iletişim bilgileri, 2 iş deneyimi, eğitim bilgisi, 
3 yetenek (seviye ile birlikte) ve 2 dil."
```

---

## 5. Proje Klasör Yapısı

```
cv-olusturucu/
├── index.html          # Ana HTML dosyası (sayfa yapısı ve form)
├── css/
│   └── style.css       # Tüm CSS stilleri (dark mode, CV şablonu, print)
├── js/
│   └── app.js          # Uygulama mantığı (etkileşim, PDF indirme)
├── README.md           # Proje dokümantasyonu
├── .gitignore          # Git tarafından izlenmeyecek dosyalar
└── LICENSE             # MIT Lisansı
```

---

## 6. Kurulum Adımları

### Gereksinimler
- Modern bir web tarayıcısı (Chrome, Firefox, Edge, Safari)
- İnternet bağlantısı (Google Fonts ve html2pdf.js CDN için)
- Git (opsiyonel, repo klonlamak için)

### Kurulum

1. **Repoyu klonlayın:**
   ```bash
   git clone https://github.com/zzernits-hub/cv-olusturucu.git
   ```

2. **Proje dizinine gidin:**
   ```bash
   cd cv-olusturucu
   ```

3. **Tarayıcıda açın:**
   ```bash
   # Herhangi bir sunucuya ihtiyaç yoktur, doğrudan açabilirsiniz:
   open index.html        # macOS
   start index.html       # Windows
   xdg-open index.html    # Linux
   ```

> **Not:** Proje statik HTML/CSS/JS dosyalarından oluştuğu için herhangi bir build işlemi veya paket kurulumu gerektirmez.

---

## 7. Çalıştırma ve Kullanım Talimatları

### Adım Adım Kullanım

1. **Uygulamayı açın** → Tarayıcıda `index.html` dosyasını açın veya canlı demo linkini ziyaret edin
2. **Kişisel bilgileri girin** → Sol paneldeki form alanlarına ad soyad, unvan ve kısa özet yazın
3. **Fotoğraf yükleyin** → Profil fotoğrafı alanına tıklayarak bir resim seçin
4. **İletişim bilgilerini girin** → E-posta, telefon, konum, LinkedIn ve web sitesi bilgilerinizi ekleyin
5. **Deneyim ekleyin** → "Yeni Deneyim Ekle" butonuna tıklayarak iş deneyimlerinizi ekleyin
6. **Eğitim bilgisi ekleyin** → Eğitim bölümünden okul ve bölüm bilgilerinizi girin
7. **Sertifika ekleyin** → Varsa sertifikalarınızı ekleyin
8. **Yeteneklerinizi belirtin** → Yetenek adı ve seviyesini (0-100) girin
9. **Dil bilgilerinizi ekleyin** → Bildiğiniz dilleri ve seviyelerini seçin
10. **PDF indirin** → Sağ üstteki "PDF İndir" butonuna tıklayarak CV'nizi A4 PDF olarak indirin

### Önemli Notlar
- Tüm değişiklikler **anlık olarak** sağ paneldeki CV önizlemesine yansır
- Eklenen her bölüm **"✕ Sil"** butonu ile kaldırılabilir
- PDF indirme sırasında kısa bir bekleme süresi olabilir (yüksek kalite render)

---

## 8. Ekran Görüntüleri

### Ana Ekran
Uygulamanın sol panelinde form alanları, sağ panelinde A4 CV önizlemesi bulunur.

| Özellik | Açıklama |
|---|---|
| Sol Panel | Dark mode form alanları ile veri girişi |
| Sağ Panel | Beyaz arka planlı profesyonel CV önizlemesi |
| PDF İndirme | Tek tıkla A4 formatında PDF indirme |

---

## 9. GitHub ve Canlı Demo Bağlantıları

| Bağlantı | URL |
|---|---|
| **GitHub Repo** | [https://github.com/zzernits-hub/cv-olusturucu](https://github.com/zzernits-hub/cv-olusturucu) |
| **Canlı Demo (Vercel)** | *Deploy edildikten sonra güncellenecek* |

---

## 10. Kaynakça ve Yararlanılan Bağlantılar

- [html2pdf.js – GitHub](https://github.com/eKoopmans/html2pdf.js) – HTML'den PDF oluşturma kütüphanesi
- [Google Fonts – Inter](https://fonts.google.com/specimen/Inter) – Modern sans-serif yazı tipi
- [Google Fonts – Playfair Display](https://fonts.google.com/specimen/Playfair+Display) – Serif başlık yazı tipi
- [MDN Web Docs](https://developer.mozilla.org/) – HTML, CSS ve JavaScript referansı
- [CSS Grid Layout – MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout) – Grid layout dökümantasyonu
- [Vercel Docs](https://vercel.com/docs) – Deployment dökümantasyonu

---

## 📝 Lisans

Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.

---

<p align="center">
  <strong>Muhammed Enes Aktaş</strong> tarafından CPP214 dersi için geliştirilmiştir.
</p>

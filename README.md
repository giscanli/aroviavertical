# Arovia Smart Lead Automation System

Arovia markası için geliştirilen akıllı müşteri bulma, iletişim kurma ve satış otomasyonu sistemi.

## 🚀 Özellikler

### Ana Özellikler
- **Google Maps API Entegrasyonu**: Otomatik firma bilgisi toplama
- **Web Sitesinden Email Çıkarma**: Otomatik olarak firma web sitelerinden email adreslerini çıkarma
- **Firma Düzenleme**: Firma bilgilerini manuel olarak düzenleme ve email ekleme
- **Veritabanı Yönetimi**: MongoDB ile firma verilerinin saklanması
- **Filtreleme ve Arama**: Şehir, sektör, puan ve anahtar kelime bazlı filtreleme
- **Dışa Aktarma**: CSV/Excel formatında veri dışa aktarma

### İletişim Sistemi
- **E-posta Gönderimi**: SMTP ile otomatik e-posta gönderimi (test modu desteği ile)
- **WhatsApp Entegrasyonu**: Twilio API ile gerçek WhatsApp mesajlaşma (test modu desteği ile)
- **Özelleştirilebilir Şablonlar**: E-posta şablonları oluşturma ve yönetme
- **İletişim Geçmişi**: Tüm iletişimlerin loglanması

### AI Özellikleri
- **ChatGPT Entegrasyonu**: Firmaya özel mesaj önerileri
- **Akıllı Takip**: E-posta açılma ve yanıtlanma oranları

### Dashboard
- **İstatistikler**: Toplam firma, gönderilen mesajlar, durum dağılımı
- **Sektör Analizi**: Sektör bazlı dağılım grafikleri
- **Modern UI**: Tailwind CSS ile responsive tasarım

## 📋 Gereksinimler

- Node.js 18+
- MongoDB Atlas veya yerel MongoDB
- Google Maps API Key (firma çekme için)
- Twilio Hesabı (WhatsApp için - opsiyonel, test modu mevcut)
- OpenAI API Key (AI özellikleri için - opsiyonel)
- SMTP Hesabı (E-posta için - opsiyonel)

> **📌 WhatsApp kurulumu için:** [WHATSAPP_SETUP.md](WHATSAPP_SETUP.md) dosyasını inceleyin
> **📌 Email kurulumu için:** [EMAIL_SETUP.md](EMAIL_SETUP.md) dosyasını inceleyin

## 🔧 Kurulum

> **📌 İlk kurulum için detaylı adımlar:** [SETUP_GUIDE.md](SETUP_GUIDE.md) dosyasını inceleyin

1. Projeyi klonlayın:
```bash
git clone [repo-url]
cd kitlemusteri
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env.local` dosyasını oluşturun ve gerekli değişkenleri ekleyin:
```bash
cp .env.example .env.local
```

4. `.env.local` dosyasını düzenleyin ve API anahtarlarınızı ekleyin

5. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

6. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın

## 🔐 Ortam Değişkenleri

`.env.local` dosyanızda aşağıdaki değişkenleri tanımlayın:

```env
# Veritabanı
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/arovia

# NextAuth
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# Google Maps API
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Gmail API (Opsiyonel)
GMAIL_CLIENT_ID=your-gmail-client-id
GMAIL_CLIENT_SECRET=your-gmail-client-secret

# Twilio WhatsApp API
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# OpenAI API
OPENAI_API_KEY=your-openai-api-key

# SMTP (E-posta için)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 📁 Proje Yapısı

```
kitlemusteri/
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   ├── globals.css        # Global stiller
│   ├── layout.tsx         # Ana layout
│   └── page.tsx           # Ana sayfa
├── components/            # React bileşenleri
│   ├── CompanyList.tsx    # Firma listesi
│   ├── ContactHistory.tsx # İletişim geçmişi
│   ├── Dashboard.tsx      # Ana dashboard
│   ├── EmailTemplates.tsx # E-posta şablonları
│   ├── Sidebar.tsx        # Yan menü
│   └── StatsOverview.tsx  # İstatistikler
├── lib/                   # Yardımcı fonksiyonlar
│   ├── email.ts           # E-posta servisi
│   ├── google-maps.ts     # Google Maps API
│   ├── mongodb.ts         # Veritabanı bağlantısı
│   ├── openai.ts          # OpenAI entegrasyonu
│   └── whatsapp.ts        # WhatsApp servisi
├── models/                # Mongoose modelleri
│   ├── Company.ts         # Firma modeli
│   ├── ContactHistory.ts  # İletişim modeli
│   ├── EmailTemplate.ts   # Şablon modeli
│   └── User.ts            # Kullanıcı modeli
├── package.json           # Bağımlılıklar
├── tailwind.config.js     # Tailwind yapılandırması
└── tsconfig.json          # TypeScript yapılandırması
```

## 🎨 Kullanılan Teknolojiler

- **Framework**: Next.js 14 (App Router)
- **Dil**: TypeScript
- **Veritabanı**: MongoDB / Mongoose
- **Stil**: Tailwind CSS
- **API'ler**:
  - Google Maps API
  - Twilio API
  - OpenAI API
  - SMTP
- **İkonlar**: Lucide React
- **Veri İşleme**: PapaParse, XLSX

## 📝 Kullanım

### Firma İçe Aktarma
1. Dashboard'da "Firma Listesi" sekmesine gidin
2. Google Maps üzerinden otomatik firma bilgileri toplayın
3. Filtreleme ve arama ile istediğiniz firmaları bulun

### E-posta Gönderimi
1. Firma listesinde e-posta ikonuna tıklayın
2. Varsayılan şablon ile veya AI önerilerini kullanarak özelleştirin
3. Gönder'i tıklayın
4. **Not**: SMTP credentials tanımlı değilse test modunda çalışır (log kaydı tutulur)

### WhatsApp Mesajlaşma
1. Firma listesinde WhatsApp ikonuna tıklayın
2. Mesaj özelleştirme seçeneği ile değiştirin
3. Gönder'i tıklayın
4. **Not**: Twilio credentials tanımlı değilse test modunda çalışır (log kaydı tutulur)

### Email Çıkarma
1. Web sitesi olan ama email adresi olmayan firmalar için
2. Firma listesinde turuncu "External Link" ikonuna tıklayın
3. Sistem otomatik olarak web sitesinden email adreslerini çıkarır
4. Bulunan email otomatik olarak firma kaydına eklenir

### AI Mesaj Önerileri
1. Firma listesinde yıldız ikonuna tıklayın
2. AI tarafından oluşturulan mesajı inceleyin
3. İsterseniz düzenleyin ve gönderin

### Dışa Aktarma
1. Filtrelerinizi uygulayın
2. "Listeyi Dışa Aktar" butonuna tıklayın
3. Excel dosyası indirilecektir

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje Arovia için özel olarak geliştirilmiştir.

## 📞 Destek

Sorularınız için: support@arovia.com

## 🙏 Teşekkürler

Arovia Smart Lead Automation System'i kullandığınız için teşekkür ederiz!


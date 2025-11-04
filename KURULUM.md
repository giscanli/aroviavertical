# Arovia Smart Lead Automation System - Kurulum Rehberi

## 🚀 Hızlı Başlangıç

### 1. Gereksinimler

Projeyi çalıştırmak için aşağıdaki yazılımlara ihtiyacınız var:
- Node.js 18 veya üzeri
- MongoDB veritabanı (yerel veya MongoDB Atlas)
- npm veya yarn paket yöneticisi

### 2. Projeyi İndirme ve Kurulum

```bash
# Proje klasörüne git
cd kitlemusteri

# Bağımlılıkları yükle
npm install
```

### 3. Ortam Değişkenlerini Ayarlama

`.env.local` dosyası oluşturun ve aşağıdaki değişkenleri doldurun:

```env
# MongoDB Bağlantı URL'si
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/arovia

# NextAuth Gizli Anahtarı (32 karakter minimum)
NEXTAUTH_SECRET=your-random-secret-key-min-32-characters

# Uygulama URL'si
NEXTAUTH_URL=http://localhost:3000

# Google Maps API (Firma bilgileri toplama için)
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Twilio (WhatsApp mesajları için)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# OpenAI API (AI mesaj önerileri için)
OPENAI_API_KEY=sk-your-openai-api-key

# SMTP Ayarları (E-posta gönderimi için)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password
```

### 4. Google Maps API Key Alma

1. [Google Cloud Console](https://console.cloud.google.com/) üzerinden hesap oluşturun
2. Yeni bir proje oluşturun veya mevcut bir projeyi seçin
3. "APIs & Services" > "Library" menüsüne gidin
4. "Places API" ve "Places API (New)" özelliklerini etkinleştirin
5. "Credentials" bölümünden API anahtarı oluşturun
6. API anahtarına kısıtlama ekleyin (isteğe bağlı ama önerilir)

### 5. MongoDB Kurulumu

#### Seçenek A: MongoDB Atlas (Önerilen)

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) üzerinden ücretsiz hesap oluşturun
2. Yeni bir cluster oluşturun (Free tier M0)
3. Database Access'te bir kullanıcı oluşturun
4. Network Access'te IP adresinizi ekleyin (0.0.0.0/0 tüm IP'ler için)
5. "Connect" butonuna tıklayıp "Connect your application" seçin
6. Connection string'i kopyalayıp `.env.local` dosyasına ekleyin

#### Seçenek B: Yerel MongoDB

```bash
# macOS için
brew install mongodb-community

# Windows için
# MongoDB Community Server'ı indirip kurun
# https://www.mongodb.com/try/download/community

# Ubuntu için
sudo apt-get install mongodb
```

### 6. Twilio Hesabı Oluşturma (WhatsApp için)

1. [Twilio](https://www.twilio.com/) üzerinden hesap oluşturun
2. Console'dan Account SID ve Auth Token'ı alın
3. WhatsApp Sandbox'ı etkinleştirin (test için)
4. Production'da WhatsApp Business API'ye geçiş yapın

### 7. OpenAI API Key Alma

1. [OpenAI Platform](https://platform.openai.com/) üzerinden hesap oluşturun
2. API Keys bölümünden yeni bir key oluşturun
3. Key'i güvenli bir yerde saklayın

### 8. SMTP Ayarları (Gmail için)

1. Google Hesabınızda "2 Adımlı Doğrulama"yı etkinleştirin
2. "Uygulama Şifreleri" bölümünden yeni bir şifre oluşturun
3. Oluşturulan 16 karakterlik şifreyi `SMTP_PASS` olarak kullanın

### 9. İlk Admin Kullanıcısını Oluşturma

```bash
# Sunucuyu başlatın
npm run dev

# Başka bir terminalde admin kullanıcısını oluşturun
curl http://localhost:3000/api/users/seed

# Veya tarayıcıda açın:
# http://localhost:3000/api/users/seed
```

Admin bilgileri:
- E-posta: admin@arovia.com
- Şifre: password123

**Not:** İlk girişten sonra şifrenizi değiştirmeniz önerilir.

### 10. Uygulamayı Başlatma

```bash
# Geliştirme modunda başlat
npm run dev

# Production build'i oluştur
npm run build

# Production modunda başlat
npm start
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 📱 Kullanım

### Firma Bilgileri Toplama

1. Dashboard'da "Firma Listesi" sekmesine gidin
2. Google Maps API üzerinden otomatik olarak firma bilgileri toplayın
3. Toplanan bilgiler veritabanına kaydedilir

### E-posta Gönderme

1. Firma listesinde e-posta ikonu (✉️) tıklayın
2. Varsayılan şablon ile gönderin veya AI önerisini kullanın
3. Gönderim durumu "İletişim Geçmişi"nde görüntülenir

### WhatsApp Mesajlaşma

1. Firma listesinde WhatsApp ikonu (💬) tıklayın
2. Mesaj içeriğini düzenleyin
3. Gönder'i tıklayın

### AI Mesaj Önerileri

1. Firma listesinde AI ikonu (✨) tıklayın
2. AI tarafından oluşturulan mesajı inceleyin
3. İsterseniz düzenleyin ve gönderin

### Veri Dışa Aktarma

1. İstenen filtreleri uygulayın (şehir, sektör, durum vb.)
2. "Listeyi Dışa Aktar" butonuna tıklayın
3. Excel dosyası indirilir

## 🔧 Sorun Giderme

### MongoDB Bağlantı Hatası

```
Error: MongooseServerSelectionError: connect ECONNREFUSED
```

**Çözüm:**
- MongoDB'nin çalıştığını doğrulayın
- `.env.local` dosyasındaki `MONGODB_URI` değerini kontrol edin
- IP beyaz listesinde olduğunuzdan emin olun (Atlas için)

### NextAuth Hata

```
Error: Missing "NEXTAUTH_SECRET" environment variable
```

**Çözüm:**
- `.env.local` dosyasında `NEXTAUTH_SECRET` değişkeninin tanımlı olduğunu kontrol edin
- Minimum 32 karakter olmalı

### Google Maps API Hata

```
Error: REQUEST_DENIED
```

**Çözüm:**
- API anahtarınızın doğru olduğunu kontrol edin
- Billing'in etkin olduğundan emin olun
- Places API'nin etkinleştirildiğini kontrol edin

### SMTP E-posta Gönderme Hatası

```
Error: Invalid login
```

**Çözüm:**
- Gmail için Uygulama Şifresi kullanın (normal şifre çalışmaz)
- 2 Adımlı Doğrulama'nın etkin olduğunu kontrol edin
- SMTP ayarlarını doğrulayın

### Twilio WhatsApp Hata

```
Error: Unable to create record: The 'From' number provided is not a valid WhatsApp number
```

**Çözüm:**
- Sandbox için doğru format kullanın: `whatsapp:+14155238886`
- Production'da onaylı WhatsApp Business numaranızı kullanın
- Twilio hesabınızın aktif olduğunu kontrol edin

## 📞 Destek

Sorularınız için:
- Email: support@arovia.com
- Dokümantasyon: [README.md](README.md)

## 📄 Lisans

Bu proje Arovia için özel olarak geliştirilmiştir.


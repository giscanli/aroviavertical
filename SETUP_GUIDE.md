# 🚀 Arovia Smart Lead Automation - Hızlı Başlangıç

## ✅ Kurulum Adımları

### 1️⃣ MongoDB Hesabı Oluşturun

#### MongoDB Atlas (Ücretsiz - Önerilen)

1. **Hesap Oluşturma**: https://www.mongodb.com/cloud/atlas adresine gidin
2. **Yeni Proje Oluştur**: "Create a Deployment" butonuna tıklayın
3. **Plan Seç**: FREE tier (M0) seçeneğini seçin
4. **Cloud Provider**: AWS, GCP veya Azure'dan birini seçin
5. **Region Seç**: Size en yakın region'ı seçin
6. **Cluster Oluştur**: "Create" butonuna tıklayın (2-3 dakika sürer)

#### Veritabanı Erişimi Ayarlama

1. **Database Access** bölümüne gidin
2. **Add New Database User** butonuna tıklayın
   - Authentication Method: Password
   - Username: `arovia_user` (istediğiniz ismi verebilirsiniz)
   - Password: Güçlü bir şifre oluşturun
   - User Privileges: **Read and write to any database**
3. **Add User** butonuna tıklayın

#### Ağ Erişimi Ayarlama

1. **Network Access** bölümüne gidin
2. **Add IP Address** butonuna tıklayın
3. **Allow Access from Anywhere** seçeneğini işaretleyin (0.0.0.0/0)
4. **Confirm** butonuna tıklayın

#### Bağlantı String'i Alma

1. **Database** bölümünde "Connect" butonuna tıklayın
2. **Connect your application** seçeneğini seçin
3. **Driver**: Node.js
4. **Version**: 5.5 veya daha yeni
5. Connection string'i kopyalayın:
   ```
   mongodb+srv://arovia_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. `<password>` kısmını az önce oluşturduğunuz şifre ile değiştirin

### 2️⃣ .env.local Dosyasını Güncelleyin

Proje klasöründeki `.env.local` dosyasını bir metin editörü ile açın ve MongoDB connection string'inizi ekleyin:

```env
# MongoDB Bağlantı URL'si (Yukarıda kopyaladığınız string'i buraya yapıştırın)
MONGODB_URI=mongodb+srv://arovia_user:sizin_sifreniz@cluster0.xxxxx.mongodb.net/arovia?retryWrites=true&w=majority

# NextAuth Gizli Anahtarı (32 karakter minimum)
NEXTAUTH_SECRET=arovia-random-secret-key-2024-minimum-32-characters-long

# Uygulama URL'si
NEXTAUTH_URL=http://localhost:3000

# Google Maps API (İsteğe bağlı - şimdilik boş bırakabilirsiniz)
GOOGLE_MAPS_API_KEY=

# Twilio (İsteğe bağlı - şimdilik boş bırakabilirsiniz)
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# OpenAI API (İsteğe bağlı - şimdilik boş bırakabilirsiniz)
OPENAI_API_KEY=

# SMTP Ayarları (İsteğe bağlı - şimdilik boş bırakabilirsiniz)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=

# Node Environment
NODE_ENV=development
```

**Önemli**: 
- `MONGODB_URI` ve `NEXTAUTH_SECRET` zorunludur!
- Diğer API keyler test için isteğe bağlıdır

### 3️⃣ Admin Kullanıcısını Oluşturun

Sunucu çalışırken, tarayıcınızda şu adresi açın:

```
http://localhost:3000/api/users/seed
```

Başarılı mesajı göreceksiniz:
```json
{
  "message": "Admin kullanıcı oluşturuldu",
  "user": {
    "email": "admin@arovia.com",
    "name": "Admin Kullanıcı",
    "role": "admin"
  }
}
```

### 4️⃣ Giriş Yapın

Tarayıcınızda `http://localhost:3000/login` adresine gidin ve:

- **E-posta**: `admin@arovia.com`
- **Şifre**: `password123`

ile giriş yapın.

---

## 🔧 Sorun Giderme

### MongoDB Bağlantı Hatası

**Hata**: `MongooseServerSelectionError` veya `MONGODB_URI environment variable is not defined`

**Çözüm**:
1. `.env.local` dosyasının proje kök dizininde olduğundan emin olun
2. Connection string'in doğru olduğunu kontrol edin
3. MongoDB Atlas'ta IP adresinizin beyaz listede olduğunu kontrol edin
4. MongoDB kullanıcı şifresinin doğru olduğunu kontrol edin
5. Sunucuyu yeniden başlatın: `Ctrl+C` ile durdurun, `npm run dev` ile tekrar başlatın

### NextAuth Hata

**Hata**: `Missing "NEXTAUTH_SECRET" environment variable`

**Çözüm**:
- `.env.local` dosyasında `NEXTAUTH_SECRET` değişkeninin minimum 32 karakter olduğundan emin olun

### Admin Kullanıcı Oluşturma Hatası

**Hata**: `E-posta veya şifre hatalı`

**Çözüm**:
- Önce MongoDB bağlantısını yapın
- `/api/users/seed` endpoint'ini açın ve admin kullanıcıyı oluşturun
- Sonra tekrar giriş yapmayı deneyin

---

## 🎉 Başarılı Kurulum Sonrası

Sistemi başarıyla kurduktan sonra:

1. ✅ MongoDB bağlantısı çalışıyor
2. ✅ Admin kullanıcı oluşturuldu
3. ✅ Giriş yapabilirsiniz
4. ✅ Dashboard'a erişebilirsiniz

**Sonraki Adımlar**:
- Google Maps API key'i ekleyerek firma bilgileri toplamaya başlayın
- SMTP ayarlarını yaparak e-posta gönderme özelliğini test edin
- Twilio hesabı açarak WhatsApp entegrasyonunu etkinleştirin
- OpenAI API key'i ekleyerek AI mesaj önerilerini kullanın

---

## 📝 Notlar

- MongoDB Atlas free tier'ı sınırlıdır ama test için yeterlidir
- Tüm API keyler isteğe bağlıdır, temel özellikler MongoDB ile çalışır
- Production'a geçmeden önce tüm şifreler ve API keyleri değiştirin
- `.env.local` dosyası `.gitignore` içinde olduğu için Git'e eklenmez

---

**İyi çalışmalar! 🚀**




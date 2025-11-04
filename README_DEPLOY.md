# Vercel Deployment Rehberi - Arovia Smart Lead Automation System

## 📋 Deployment Öncesi Hazırlık

### 1. Git Repository Oluşturma

Projeyi GitHub'a yüklemek için:

```bash
# Git kullanıcı bilgilerini ayarla (eğer yapmadıysanız)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Tüm dosyaları stage'e ekle
git add .

# İlk commit
git commit -m "Initial commit: Arovia Smart Lead Automation System"

# GitHub'da yeni repository oluşturun: aroviavertical
# Sonra:
git remote add origin https://github.com/YOUR_USERNAME/aroviavertical.git
git branch -M main
git push -u origin main
```

### 2. Vercel'de Proje Oluşturma

1. [Vercel](https://vercel.com) hesabınıza giriş yapın
2. "Add New Project" butonuna tıklayın
3. "Import Git Repository" bölümünden `aroviavertical` reposunu seçin
4. Proje ayarlarını yapılandırın:
   - **Framework Preset**: Next.js (otomatik algılanır)
   - **Root Directory**: `./` (bırakın)
   - **Build Command**: `npm run build` (otomatik)
   - **Output Directory**: `.next` (otomatik)

### 3. Environment Variables Ekleme

Vercel Dashboard'da projenizin **Settings > Environment Variables** bölümüne aşağıdaki değişkenleri ekleyin:

```env
# Veritabanı
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/arovia

# NextAuth
NEXTAUTH_SECRET=your-very-long-random-secret-key-here
NEXTAUTH_URL=https://aroviavertical.vercel.app

# Google Maps API
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Twilio (WhatsApp için - opsiyonel)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# OpenAI (AI özellikleri için - opsiyonel)
OPENAI_API_KEY=your-openai-api-key

# SMTP (E-posta için - opsiyonel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Önemli Notlar:**
- `NEXTAUTH_URL` değerini Vercel deployment URL'inize göre güncelleyin
- `NEXTAUTH_SECRET` için güçlü bir rastgele string oluşturun:
  ```bash
  openssl rand -base64 32
  ```
- Tüm environment variables'ları hem **Production**, hem **Preview**, hem de **Development** için ekleyin

### 4. Deployment

1. Vercel'de "Deploy" butonuna tıklayın
2. Build işlemi tamamlanana kadar bekleyin (yaklaşık 2-5 dakika)
3. Deployment başarılı olduktan sonra projeniz canlıda olacak!

### 5. İlk Kullanıcı Oluşturma

Deployment sonrası ilk kullanıcıyı oluşturmak için:

1. Projenizin URL'ine gidin: `https://aroviavertical.vercel.app`
2. `/login` sayfasına gidin
3. Veya `/api/users/seed` endpoint'ini çağırın (eğer varsa)

## 🔧 Troubleshooting

### Build Hatası

Eğer build sırasında hata alırsanız:

1. Vercel Dashboard > Deployments > [Son deployment] > Build Logs'u kontrol edin
2. Environment variables'ların doğru eklendiğinden emin olun
3. `package.json`'daki tüm bağımlılıkların doğru olduğunu kontrol edin

### MongoDB Bağlantı Hatası

- MongoDB Atlas'da IP whitelist'e `0.0.0.0/0` ekleyin (tüm IP'lere izin ver)
- Veya Vercel'in IP adreslerini MongoDB Atlas'a ekleyin

### NextAuth Hatası

- `NEXTAUTH_URL` environment variable'ının production URL'inize eşit olduğundan emin olun
- `NEXTAUTH_SECRET` değerinin yeterince uzun ve güvenli olduğunu kontrol edin

## 📝 Sonraki Adımlar

1. ✅ Custom domain ekleme (isteğe bağlı)
2. ✅ Environment variables'ları gözden geçirme
3. ✅ İlk kullanıcıyı oluşturma
4. ✅ Test email ve WhatsApp gönderimi yapma

## 🎉 Başarılı Deployment!

Projeniz başarıyla deploy edildikten sonra:
- Production URL: `https://aroviavertical.vercel.app`
- Dashboard: Vercel Dashboard'da projenizi yönetebilirsiniz
- Logs: Real-time logları Vercel Dashboard'dan izleyebilirsiniz

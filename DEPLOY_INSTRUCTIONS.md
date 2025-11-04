# 🚀 Vercel Deployment Adımları - Arovia Smart Lead Automation System

## Adım 1: Git Kullanıcı Bilgilerini Ayarlama

Terminal'de şu komutları çalıştırın (kendi bilgilerinizi yazın):

```bash
git config --global user.name "Gokhan Iscanli"
git config --global user.email "your-email@example.com"
```

## Adım 2: Git Commit Yapma

```bash
git add .
git commit -m "Initial commit: Arovia Smart Lead Automation System"
```

## Adım 3: GitHub Repository Oluşturma

1. [GitHub](https://github.com) hesabınıza giriş yapın
2. Sağ üst köşedeki "+" ikonuna tıklayın → "New repository"
3. Repository adı: `aroviavertical`
4. Description: "Arovia Smart Lead Automation System"
5. **Public** veya **Private** seçin
6. **Initialize this repository with README** seçeneğini **işaretlemeyin**
7. "Create repository" butonuna tıklayın

## Adım 4: GitHub'a Push Yapma

GitHub'da repository oluşturduktan sonra, GitHub'ın gösterdiği komutları kullanın:

```bash
git remote add origin https://github.com/YOUR_USERNAME/aroviavertical.git
git branch -M main
git push -u origin main
```

**Not:** `YOUR_USERNAME` yerine kendi GitHub kullanıcı adınızı yazın.

## Adım 5: Vercel'de Proje Oluşturma

1. [Vercel](https://vercel.com) hesabınıza giriş yapın (GitHub ile giriş yapabilirsiniz)
2. Dashboard'da **"Add New Project"** butonuna tıklayın
3. **"Import Git Repository"** bölümünden `aroviavertical` reposunu bulun ve seçin
4. Proje ayarları:
   - **Framework Preset**: Next.js (otomatik algılanır)
   - **Root Directory**: `./` (değiştirmeyin)
   - **Build Command**: `npm run build` (otomatik)
   - **Output Directory**: `.next` (otomatik)
   - **Install Command**: `npm install` (otomatik)

5. **"Deploy"** butonuna **ŞİMDİ TIKLAMAYIN** - Önce environment variables ekleyeceğiz!

## Adım 6: Environment Variables Ekleme (ÖNEMLİ!)

Vercel'de proje oluştururken veya sonrasında **Settings > Environment Variables** bölümüne şunları ekleyin:

### Gerekli Variables:

```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/arovia
NEXTAUTH_SECRET=(güçlü bir rastgele string - 32+ karakter)
NEXTAUTH_URL=https://aroviavertical.vercel.app
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### Opsiyonel Variables (Sonra ekleyebilirsiniz):

```
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
OPENAI_API_KEY=your-openai-api-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

**Önemli:**
- Her variable için **Production**, **Preview**, ve **Development** seçeneklerini işaretleyin
- `NEXTAUTH_SECRET` için güçlü bir secret oluşturun (Vercel otomatik oluşturabilir)
- `NEXTAUTH_URL` değerini deployment sonrası gerçek URL'inizle güncelleyin

## Adım 7: Deploy Etme

1. Environment variables'ları ekledikten sonra **"Deploy"** butonuna tıklayın
2. Build işlemi 2-5 dakika sürebilir
3. Deployment başarılı olduktan sonra projeniz canlıda olacak!

## Adım 8: İlk Kullanıcı Oluşturma

Deployment sonrası:

1. Projenizin URL'ine gidin: `https://aroviavertical.vercel.app`
2. İlk kullanıcıyı manuel olarak oluşturmak için:
   - `/api/users/seed` endpoint'ini çağırın (eğer varsa)
   - Veya MongoDB'den direkt kullanıcı oluşturun

## ✅ Kontrol Listesi

- [ ] Git kullanıcı bilgileri ayarlandı
- [ ] Git commit yapıldı
- [ ] GitHub'da `aroviavertical` repository oluşturuldu
- [ ] Kod GitHub'a push edildi
- [ ] Vercel'de proje oluşturuldu
- [ ] Tüm environment variables eklendi
- [ ] Deployment başarılı
- [ ] Production URL çalışıyor
- [ ] İlk kullanıcı oluşturuldu

## 🔧 Sorun Giderme

### Build Hatası Alıyorum
- Vercel Dashboard > Deployments > [Son deployment] > Build Logs'u kontrol edin
- Environment variables'ların doğru eklendiğinden emin olun

### MongoDB Bağlantı Hatası
- MongoDB Atlas'da Network Access'e `0.0.0.0/0` (tüm IP'lere izin) ekleyin

### NextAuth Çalışmıyor
- `NEXTAUTH_URL` değerini production URL'inize güncelleyin
- `NEXTAUTH_SECRET` değerinin yeterince uzun olduğundan emin olun

## 🎉 Başarılı!

Deployment başarılı olduktan sonra:
- Production URL: `https://aroviavertical.vercel.app`
- Her GitHub push'unda otomatik redeploy olur
- Vercel Dashboard'dan logları izleyebilirsiniz

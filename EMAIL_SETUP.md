# E-posta Gönderimi - SMTP Kurulum Rehberi

Bu rehber, Arovia Smart Lead Automation System'de gerçek email göndermek için SMTP kurulumunu anlatmaktadır.

## 📋 Gereksinimler

- Gmail hesabı (veya başka bir SMTP sunucusu)
- Gmail App Password (2FA aktif olmalı)

## 🚀 Adım Adım Kurulum (Gmail)

### 1. Gmail 2-Faktörlü Doğrulamayı Etkinleştirme

1. [Google Hesap Güvenliği](https://myaccount.google.com/security) sayfasına gidin
2. **"2 Adımlı Doğrulama"** bölümünü bulun
3. 2 adımlı doğrulamayı etkinleştirin (telefon numaranız gerekli)

### 2. Gmail App Password Oluşturma

1. [Google App Passwords](https://myaccount.google.com/apppasswords) sayfasına gidin
2. **"Uygulama seçin"** → **"E-posta"** seçin
3. **"Cihaz seçin"** → **"Diğer (Özel ad)"** seçin
4. İsim verin: `Arovia Smart Display`
5. **"Oluştur"** butonuna tıklayın
6. **16 haneli şifreyi kopyalayın** (boşluklar olmadan)

**Önemli:** Bu şifreyi bir daha göremeyeceksiniz, hemen kaydedin!

### 3. Environment Variables Ekleme

`.env.local` dosyanızı açın ve aşağıdaki bilgileri ekleyin:

```env
# SMTP Ayarları (E-posta gönderimi için)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-digit-app-password
```

**Önemli:** 
- `SMTP_USER`: Gmail adresiniz (tam adres)
- `SMTP_PASS`: App Password (16 hane, boşluksuz)
- Değerlerin etrafında tırnak işareti **KULLANMAYIN**

### 4. Uygulamayı Yeniden Başlatma

Environment variables değiştiğinde uygulamayı yeniden başlatmanız gerekir:

```bash
# Terminal'de Ctrl+C ile durdurun
# Sonra tekrar başlatın:
npm run dev
```

## 🧪 Test Etme

1. Dashboard'a giriş yapın
2. Firma Listesi'ne gidin
3. Email adresi olan bir firma bulun
4. Email ikonuna (✉️) tıklayın
5. Email gönderildiğini kontrol edin

### Test Modu vs Gerçek Mod

- **Test Modu**: SMTP credentials yoksa veya hatalıysa
  - Email gönderilmez
  - Console'a log kaydı yazılır
  - Kullanıcıya bilgilendirme mesajı gösterilir

- **Gerçek Mod**: SMTP credentials doğru tanımlandığında
  - Email gerçekten gönderilir
  - Alıcı email'i alır

## 🔧 Diğer SMTP Sunucuları

### Outlook/Hotmail

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

### Yahoo Mail

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password
```

### Özel SMTP Sunucusu

```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your-password
```

## ⚠️ Önemli Notlar

### Gmail Sınırlamaları

- Günlük gönderim limiti: 500 email/gün (ücretsiz hesap)
- Aynı anda gönderilen email sayısı: 100
- Çok fazla email gönderirseniz hesabınız geçici olarak kısıtlanabilir

### Güvenlik

- **App Password kullanın**, normal şifrenizi kullanmayın
- App Password'u güvenli tutun
- Email gönderim loglarını düzenli kontrol edin

### Spam Önleme

- Email içeriğini profesyonel tutun
- Çok fazla aynı içerik göndermeyin
- Email başlıklarını özelleştirin
- İletişim bilgilerinizi ekleyin

## 🔧 Sorun Giderme

### "Test Modu" Mesajı Alıyorum

**Sorun**: SMTP credentials tanımlı değil veya hatalı

**Çözüm**:
1. `.env.local` dosyasını kontrol edin
2. Tüm SMTP değerlerinin doğru olduğundan emin olun
3. App Password'un doğru kopyalandığından emin olun (boşluk yok)
4. Uygulamayı yeniden başlatın
5. Terminal loglarını kontrol edin

### "Invalid Login" Hatası

**Sorun**: Email veya şifre yanlış

**Çözüm**:
1. Gmail App Password'un doğru olduğundan emin olun
2. Normal şifre yerine App Password kullandığınızdan emin olun
3. 2FA'nın aktif olduğundan emin olun

### "Connection Timeout" Hatası

**Sorun**: SMTP sunucusuna bağlanılamıyor

**Çözüm**:
1. SMTP_HOST ve SMTP_PORT'un doğru olduğundan emin olun
2. Firewall/antivirus ayarlarını kontrol edin
3. İnternet bağlantınızı kontrol edin

### Email Gönderilmiyor Ama Hata Yok

**Sorun**: Email spam klasörüne gidiyor olabilir

**Çözüm**:
1. Alıcının spam klasörünü kontrol etmesini söyleyin
2. Email içeriğini daha profesyonel yapın
3. SPF ve DKIM kayıtlarını kontrol edin (domain email için)

### "Daily Limit Exceeded" Hatası

**Sorun**: Günlük email limitini aştınız

**Çözüm**:
1. 24 saat bekleyin
2. Gmail Workspace hesabı kullanın (daha yüksek limit)
3. Email gönderim sıklığını azaltın

## 📞 Destek

- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)
- [Nodemailer Dokümantasyonu](https://nodemailer.com/)
- [Gmail SMTP Ayarları](https://support.google.com/mail/answer/7126229)

## ✅ Kurulum Kontrol Listesi

- [ ] Gmail 2FA etkinleştirildi
- [ ] App Password oluşturuldu
- [ ] `.env.local` dosyası güncellendi
- [ ] Uygulama yeniden başlatıldı
- [ ] Test email gönderildi ve başarılı oldu

Kurulum tamamlandıktan sonra sistem otomatik olarak gerçek email göndermeye başlayacaktır! 🎉

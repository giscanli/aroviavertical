# WhatsApp Entegrasyonu - Twilio Kurulum Rehberi

Bu rehber, Arovia Smart Lead Automation System'de gerçek WhatsApp mesajları göndermek için Twilio kurulumunu anlatmaktadır.

## 📋 Gereksinimler

- Twilio hesabı (ücretsiz deneme hesabı ile başlayabilirsiniz)
- Doğrulanmış telefon numarası (Twilio Sandbox için)
- Twilio WhatsApp API erişimi

## 🚀 Adım Adım Kurulum

### 1. Twilio Hesabı Oluşturma

1. [Twilio'ya kaydolun](https://www.twilio.com/try-twilio)
2. Hesabınızı doğrulayın (email ve telefon doğrulaması)
3. Dashboard'a giriş yapın

### 2. WhatsApp Sandbox'ı Etkinleştirme

1. Twilio Console'da [Messaging > Try it out > Send a WhatsApp message](https://console.twilio.com/us1/develop/sms/try-it-out/whatsapp-learn) sayfasına gidin
2. **"Join Sandbox"** butonuna tıklayın
3. WhatsApp'ta verilen numaraya mesaj göndererek sandbox'a katılın
   - Örnek: `join <kod>` formatında mesaj gönderin

### 3. API Bilgilerini Alma

1. Twilio Console'da [Account Info](https://console.twilio.com/us1/account/settings) sayfasına gidin
2. Aşağıdaki bilgileri kopyalayın:
   - **Account SID**: `ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   - **Auth Token**: `your_auth_token_here` (göster'i tıklayarak görün)

### 4. WhatsApp Numarasını Bulma

1. [WhatsApp Sandbox](https://console.twilio.com/us1/develop/sms/sandbox) sayfasına gidin
2. **From** kısmındaki numarayı kopyalayın
   - Genellikle: `whatsapp:+14155238886` formatında olur

### 5. Environment Variables Ekleme

`.env.local` dosyanızı açın ve aşağıdaki bilgileri ekleyin:

```env
# Twilio (WhatsApp mesajları için)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

**Önemli:** 
- Değerlerin etrafında tırnak işareti **KULLANMAYIN**
- Boşluk olmamalı
- Gerçek değerleri yazın

### 6. Uygulamayı Yeniden Başlatma

Environment variables değiştiğinde uygulamayı yeniden başlatmanız gerekir:

```bash
# Terminal'de Ctrl+C ile durdurun
# Sonra tekrar başlatın:
npm run dev
```

## 🧪 Test Etme

1. Dashboard'a giriş yapın
2. Firma Listesi'ne gidin
3. Telefon numarası olan bir firma bulun
4. WhatsApp ikonuna (💬) tıklayın
5. Mesaj gönderildiğini kontrol edin

### Test Modu vs Gerçek Mod

- **Test Modu**: Twilio credentials yoksa veya hatalıysa
  - Mesaj gönderilmez
  - Console'a log kaydı yazılır
  - Kullanıcıya bilgilendirme mesajı gösterilir

- **Gerçek Mod**: Twilio credentials doğru tanımlandığında
  - Mesaj gerçekten gönderilir
  - Twilio'dan onay mesajı gelir

## ⚠️ Önemli Notlar

### Sandbox Kısıtlamaları

- **Sadece kayıtlı numaralara mesaj gönderebilirsiniz**
- Sandbox'a katılan numaralar mesaj alabilir
- Production için Twilio'nun onaylı WhatsApp Business hesabı gerekir

### Numara Formatı

Sistem otomatik olarak numaraları düzeltir:
- `0xxx xxx xx xx` → `+90xxx xxx xx xx`
- Türkiye numaraları için `+90` prefix'i otomatik eklenir
- Boşluklar ve özel karakterler temizlenir

### Maliyet

- **Sandbox**: Ücretsiz (sadece test için)
- **Production**: Twilio fiyatlandırmasına göre değişir
  - Genellikle mesaj başına $0.005 - $0.01 arası

## 🔧 Sorun Giderme

### "Test Modu" Mesajı Alıyorum

**Sorun**: Twilio credentials tanımlı değil veya hatalı

**Çözüm**:
1. `.env.local` dosyasını kontrol edin
2. Değerlerin doğru olduğundan emin olun
3. Uygulamayı yeniden başlatın
4. Terminal loglarını kontrol edin

### "Invalid Account SID" Hatası

**Sorun**: Account SID yanlış kopyalanmış

**Çözüm**:
1. Twilio Console'dan Account SID'yi tekrar kopyalayın
2. `.env.local` dosyasını güncelleyin
3. Uygulamayı yeniden başlatın

### Mesaj Gönderilmiyor

**Sorun**: Numara sandbox'a kayıtlı değil veya format yanlış

**Çözüm**:
1. Alıcı numaranın sandbox'a kayıtlı olduğundan emin olun
2. Numara formatını kontrol edin (`+90...` formatında olmalı)
3. Twilio Console'da [Message Logs](https://console.twilio.com/us1/monitor/logs/messages) sayfasından hata detaylarını kontrol edin

### CORS Hatası

**Sorun**: Browser'dan doğrudan API çağrısı yapılıyor

**Çözüm**: 
- Bu sorun normalde görülmez çünkü API çağrıları server-side yapılıyor
- Eğer görürseniz, Next.js middleware'i kontrol edin

## 📞 Destek

- [Twilio Dokümantasyonu](https://www.twilio.com/docs/whatsapp)
- [Twilio Console](https://console.twilio.com)
- [Twilio Support](https://support.twilio.com)

## ✅ Kurulum Kontrol Listesi

- [ ] Twilio hesabı oluşturuldu
- [ ] WhatsApp Sandbox'a katıldım
- [ ] Account SID kopyalandı
- [ ] Auth Token kopyalandı
- [ ] WhatsApp numarası alındı
- [ ] `.env.local` dosyası güncellendi
- [ ] Uygulama yeniden başlatıldı
- [ ] Test mesajı gönderildi ve başarılı oldu

Kurulum tamamlandıktan sonra sistem otomatik olarak gerçek WhatsApp mesajları göndermeye başlayacaktır! 🎉

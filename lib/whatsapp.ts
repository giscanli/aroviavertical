import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';

// Test modu: Credentials yoksa test modunda çalış
const isTestMode = !accountSid || !authToken;
const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

export interface SendWhatsAppParams {
  to: string;
  message: string;
}

export async function sendWhatsApp({ to, message }: SendWhatsAppParams): Promise<{ success: boolean; error?: string }> {
  // Test modunda sadece log kaydı yap, gerçek gönderim yapma
  if (isTestMode || !client) {
    console.log('=== WHATSAPP TEST MODU ===');
    console.log('Alıcı:', to);
    console.log('Mesaj:', message);
    console.log('Not: Twilio credentials tanımlı değil. Gerçek mesaj gönderilmedi.');
    console.log('========================');
    
    // Contact history'ye kaydetmek için başarılı döndür
    return { 
      success: true,
      error: 'Test modu: Twilio credentials tanımlı değil. Mesaj gönderilmedi ancak log kaydı tutuldu.'
    };
  }

  try {
    // WhatsApp numarası formatını düzelt
    let formattedNumber = to.trim();
    
    // Türkiye numaraları için +90 ekle
    if (formattedNumber.startsWith('0')) {
      formattedNumber = '+90' + formattedNumber.substring(1);
    } else if (!formattedNumber.startsWith('+')) {
      formattedNumber = '+90' + formattedNumber;
    }
    
    // Boşlukları ve özel karakterleri temizle
    formattedNumber = formattedNumber.replace(/[\s\-\(\)]/g, '');

    const twilioMessage = await client.messages.create({
      body: message,
      from: whatsappNumber.startsWith('whatsapp:') ? whatsappNumber : `whatsapp:${whatsappNumber}`,
      to: `whatsapp:${formattedNumber}`,
    });

    console.log('WhatsApp mesajı gönderildi:', twilioMessage.sid);
    return { success: true };
  } catch (error: any) {
    console.error('WhatsApp gönderim hatası:', error);
    return { 
      success: false, 
      error: error.message || 'WhatsApp mesajı gönderilemedi' 
    };
  }
}


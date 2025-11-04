import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface GenerateMessageParams {
  companyName: string;
  sector: string;
  contactType: 'email' | 'whatsapp';
}

export async function generateAIMessage({
  companyName,
  sector,
  contactType,
}: GenerateMessageParams): Promise<string> {
  try {
    const context = `
      Arovia markası için dikey LED TV ekranları satan bir şirketin satış ekibisiniz.
      Firma: ${companyName}
      Sektör: ${sector}
      İletişim Tipi: ${contactType === 'email' ? 'E-posta' : 'WhatsApp'}
      
      Bu firmaya özel, profesyonel ama samimi bir mesaj oluştur.
      Mesaj Türkçe olmalı ve Arovia dikey LED ekranlarının avantajlarını vurgulamalı.
    `;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'Sen Arovia Smart Display için profesyonel satış uzmanısın. Türkçe, samimi ve etkili mesajlar yazarsın.',
        },
        {
          role: 'user',
          content: context,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return completion.choices[0].message.content || '';
  } catch (error) {
    console.error('AI mesaj üretim hatası:', error);
    return '';
  }
}


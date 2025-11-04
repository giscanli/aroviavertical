import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import ContactHistory from '@/models/ContactHistory';
import { sendWhatsApp } from '@/lib/whatsapp';
import { replaceTemplateVariables } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { companyId, customMessage } = await request.json();

    const company = await Company.findById(companyId);
    if (!company || !company.phone) {
      return NextResponse.json({ error: 'Firma bulunamadı veya telefon numarası yok' }, { status: 400 });
    }

    const template = customMessage || `
      Merhaba [Firma Adı], ben Arovia Smart Display ekibindenim.
      Dikey LED TV'lerimizle işletmenizin tanıtım alanlarını modernleştirmek ister misiniz?
      Detaylı bilgi için bizimle iletişime geçebilirsiniz.
    `;

    const message = replaceTemplateVariables(template, {
      'Firma Adı': company.name,
    });

    const result = await sendWhatsApp({
      to: company.phone,
      message,
    });

    const contactHistory = await ContactHistory.create({
      companyId: company._id.toString(),
      companyName: company.name,
      contactType: 'whatsapp',
      message,
      status: result.success ? 'sent' : 'failed',
      errorMessage: result.error,
    });

    // Test modunda da başarılı olarak döndür ama mesajı göster
    const isTestMode = result.error && result.error.includes('Test modu');
    
    return NextResponse.json({
      success: result.success,
      message: isTestMode 
        ? 'Test modu: Mesaj gönderilmedi (Twilio credentials gerekli)'
        : result.success 
          ? 'WhatsApp mesajı başarıyla gönderildi' 
          : 'WhatsApp gönderim hatası',
      error: result.error,
      contactHistory,
      isTestMode,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


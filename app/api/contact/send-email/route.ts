import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import ContactHistory from '@/models/ContactHistory';
import { sendEmail, replaceTemplateVariables } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { companyId, templateId, customSubject, customMessage } = await request.json();

    const company = await Company.findById(companyId);
    if (!company || !company.email) {
      return NextResponse.json({ error: 'Firma bulunamadı veya e-posta adresi yok' }, { status: 400 });
    }

    const subject = customSubject || 'İşletmenizi Arovia Dikey Ekranlarla Modernleştirin';
    const template = customMessage || `
      <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #2196F3;">Merhaba [Firma Adı],</h2>
            <p>
              Arovia'nın yeni nesil dikey LED ekran televizyonlarını tanıtmak isteriz.
              [Sektör] işletmenizin menülerinizi, kampanyalarınızı veya hizmetlerinizi
              modern ve etkileyici biçimde gösterebilirsiniz.
            </p>
            <p>
              Detaylı bilgi ve fiyat teklifi için bizimle iletişime geçebilirsiniz.
            </p>
            <p style="margin-top: 30px;">
              Saygılarımızla,<br>
              <strong>Arovia Smart Display Ekibi</strong>
            </p>
          </div>
        </body>
      </html>
    `;

    const html = replaceTemplateVariables(template, {
      'Firma Adı': company.name,
      Sektör: company.sector,
    });

    const result = await sendEmail({
      to: company.email,
      subject: replaceTemplateVariables(subject, {
        'Firma Adı': company.name,
      }),
      html,
      companyName: company.name,
    });

    const contactHistory = await ContactHistory.create({
      companyId: company._id.toString(),
      companyName: company.name,
      contactType: 'email',
      subject,
      message: html,
      status: result.success ? 'sent' : 'failed',
      errorMessage: result.error,
    });

    // Test modunda da başarılı olarak döndür ama mesajı göster
    const isTestMode = result.error && result.error.includes('Test modu');

    return NextResponse.json({
      success: result.success,
      message: isTestMode 
        ? 'Test modu: Email gönderilmedi (SMTP bilgileri gerekli)'
        : result.success 
          ? 'E-posta başarıyla gönderildi' 
          : 'E-posta gönderim hatası',
      error: result.error,
      contactHistory,
      isTestMode,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


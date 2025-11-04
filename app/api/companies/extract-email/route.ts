import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import axios from 'axios';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { companyId } = await request.json();

    const company = await Company.findById(companyId);
    if (!company || !company.website) {
      return NextResponse.json({ error: 'Firma bulunamadı veya web sitesi yok' }, { status: 400 });
    }

    // Website URL'sini düzelt (http/https ekle)
    let websiteUrl = company.website.trim();
    if (!websiteUrl.startsWith('http://') && !websiteUrl.startsWith('https://')) {
      websiteUrl = 'https://' + websiteUrl;
    }

    try {
      // Website'den HTML içeriğini çek
      const response = await axios.get(websiteUrl, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        maxRedirects: 5,
      });

      const html = response.data;
      
      // Email regex pattern
      const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      const emails = html.match(emailPattern) || [];

      // Email'leri temizle ve filtrele
      const validEmails = emails
        .map((email: string) => email.toLowerCase().trim())
        .filter((email: string) => {
          // Görsel/sistem email'lerini filtrele
          const excludePatterns = [
            'example.com',
            'test.com',
            'placeholder',
            'sentry',
            'noreply',
            'no-reply',
            'donotreply',
            'privacy',
            'abuse',
            'postmaster',
            'webmaster',
            'admin',
            'support',
            'info@example',
            '.png',
            '.jpg',
            '.jpeg',
            '.gif',
            '.svg',
            '.css',
            '.js',
          ];
          
          return !excludePatterns.some((pattern) => email.includes(pattern));
        })
        // Tekrarları kaldır
        .filter((email: string, index: number, self: string[]) => self.indexOf(email) === index)
        // En fazla 5 email döndür
        .slice(0, 5);

      if (validEmails.length === 0) {
        return NextResponse.json({
          success: false,
          message: 'Web sitesinde email adresi bulunamadı',
          emails: [],
        });
      }

      // İlk email'i firma kaydına ekle
      const primaryEmail = validEmails[0];
      company.email = primaryEmail;
      await company.save();

      return NextResponse.json({
        success: true,
        message: `${validEmails.length} email adresi bulundu. İlk email otomatik olarak eklendi.`,
        emails: validEmails,
        primaryEmail,
        company,
      });
    } catch (error: any) {
      console.error('Website fetch error:', error.message);
      return NextResponse.json({
        success: false,
        error: error.message || 'Web sitesine erişilemedi',
        message: 'Web sitesine erişim hatası. Lütfen website URL\'sini kontrol edin.',
      }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Extract email error:', error);
    return NextResponse.json({ error: error.message || 'Email çıkarma sırasında bir hata oluştu' }, { status: 500 });
  }
}

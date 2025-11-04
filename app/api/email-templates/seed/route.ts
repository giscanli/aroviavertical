import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import EmailTemplate from '@/models/EmailTemplate';

export async function POST() {
  try {
    await connectDB();

    // Önce şablon var mı kontrol et
    const existingTemplate = await EmailTemplate.findOne({ isDefault: true });
    if (existingTemplate) {
      return NextResponse.json({
        message: 'Varsayılan şablon zaten mevcut',
        template: existingTemplate,
      });
    }

    // Varsayılan şablon oluştur
    const defaultTemplate = await EmailTemplate.create({
      name: 'Varsayılan Tanıtım Şablonu',
      subject: '[Sektör] İşletmeniz İçin Modern Dijital Çözüm: Arovia Dikey LED TV Ekranları',
      body: `Sayın [Firma Adı] Yönetimi,

Arovia olarak, [Sektör] işletmenizin dijital dönüşümüne değer katmak için sizinle iletişime geçmek istiyoruz.

Modern iş dünyasında, müşterilere etkili bir şekilde ulaşmak ve hizmetlerinizi en iyi şekilde sunmak büyük önem taşıyor. Arovia'nın yeni nesil dikey LED TV ekranları, işletmenizin tanıtım ve iletişim stratejilerini güçlendirmek için tasarlanmış profesyonel çözümlerdir.

[Sektör] işletmeniz için öne çıkan özellikler:

• Menü ve Kampanya Görselleri: Ürünlerinizi, menülerinizi ve özel kampanyalarınızı canlı ve etkileyici bir şekilde sunun
• Dinamik İçerik Yönetimi: Ekran içeriklerinizi uzaktan kolayca güncelleyin ve yönetin
• Modern Görünüm: İşletmenize profesyonel ve çağdaş bir kimlik kazandırın
• Yüksek Kalite: Net görüntü kalitesi ile müşteri deneyimini artırın
• Enerji Tasarrufu: Verimli LED teknolojisi ile düşük enerji tüketimi

Özel sektörünüze uygun çözümler ve detaylı bilgi için ekibimiz sizinle iletişime geçmekten memnuniyet duyacaktır.

Detaylı bilgi, ürün katalogu ve özel fiyat teklifi için bizimle iletişime geçebilirsiniz.

Saygılarımızla,
Arovia Smart Display Ekibi

📧 E-posta: info@arovia.com
📞 Telefon: [Telefon Numaranız]
🌐 Web: www.arovia.com`,
      isDefault: true,
    });

    return NextResponse.json({
      message: 'Varsayılan şablon oluşturuldu',
      template: defaultTemplate,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

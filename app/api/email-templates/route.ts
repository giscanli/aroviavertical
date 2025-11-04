import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import EmailTemplate from '@/models/EmailTemplate';

// GET - Tüm şablonları getir
export async function GET() {
  try {
    await connectDB();
    const templates = await EmailTemplate.find().sort({ createdAt: -1 });
    return NextResponse.json({ templates });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - Yeni şablon oluştur
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { name, subject, body, isDefault } = await request.json();

    if (!name || !subject || !body) {
      return NextResponse.json({ error: 'Şablon adı, konu ve içerik gerekli' }, { status: 400 });
    }

    // Eğer varsayılan olarak işaretlenmişse, diğer şablonların varsayılan durumunu kaldır
    if (isDefault) {
      await EmailTemplate.updateMany({}, { $set: { isDefault: false } });
    }

    const template = await EmailTemplate.create({
      name,
      subject,
      body,
      isDefault: isDefault || false,
    });

    return NextResponse.json({ template }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import EmailTemplate from '@/models/EmailTemplate';

// GET - Tek bir şablon getir
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const template = await EmailTemplate.findById(id);

    if (!template) {
      return NextResponse.json({ error: 'Şablon bulunamadı' }, { status: 404 });
    }

    return NextResponse.json({ template });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - Şablonu güncelle
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const { name, subject, body, isDefault } = await request.json();

    if (!name || !subject || !body) {
      return NextResponse.json({ error: 'Şablon adı, konu ve içerik gerekli' }, { status: 400 });
    }

    // Eğer varsayılan olarak işaretlenmişse, diğer şablonların varsayılan durumunu kaldır
    if (isDefault) {
      await EmailTemplate.updateMany({ _id: { $ne: id } }, { $set: { isDefault: false } });
    }

    const template = await EmailTemplate.findByIdAndUpdate(
      id,
      { name, subject, body, isDefault: isDefault || false },
      { new: true, runValidators: true }
    );

    if (!template) {
      return NextResponse.json({ error: 'Şablon bulunamadı' }, { status: 404 });
    }

    return NextResponse.json({ template });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - Şablonu sil
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const template = await EmailTemplate.findByIdAndDelete(id);

    if (!template) {
      return NextResponse.json({ error: 'Şablon bulunamadı' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Şablon silindi', template });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

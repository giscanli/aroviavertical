import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import { generateAIMessage } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { companyId, contactType } = await request.json();

    const company = await Company.findById(companyId);
    if (!company) {
      return NextResponse.json({ error: 'Firma bulunamadı' }, { status: 400 });
    }

    const aiMessage = await generateAIMessage({
      companyName: company.name,
      sector: company.sector,
      contactType: contactType || 'email',
    });

    return NextResponse.json({
      message: aiMessage,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


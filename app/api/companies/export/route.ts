import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import * as XLSX from 'xlsx';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');
    const sector = searchParams.get('sector');
    const status = searchParams.get('status');

    const query: any = {};
    if (city) query.city = new RegExp(city, 'i');
    if (sector) query.sector = new RegExp(sector, 'i');
    if (status) query.status = status;

    const companies = await Company.find(query).sort({ createdAt: -1 });

    const data = companies.map((company) => ({
      'Firma Adı': company.name,
      'Telefon': company.phone || '-',
      'E-posta': company.email || '-',
      'Web Sitesi': company.website || '-',
      'Adres': company.address,
      'Şehir': company.city,
      'Sektör': company.sector,
      'Puan': company.rating || '-',
      'Durum': company.status,
      'Notlar': company.notes || '-',
      'Oluşturulma': company.createdAt.toISOString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Firmalar');

    const excelBuffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(excelBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="arovia-firmalar-${Date.now()}.xlsx"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


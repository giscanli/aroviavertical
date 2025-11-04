import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import ContactHistory from '@/models/ContactHistory';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const companyId = searchParams.get('companyId');
    const contactType = searchParams.get('contactType');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const query: any = {};
    if (companyId) query.companyId = companyId;
    if (contactType) query.contactType = contactType;
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const [history, total] = await Promise.all([
      ContactHistory.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      ContactHistory.countDocuments(query),
    ]);

    return NextResponse.json({
      history,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


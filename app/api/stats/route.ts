import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Company from '@/models/Company';
import ContactHistory from '@/models/ContactHistory';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const [totalCompanies, totalEmails, totalWhatsApp, statusCounts, sectorCounts] = await Promise.all([
      Company.countDocuments(),
      ContactHistory.countDocuments({ contactType: 'email' }),
      ContactHistory.countDocuments({ contactType: 'whatsapp' }),
      Company.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Company.aggregate([
        { $group: { _id: '$sector', count: { $sum: 1 } } },
      ]),
    ]);

    const stats = {
      totalCompanies,
      totalEmails,
      totalWhatsApp,
      totalContacts: totalEmails + totalWhatsApp,
      statusDistribution: statusCounts.reduce((acc: any, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      sectorDistribution: sectorCounts.reduce((acc: any, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
    };

    return NextResponse.json(stats);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


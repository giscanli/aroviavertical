import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await connectDB();

    const adminExists = await User.findOne({ email: 'admin@arovia.com' });

    if (adminExists) {
      return NextResponse.json({ message: 'Admin kullanıcı zaten mevcut' }, { status: 200 });
    }

    const hashedPassword = await bcrypt.hash('password123', 10);

    const admin = await User.create({
      name: 'Admin Kullanıcı',
      email: 'admin@arovia.com',
      password: hashedPassword,
      role: 'admin',
    });

    return NextResponse.json({
      message: 'Admin kullanıcı oluşturuldu',
      user: {
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


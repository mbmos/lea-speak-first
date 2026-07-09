import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Admin login — accepts email + password, returns admin record
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    const admin = await db.admin.findUnique({
      where: { email: email?.toLowerCase().trim() },
      include: { requests: true },
    });

    if (!admin || admin.passwordHash !== password) {
      return NextResponse.json({ error: 'invalid_credentials' }, { status: 401 });
    }
    if (admin.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'account_not_active' }, { status: 403 });
    }

    // Strip password hash from response
    const { passwordHash, ...safe } = admin;
    return NextResponse.json({ admin: safe });
  } catch (e) {
    console.error('admin/login error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

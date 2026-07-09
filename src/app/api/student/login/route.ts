import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Student login — accepts email + a password (we use student code suffix as demo password)
// For demo: password = "lea-student-2025" for all seeded students
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    const student = await db.student.findUnique({
      where: { email: email?.toLowerCase().trim() },
    });

    if (!student || password !== 'lea-student-2025') {
      return NextResponse.json({ error: 'invalid_credentials' }, { status: 401 });
    }
    if (student.status === 'WITHDRAWN') {
      return NextResponse.json({ error: 'account_withdrawn' }, { status: 403 });
    }

    return NextResponse.json({ student });
  } catch (e) {
    console.error('student/login error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

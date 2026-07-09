import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Public enrollment — creates a new student with status ENROLLED
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic validation
    const required = ['firstName', 'lastName', 'email', 'motivation', 'learningGoal'];
    for (const f of required) {
      if (!body[f] || typeof body[f] !== 'string' || body[f].trim().length < 2) {
        return NextResponse.json({ error: `missing_field_${f}` }, { status: 400 });
      }
    }
    if (!body.consent) {
      return NextResponse.json({ error: 'consent_required' }, { status: 400 });
    }

    // Check email uniqueness
    const existing = await db.student.findUnique({ where: { email: body.email.toLowerCase().trim() } });
    if (existing) {
      return NextResponse.json({ error: 'email_already_registered' }, { status: 409 });
    }

    // Generate next code: LEA-2025-XXX
    const count = await db.student.count();
    const code = `LEA-2025-${String(count + 1).padStart(3, '0')}`;

    const student = await db.student.create({
      data: {
        code,
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email: body.email.toLowerCase().trim(),
        phone: body.phone?.trim() || null,
        age: body.age ? Number(body.age) : null,
        city: body.city?.trim() || null,
        occupation: body.occupation?.trim() || null,
        motivation: body.motivation.trim(),
        englishLevel: body.englishLevel || 'A0',
        learningGoal: body.learningGoal.trim(),
        preferredTime: body.preferredTime || null,
        source: body.source || null,
        consent: true,
        status: 'ENROLLED',
      },
    });

    // Initialize progress for all 36 sessions
    const sessions = await db.session.findMany({ select: { id: true } });
    await db.progress.createMany({
      data: sessions.map((s) => ({
        studentId: student.id,
        sessionId: s.id,
        completed: false,
      })),
    });

    return NextResponse.json({ student, code });
  } catch (e) {
    console.error('enroll error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

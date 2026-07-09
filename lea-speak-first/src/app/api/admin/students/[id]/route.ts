import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Student dossier detail
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  try {
    const student = await db.student.findUnique({
      where: { id },
      include: {
        progress: {
          include: { session: { select: { number: true, titleFr: true, titleEn: true, month: true } } },
          orderBy: { session: { number: 'asc' } },
        },
        attendance: {
          include: { session: { select: { number: true, titleFr: true } } },
          orderBy: { session: { number: 'asc' } },
        },
        notes: {
          include: { admin: { select: { name: true, role: true } } },
          orderBy: { createdAt: 'desc' },
        },
        evaluations: {
          include: { evaluator: { select: { name: true } } },
          orderBy: { month: 'asc' },
        },
      },
    });
    if (!student) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    return NextResponse.json({ student });
  } catch (e) {
    console.error('student detail error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

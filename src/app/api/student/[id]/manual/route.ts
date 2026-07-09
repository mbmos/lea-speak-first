import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Reference manual — key expressions + vocabulary by session, all 36
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  try {
    const student = await db.student.findUnique({ where: { id }, select: { id: true } });
    if (!student) return NextResponse.json({ error: 'not_found' }, { status: 404 });

    const sessions = await db.session.findMany({
      orderBy: { number: 'asc' },
      select: {
        number: true,
        month: true,
        titleFr: true,
        titleEn: true,
        keyVocab: true,
        keyExpressions: true,
        whatsappFr: true,
        whatsappEn: true,
      },
    });

    return NextResponse.json({
      sessions: sessions.map((s) => ({
        number: s.number,
        month: s.month,
        titleFr: s.titleFr,
        titleEn: s.titleEn,
        vocabulary: s.keyVocab.split(',').map((v) => v.trim()).filter(Boolean),
        expressions: s.keyExpressions.split('|').map((e) => e.trim()).filter(Boolean),
        whatsappFr: s.whatsappFr,
        whatsappEn: s.whatsappEn,
      })),
    });
  } catch (e) {
    console.error('student manual error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

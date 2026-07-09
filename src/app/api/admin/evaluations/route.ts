import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Create or update an evaluation
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { studentId, evaluatorId, month, scores, overallFr, overallEn } = body;
    if (!studentId || !evaluatorId || !month || !scores) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }

    // Look for existing eval for this student + month
    const existing = await db.evaluation.findFirst({
      where: { studentId, month },
    });

    const data = {
      studentId,
      evaluatorId,
      month,
      greet: Number(scores.greet ?? 0),
      questions: Number(scores.questions ?? 0),
      routine: Number(scores.routine ?? 0),
      family: Number(scores.family ?? 0),
      place: Number(scores.place ?? 0),
      abilities: Number(scores.abilities ?? 0),
      conversation: Number(scores.conversation ?? 0),
      presentation: Number(scores.presentation ?? 0),
      overallFr: overallFr || null,
      overallEn: overallEn || null,
    };

    let evaluation;
    if (existing) {
      evaluation = await db.evaluation.update({ where: { id: existing.id }, data });
    } else {
      evaluation = await db.evaluation.create({ data });
    }
    return NextResponse.json({ evaluation });
  } catch (e) {
    console.error('evaluation POST error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

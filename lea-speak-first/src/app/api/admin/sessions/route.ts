import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// List all 36 sessions with steps
export async function GET() {
  try {
    const sessions = await db.session.findMany({
      orderBy: { number: 'asc' },
      include: { steps: { orderBy: { stepIndex: 'asc' } } },
    });
    return NextResponse.json({ sessions });
  } catch (e) {
    console.error('sessions list error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Single session detail with steps
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  try {
    const session = await db.session.findUnique({
      where: { id },
      include: { steps: { orderBy: { stepIndex: 'asc' } } },
    });
    if (!session) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    return NextResponse.json({ session });
  } catch (e) {
    console.error('session detail error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

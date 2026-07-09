import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Reject a pending admin request — any active admin can reject; request becomes REJECTED.
export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id: requestId } = await ctx.params;
  try {
    const { adminId } = await req.json();
    if (!adminId) return NextResponse.json({ error: 'adminId_required' }, { status: 400 });

    const request = await db.adminRequest.findUnique({
      where: { id: requestId },
      include: { approvals: true },
    });
    if (!request) return NextResponse.json({ error: 'request_not_found' }, { status: 404 });
    if (request.status !== 'PENDING') {
      return NextResponse.json({ error: 'request_already_resolved' }, { status: 409 });
    }

    // Record rejection (idempotent)
    const existing = request.approvals.find((a) => a.adminId === adminId);
    if (!existing) {
      await db.adminApproval.create({
        data: { requestId, adminId, decision: 'REJECTED' },
      });
    } else if (existing.decision !== 'REJECTED') {
      await db.adminApproval.update({
        where: { id: existing.id },
        data: { decision: 'REJECTED' },
      });
    }

    // Mark the request as REJECTED
    await db.adminRequest.update({
      where: { id: requestId },
      data: { status: 'REJECTED', resolvedAt: new Date() },
    });

    return NextResponse.json({ status: 'REJECTED', message: 'Request rejected.' });
  } catch (e) {
    console.error('reject error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

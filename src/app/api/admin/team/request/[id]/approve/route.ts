import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Approve a pending admin request.
// Logic:
//   - Record the approval from this admin (idempotent).
//   - If BOTH active admins (ALPHA + BETA) approved → activate the new admin (status ACTIVE).
//   - If any admin rejected → mark request REJECTED, requester stays PENDING.
export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id: requestId } = await ctx.params;
  try {
    const { adminId } = await req.json();
    if (!adminId) return NextResponse.json({ error: 'adminId_required' }, { status: 400 });

    const request = await db.adminRequest.findUnique({
      where: { id: requestId },
      include: { approvals: true, requester: true },
    });
    if (!request) return NextResponse.json({ error: 'request_not_found' }, { status: 404 });
    if (request.status !== 'PENDING') {
      return NextResponse.json({ error: 'request_already_resolved', status: request.status }, { status: 409 });
    }

    // Record this admin's approval (idempotent)
    const existing = request.approvals.find((a) => a.adminId === adminId);
    if (!existing) {
      await db.adminApproval.create({
        data: { requestId, adminId, decision: 'APPROVED' },
      });
    } else if (existing.decision !== 'APPROVED') {
      await db.adminApproval.update({
        where: { id: existing.id },
        data: { decision: 'APPROVED' },
      });
    }

    // Re-fetch approvals + active admins to evaluate
    const freshRequest = await db.adminRequest.findUnique({
      where: { id: requestId },
      include: { approvals: true },
    });
    if (!freshRequest) return NextResponse.json({ error: 'request_not_found' }, { status: 404 });

    const activeAdmins = await db.admin.findMany({ where: { status: 'ACTIVE' } });
    const approvedByAll = activeAdmins.every((a) =>
      freshRequest.approvals.some((ap) => ap.adminId === a.id && ap.decision === 'APPROVED'),
    );
    const rejectedByAny = activeAdmins.some((a) =>
      freshRequest.approvals.some((ap) => ap.adminId === a.id && ap.decision === 'REJECTED'),
    );

    if (rejectedByAny) {
      await db.adminRequest.update({
        where: { id: requestId },
        data: { status: 'REJECTED', resolvedAt: new Date() },
      });
      return NextResponse.json({ status: 'REJECTED', message: 'Request rejected.' });
    }

    if (approvedByAll) {
      // Activate the new admin
      await db.admin.update({
        where: { id: freshRequest.requesterId },
        data: { status: 'ACTIVE' },
      });
      await db.adminRequest.update({
        where: { id: requestId },
        data: { status: 'APPROVED', resolvedAt: new Date() },
      });
      return NextResponse.json({ status: 'APPROVED', message: 'New trainer activated.' });
    }

    // Still waiting for the other admin
    const awaiting = activeAdmins.filter(
      (a) => !freshRequest.approvals.some((ap) => ap.adminId === a.id && ap.decision !== null),
    );
    return NextResponse.json({
      status: 'PENDING',
      message: `Approved. Still awaiting: ${awaiting.map((a) => a.name).join(', ')}.`,
    });
  } catch (e) {
    console.error('approve error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

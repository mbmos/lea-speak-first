import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Team management — list admins + pending requests with approval state
export async function GET() {
  try {
    const admins = await db.admin.findMany({
      orderBy: [{ role: 'asc' }, { createdAt: 'asc' }],
      include: {
        requests: {
          include: {
            approvals: { include: { admin: { select: { id: true, name: true, role: true } } } },
          },
        },
      },
    });

    // Pending requests = AdminRequest records with status PENDING
    const pendingRequests = await db.adminRequest.findMany({
      where: { status: 'PENDING' },
      include: {
        requester: { select: { id: true, name: true, email: true, bio: true, code: true } },
        approvals: { include: { admin: { select: { id: true, name: true, role: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      admins: admins.map((a) => ({
        id: a.id,
        code: a.code,
        name: a.name,
        email: a.email,
        role: a.role,
        status: a.status,
        bio: a.bio,
        avatarColor: a.avatarColor,
        createdAt: a.createdAt,
      })),
      pendingRequests: pendingRequests.map((r) => ({
        id: r.id,
        reason: r.reason,
        status: r.status,
        createdAt: r.createdAt,
        requester: r.requester,
        approvals: r.approvals.map((ap) => ({
          adminId: ap.adminId,
          adminName: ap.admin.name,
          adminRole: ap.admin.role,
          decision: ap.decision,
        })),
        // Active admins who haven't yet decided
        awaitingDecisionFrom: admins
          .filter((a) => a.status === 'ACTIVE' && !r.approvals.some((ap) => ap.adminId === a.id))
          .map((a) => ({ id: a.id, name: a.name, role: a.role })),
      })),
      activeAdmins: admins.filter((a) => a.status === 'ACTIVE'),
    });
  } catch (e) {
    console.error('team GET error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

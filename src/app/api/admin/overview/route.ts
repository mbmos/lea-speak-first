import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Overview stats for admin dashboard
export async function GET(req: NextRequest) {
  try {
    const [totalStudents, activeStudents, sessionsCount, pendingRequests] = await Promise.all([
      db.student.count({ where: { status: { in: ['ENROLLED', 'ACTIVE'] } } }),
      db.student.count({ where: { status: 'ACTIVE' } }),
      db.session.count(),
      db.adminRequest.count({ where: { status: 'PENDING' } }),
    ]);

    // Average progress: completed sessions / 36
    const completedProgress = await db.progress.count({ where: { completed: true } });
    const totalProgressSlots = await db.progress.count();
    const avgProgress = totalProgressSlots > 0 ? Math.round((completedProgress / totalProgressSlots) * 100) : 0;

    // CECRL distribution (latest level per student)
    const allProgress = await db.progress.findMany({
      where: { completed: true },
      select: { cecrlLevel: true, studentId: true },
    });
    const latestByStudent = new Map<string, string>();
    for (const p of allProgress) {
      if (p.cecrlLevel) latestByStudent.set(p.studentId, p.cecrlLevel);
    }
    const cecrlDist: Record<string, number> = { A0: 0, 'A0+': 0, 'A1-': 0, A1: 0, 'A1+': 0 };
    for (const lvl of latestByStudent.values()) {
      if (cecrlDist[lvl] !== undefined) cecrlDist[lvl]++;
    }

    // Cohort progress by session (1-36)
    const sessions = await db.session.findMany({
      orderBy: { number: 'asc' },
      select: { id: true, number: true, titleFr: true, titleEn: true },
    });
    const progressBySession = await Promise.all(
      sessions.map(async (s) => {
        const done = await db.progress.count({ where: { sessionId: s.id, completed: true } });
        return { session: s.number, title: s.titleFr, done };
      }),
    );

    // Recent activity: last 5 notes
    const recentNotes = await db.note.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        student: { select: { firstName: true, lastName: true, code: true } },
        admin: { select: { name: true } },
      },
    });

    return NextResponse.json({
      stats: {
        totalStudents,
        activeStudents,
        sessionsDelivered: Math.min(sessionsCount, 12),
        sessionsTotal: sessionsCount,
        avgProgress,
        pendingRequests,
      },
      cecrlDist,
      progressBySession,
      recentNotes: recentNotes.map((n) => ({
        id: n.id,
        student: `${n.student.firstName} ${n.student.lastName}`,
        studentCode: n.student.code,
        admin: n.admin.name,
        content: n.content,
        category: n.category,
        createdAt: n.createdAt,
      })),
    });
  } catch (e) {
    console.error('admin/overview error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

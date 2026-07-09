import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// Student dashboard — aggregates progress, attendance, next session, CECRL trajectory
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  try {
    const student = await db.student.findUnique({
      where: { id },
      include: {
        progress: {
          include: { session: { select: { number: true, titleFr: true, titleEn: true, month: true, dayLabel: true } } },
          orderBy: { session: { number: 'asc' } },
        },
        attendance: {
          include: { session: { select: { number: true, titleFr: true } } },
        },
        evaluations: {
          include: { evaluator: { select: { name: true } } },
          orderBy: { month: 'asc' },
        },
      },
    });
    if (!student) return NextResponse.json({ error: 'not_found' }, { status: 404 });

    const completedCount = student.progress.filter((p) => p.completed).length;
    const cecrlLevels = student.progress.filter((p) => p.completed && p.cecrlLevel).map((p) => p.cecrlLevel!);
    const latestCecrl = cecrlLevels.length > 0 ? cecrlLevels[cecrlLevels.length - 1] : 'A0';
    const totalOral = student.progress.reduce((acc, p) => acc + (p.oralMinutes || 0), 0);
    const present = student.attendance.filter((a) => a.status === 'PRESENT').length;
    const late = student.attendance.filter((a) => a.status === 'LATE').length;
    const totalAttendance = student.attendance.length;
    const attendanceRate = totalAttendance > 0 ? Math.round(((present + late * 0.5) / totalAttendance) * 100) : 0;

    // Next session = first not-yet-completed session
    const nextProgress = student.progress.find((p) => !p.completed);
    const nextSession = nextProgress ? nextProgress.session : null;

    return NextResponse.json({
      student: {
        id: student.id,
        code: student.code,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        phone: student.phone,
        age: student.age,
        city: student.city,
        occupation: student.occupation,
        motivation: student.motivation,
        englishLevel: student.englishLevel,
        learningGoal: student.learningGoal,
        preferredTime: student.preferredTime,
        source: student.source,
        enrolledAt: student.enrolledAt,
        status: student.status,
      },
      stats: {
        completedSessions: completedCount,
        totalSessions: 36,
        percent: Math.round((completedCount / 36) * 100),
        currentCecrl: latestCecrl,
        oralMinutes: totalOral,
        attendanceRate,
      },
      progressByMonth: [1, 2, 3].map((m) => {
        const sessionsInMonth = student.progress.filter((p) => p.session.month === m);
        const done = sessionsInMonth.filter((p) => p.completed).length;
        return { month: m, done, total: sessionsInMonth.length };
      }),
      sessions: student.progress.map((p) => ({
        number: p.session.number,
        titleFr: p.session.titleFr,
        titleEn: p.session.titleEn,
        month: p.session.month,
        dayLabel: p.session.dayLabel,
        completed: p.completed,
        cecrlLevel: p.cecrlLevel,
        score: p.score,
        oralMinutes: p.oralMinutes,
      })),
      nextSession: nextSession
        ? {
            number: nextSession.number,
            titleFr: nextSession.titleFr,
            titleEn: nextSession.titleEn,
            dayLabel: nextSession.dayLabel,
            month: nextSession.month,
          }
        : null,
      evaluations: student.evaluations,
    });
  } catch (e) {
    console.error('student dashboard error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

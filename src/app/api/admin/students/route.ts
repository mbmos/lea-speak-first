import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

// List all students with computed progress summary
export async function GET() {
  try {
    const students = await db.student.findMany({
      orderBy: { enrolledAt: 'desc' },
      include: {
        progress: { select: { completed: true, cecrlLevel: true, oralMinutes: true } },
        attendance: { select: { status: true } },
      },
    });

    const result = students.map((s) => {
      const completed = s.progress.filter((p) => p.completed).length;
      const cecrlLevels = s.progress.filter((p) => p.completed && p.cecrlLevel).map((p) => p.cecrlLevel!);
      const latestCecrl = cecrlLevels.length > 0 ? cecrlLevels[cecrlLevels.length - 1] : 'A0';
      const totalOral = s.progress.reduce((acc, p) => acc + (p.oralMinutes || 0), 0);
      const present = s.attendance.filter((a) => a.status === 'PRESENT').length;
      const late = s.attendance.filter((a) => a.status === 'LATE').length;
      const totalAttendance = s.attendance.length;
      const attendanceRate = totalAttendance > 0 ? Math.round(((present + late * 0.5) / totalAttendance) * 100) : 0;

      return {
        id: s.id,
        code: s.code,
        firstName: s.firstName,
        lastName: s.lastName,
        email: s.email,
        phone: s.phone,
        age: s.age,
        city: s.city,
        occupation: s.occupation,
        motivation: s.motivation,
        englishLevel: s.englishLevel,
        learningGoal: s.learningGoal,
        preferredTime: s.preferredTime,
        source: s.source,
        status: s.status,
        enrolledAt: s.enrolledAt,
        progress: {
          completed,
          total: 36,
          percent: Math.round((completed / 36) * 100),
          cecrl: latestCecrl,
          oralMinutes: totalOral,
          attendanceRate,
        },
      };
    });

    return NextResponse.json({ students: result });
  } catch (e) {
    console.error('admin/students error', e);
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}

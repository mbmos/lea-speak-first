// LEA Speak First™ — Seed script
// Run with: bun run /home/z/my-project/scripts/seed.ts

import { PrismaClient } from '@prisma/client';
import { SESSIONS } from './curriculum';

const db = new PrismaClient();

async function main() {
  console.log('🌱 Seeding LEA Speak First™ database...');

  // Clean slate
  await db.adminApproval.deleteMany();
  await db.adminRequest.deleteMany();
  await db.note.deleteMany();
  await db.attendance.deleteMany();
  await db.progress.deleteMany();
  await db.evaluation.deleteMany();
  await db.sessionStep.deleteMany();
  await db.session.deleteMany();
  await db.student.deleteMany();
  await db.admin.deleteMany();
  console.log('  ✓ Cleaned existing data');

  // ============================================================
  // 1. ADMINS — Alpha (primary) + Beta (secondary)
  // ============================================================
  const alpha = await db.admin.create({
    data: {
      code: 'FORMATEUR-ALPHA',
      name: 'Mbaruku Kahambilo',
      email: 'alpha@lea-academy.com',
      passwordHash: 'lea-admin-2025',
      role: 'ALPHA',
      status: 'ACTIVE',
      bio: 'Formateur principal & co-fondateur de LEA Speak First™. Spécialiste de la pédagogie immersive.',
      avatarColor: '#0F1E3D',
    },
  });

  const beta = await db.admin.create({
    data: {
      code: 'FORMATEUR-BETA',
      name: 'Amini Thierry Muhindo',
      email: 'beta@lea-academy.com',
      passwordHash: 'lea-admin-2025',
      role: 'BETA',
      status: 'ACTIVE',
      bio: 'Formateur secondaire & concepteur du programme. Expert CECRL et évaluation.',
      avatarColor: '#C9A14A',
    },
  });
  console.log('  ✓ Created admins: Alpha + Beta');

  // ============================================================
  // 2. SESSIONS + STEPS (36 sessions, 7-step or 5-step each)
  // ============================================================
  for (const s of SESSIONS) {
    await db.session.create({
      data: {
        number: s.number,
        month: s.month,
        week: s.week,
        dayLabel: s.dayLabel,
        titleEn: s.titleEn,
        titleFr: s.titleFr,
        objectivesFr: s.objectivesFr,
        objectivesEn: s.objectivesEn,
        template: s.template,
        themeFr: s.themeFr || null,
        themeEn: s.themeEn || null,
        connectsToFr: s.connectsToFr || null,
        connectsToEn: s.connectsToEn || null,
        whatsappFr: s.whatsappFr,
        whatsappEn: s.whatsappEn,
        keyVocab: s.keyVocab,
        keyExpressions: s.keyExpressions,
        realLifeSimFr: s.realLifeSimFr,
        realLifeSimEn: s.realLifeSimEn,
        steps: {
          create: s.steps.map(step => ({
            stepIndex: step.stepIndex,
            stepName: step.stepName,
            startMin: step.startMin,
            endMin: step.endMin,
            durationMin: step.durationMin,
            contentFr: step.contentFr,
            contentEn: step.contentEn,
            trainerNote: step.trainerNote || null,
            iconKey: step.iconKey,
          })),
        },
      },
    });
  }
  console.log(`  ✓ Created ${SESSIONS.length} sessions with steps`);

  // ============================================================
  // 3. DEMO STUDENTS (4 profiles + 1 pending admin request)
  // ============================================================
  const students = [
    {
      code: 'LEA-2025-001',
      firstName: 'Grace',
      lastName: 'Mukamana',
      email: 'grace.mukamana@example.com',
      phone: '+250 788 100 200',
      age: 24,
      city: 'Goma',
      occupation: 'Étudiante en commerce',
      motivation: 'Je veux parler anglais pour mes études à l\'étranger.',
      englishLevel: 'A0',
      learningGoal: 'Converser couramment en voyage',
      preferredTime: 'Soir',
      source: 'Instagram',
      consent: true,
      status: 'ACTIVE',
    },
    {
      code: 'LEA-2025-002',
      firstName: 'Patrick',
      lastName: 'Bizimana',
      email: 'patrick.bizimana@example.com',
      phone: '+250 788 200 300',
      age: 31,
      city: 'Kigali',
      occupation: 'Manager logistique',
      motivation: 'Mon entreprise travaille avec des partenaires anglophones.',
      englishLevel: 'A0',
      learningGoal: 'Emails et réunions professionnelles',
      preferredTime: 'Matin',
      source: 'Collègue',
      consent: true,
      status: 'ACTIVE',
    },
    {
      code: 'LEA-2025-003',
      firstName: 'Aline',
      lastName: 'Uwase',
      email: 'aline.uwase@example.com',
      phone: '+250 788 300 400',
      age: 19,
      city: 'Butembo',
      occupation: 'Élève terminale',
      motivation: 'Je prépare des études en informatique au Canada.',
      englishLevel: 'A0',
      learningGoal: 'IELTS / études à l\'étranger',
      preferredTime: 'Week-end',
      source: 'Affiche université',
      consent: true,
      status: 'ACTIVE',
    },
    {
      code: 'LEA-2025-004',
      firstName: 'Eric',
      lastName: 'Nshuti',
      email: 'eric.nshuti@example.com',
      phone: '+250 788 400 500',
      age: 28,
      city: 'Bukavu',
      occupation: 'Infirmier',
      motivation: 'Je veux travailler dans des ONG internationales.',
      englishLevel: 'A0',
      learningGoal: 'Anglais médical et humanitaire',
      preferredTime: 'Soir',
      source: 'WhatsApp',
      consent: true,
      status: 'ACTIVE',
    },
  ];

  for (const s of students) {
    const student = await db.student.create({ data: s });

    // Create progress entries for first 6 sessions (month 1 partially done)
    for (let i = 1; i <= 36; i++) {
      const completed = i <= 4;
      const cecrl = i <= 2 ? 'A0' : i <= 4 ? 'A0+' : null;
      const score = i <= 2 ? 60 : i <= 4 ? 70 : null;
      const oral = i <= 4 ? 80 + i * 5 : 0;
      await db.progress.create({
        data: {
          studentId: student.id,
          sessionId: (await db.session.findUnique({ where: { number: i } }))!.id,
          completed,
          cecrlLevel: cecrl,
          score,
          oralMinutes: oral,
        },
      });
    }

    // Attendance for first 4 sessions
    for (let i = 1; i <= 4; i++) {
      const session = await db.session.findUnique({ where: { number: i } });
      if (!session) continue;
      await db.attendance.create({
        data: {
          studentId: student.id,
          sessionId: session.id,
          status: i === 3 && student.code === 'LEA-2025-003' ? 'LATE' : 'PRESENT',
          note: i === 3 && student.code === 'LEA-2025-003' ? 'Arrivée 15 min en retard' : null,
        },
      });
    }
  }
  console.log('  ✓ Created 4 demo students with progress + attendance');

  // ============================================================
  // 4. NOTES (sample notes from admins on students)
  // ============================================================
  const grace = await db.student.findUnique({ where: { code: 'LEA-2025-001' } });
  const patrick = await db.student.findUnique({ where: { code: 'LEA-2025-002' } });
  const aline = await db.student.findUnique({ where: { code: 'LEA-2025-003' } });
  const eric = await db.student.findUnique({ where: { code: 'LEA-2025-004' } });

  if (grace && patrick && aline && eric) {
    await db.note.createMany({
      data: [
        { studentId: grace.id, adminId: alpha.id, content: 'Très motivée, parle déjà avec assurance. Bonne prononciation de base.', category: 'PRAISE' },
        { studentId: grace.id, adminId: beta.id, content: 'Travailleur le défi WhatsApp chaque soir. Excellent engagement.', category: 'PROGRESS' },
        { studentId: patrick.id, adminId: alpha.id, content: 'Timide au début mais progress rapidement. Bien à l\'aise sur les présentations.', category: 'PROGRESS' },
        { studentId: aline.id, adminId: beta.id, content: 'En retard à la session 3. Lui rappeler l\'importance de la ponctualité.', category: 'CONCERN' },
        { studentId: eric.id, adminId: alpha.id, content: 'Pertinent en vocabulaire médical. Pourrait partager ses connaissances en classe.', category: 'GENERAL' },
      ],
    });
    console.log('  ✓ Created sample admin notes');
  }

  // ============================================================
  // 5. EVALUATION (Month 1 rubric for Grace as example)
  // ============================================================
  if (grace) {
    await db.evaluation.create({
      data: {
        studentId: grace.id,
        evaluatorId: alpha.id,
        month: 1,
        greet: 3,
        questions: 3,
        routine: 2,
        family: 3,
        place: 2,
        abilities: 2,
        conversation: 2,
        presentation: 2,
        overallFr: 'Excellent démarrage. À poursuivre sur la description et les capacités.',
        overallEn: 'Excellent start. Continue working on description and abilities.',
      },
    });
    console.log('  ✓ Created month-1 evaluation for Grace');
  }

  // ============================================================
  // 6. ADMIN REQUEST (dual approval demo — 1 of 2 approved)
  // ============================================================
  // Eric wants to become a co-trainer. Alpha approved, Beta pending.
  // We need an "Admin" record for Eric as PENDING — but he's already a student.
  // For demo simplicity: create a new pending Admin (not linked to student record).
  const ericAdminRequest = await db.admin.create({
    data: {
      code: 'FORMATEUR-PENDING-ERIC',
      name: 'Eric Nshuti (candidat formateur)',
      email: 'eric.trainer@lea-academy.com',
      passwordHash: 'pending',
      role: 'TEAM',
      status: 'PENDING',
      bio: 'Infirmier bilingue souhaitant rejoindre l\'équipe pédagogique pour les cours spécialisés.',
      avatarColor: '#5A6B8C',
    },
  });

  await db.adminRequest.create({
    data: {
      requesterId: ericAdminRequest.id,
      reason: 'Je souhaite devenir formateur LEA pour les cours d\'anglais médical et humanitaire, mon domaine de compétence.',
      status: 'PENDING',
      approvals: {
        create: [{
          adminId: alpha.id,
          decision: 'APPROVED',
        }],
      },
    },
  });
  console.log('  ✓ Created pending admin request (Eric, approved by Alpha, awaiting Beta)');

  console.log('\n✅ Seed completed successfully!');
  console.log('   Admins: Alpha (alpha@lea-academy.com / lea-admin-2025), Beta (beta@lea-academy.com / lea-admin-2025)');
  console.log('   Students: LEA-2025-001 to 004 (login: student@lea-academy.com / student password: lea-student-2025)');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

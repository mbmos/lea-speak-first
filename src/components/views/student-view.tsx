'use client';

import { useI18n } from '@/components/i18n-provider';
import { BrandHeader } from '@/components/brand-header';
import { useApp } from '@/lib/store';
import { StudentProgressTab } from '@/components/student/progress-tab';
import { StudentProfileTab } from '@/components/student/profile-tab';
import { StudentManualTab } from '@/components/student/manual-tab';
import { StudentTipsTab } from '@/components/student/tips-tab';
import { TrendingUp, User, BookOpen, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StudentView({ studentId, tab }: { studentId: string; tab: string }) {
  const { t } = useI18n();
  const { goStudent } = useApp();

  const tabs = [
    { id: 'progress', label: t('studentProgress'), icon: TrendingUp },
    { id: 'profile', label: t('studentProfile'), icon: User },
    { id: 'manual', label: t('studentManual'), icon: BookOpen },
    { id: 'tips', label: t('studentTips'), icon: Lightbulb },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen">
      <BrandHeader />
      <nav className="bg-white border-b border-border sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-2 sm:px-4 flex overflow-x-auto lea-scroll">
          {tabs.map((tb) => {
            const Icon = tb.icon;
            const active = tab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => goStudent(studentId, tb.id)}
                className={cn(
                  'flex items-center gap-2 px-4 sm:px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors',
                  active
                    ? 'border-[#C9A14A] text-[#0F1E3D]'
                    : 'border-transparent text-muted-foreground hover:text-[#0F1E3D] hover:border-border',
                )}
              >
                <Icon className="w-4 h-4" />
                {tb.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 bg-secondary/20">
        {tab === 'progress' && <StudentProgressTab studentId={studentId} />}
        {tab === 'profile' && <StudentProfileTab studentId={studentId} />}
        {tab === 'manual' && <StudentManualTab studentId={studentId} />}
        {tab === 'tips' && <StudentTipsTab />}
      </main>
    </div>
  );
}

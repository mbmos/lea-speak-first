'use client';

import { useI18n } from '@/components/i18n-provider';
import { BrandHeader } from '@/components/brand-header';
import { useApp } from '@/lib/store';
import { AdminOverviewTab } from '@/components/admin/overview-tab';
import { AdminRosterTab } from '@/components/admin/roster-tab';
import { AdminProgramTab } from '@/components/admin/program-tab';
import { AdminTeamTab } from '@/components/admin/team-tab';
import { AdminEvalTab } from '@/components/admin/eval-tab';
import { BarChart3, Users, BookOpen, UsersRound, ClipboardCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AdminView({ adminId, tab }: { adminId: string; tab: string }) {
  const { t } = useI18n();
  const { goAdmin } = useApp();

  const tabs = [
    { id: 'overview', label: t('adminOverview'), icon: BarChart3 },
    { id: 'roster', label: t('adminRoster'), icon: Users },
    { id: 'program', label: t('adminProgram'), icon: BookOpen },
    { id: 'team', label: t('adminTeam'), icon: UsersRound },
    { id: 'eval', label: t('adminEval'), icon: ClipboardCheck },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen">
      <BrandHeader variant="dark" />
      <nav className="bg-[#0F1E3D] border-b border-white/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 flex overflow-x-auto lea-scroll">
          {tabs.map((tb) => {
            const Icon = tb.icon;
            const active = tab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => goAdmin(adminId, tb.id)}
                className={cn(
                  'flex items-center gap-2 px-4 sm:px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors',
                  active
                    ? 'border-[#C9A14A] text-[#E5C77A]'
                    : 'border-transparent text-white/70 hover:text-white hover:border-white/20',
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
        {tab === 'overview' && <AdminOverviewTab />}
        {tab === 'roster' && <AdminRosterTab adminId={adminId} />}
        {tab === 'program' && <AdminProgramTab />}
        {tab === 'team' && <AdminTeamTab adminId={adminId} />}
        {tab === 'eval' && <AdminEvalTab adminId={adminId} />}
      </main>
    </div>
  );
}

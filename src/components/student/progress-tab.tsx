'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Clock, Mic, Calendar, Target, ArrowRight } from 'lucide-react';

const cecrlColors: Record<string, string> = {
  A0: '#0F1E3D', 'A0+': '#1F3260', 'A1-': '#5A6B8C', A1: '#C9A14A', 'A1+': '#E5C77A',
};

export function StudentProgressTab({ studentId }: { studentId: string }) {
  const { t, lang } = useI18n();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/student/${studentId}/dashboard`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [studentId]);

  if (loading || !data) {
    return <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}</div>;
  }

  const s = data.student;
  const st = data.stats;
  const cecrlOrder = ['A0', 'A0+', 'A1-', 'A1', 'A1+'];
  const currentIdx = cecrlOrder.indexOf(st.currentCecrl);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
      {/* Welcome banner */}
      <Card className="border-border overflow-hidden">
        <div className="lea-hero-navy text-white p-5 sm:p-6 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#E5C77A] mb-1">{t('welcomeBack')}</div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">{s.firstName} {s.lastName}</h2>
            <div className="text-sm text-white/70 mt-1">{s.code}</div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-widest text-[#E5C77A] mb-1">{t('yourLevel')}</div>
            <div className="font-serif text-4xl font-bold" style={{ color: '#E5C77A' }}>{st.currentCecrl}</div>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { icon: Target, label: t('sessionsCompleted_'), value: `${st.completedSessions} / ${st.totalSessions}`, color: '#0F1E3D' },
          { icon: Clock, label: t('oralPracticeHours'), value: `${Math.round(st.oralMinutes / 60)}h ${st.oralMinutes % 60}m`, color: '#C9A14A' },
          { icon: Mic, label: t('attendance'), value: `${st.attendanceRate}%`, color: '#1F3260' },
          { icon: ArrowRight, label: lang === 'fr' ? 'Progression' : 'Progress', value: `${st.percent}%`, color: '#5A6B8C' },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <Card key={i} className="border-border lea-card-hover">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{card.label}</div>
                    <div className="font-serif text-2xl font-bold text-[#0F1E3D]">{card.value}</div>
                  </div>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${card.color}15` }}>
                    <Icon className="w-4.5 h-4.5" style={{ color: card.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* A0 → A1 trajectory */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('yourTrajectory')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 sm:gap-4 mb-2">
            {cecrlOrder.map((lvl, i) => {
              const reached = i <= currentIdx;
              const isCurrent = i === currentIdx;
              return (
                <div key={lvl} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-serif font-bold text-sm sm:text-base transition-all ${
                      isCurrent ? 'ring-4 ring-[#C9A14A]/30 scale-110' : ''
                    }`}
                    style={{
                      background: reached ? cecrlColors[lvl] : 'transparent',
                      color: reached ? 'white' : '#5A6B8C',
                      border: reached ? 'none' : `2px solid #E5DCC4`,
                    }}
                  >
                    {lvl}
                  </div>
                  {i < cecrlOrder.length - 1 && (
                    <div className="hidden sm:block absolute" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="relative h-1.5 bg-secondary rounded-full overflow-hidden mt-2">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#0F1E3D] via-[#5A6B8C] to-[#C9A14A] transition-all duration-500"
              style={{ width: `${(currentIdx / (cecrlOrder.length - 1)) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* By month */}
      <div className="grid sm:grid-cols-3 gap-3">
        {data.progressByMonth.map((m: any) => (
          <Card key={m.month} className="border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-semibold text-[#0F1E3D]">{t('month')} {m.month}</div>
                <Badge variant="outline" className="text-xs">{m.done}/{m.total}</Badge>
              </div>
              <Progress value={m.total > 0 ? (m.done / m.total) * 100 : 0} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Next session */}
      {data.nextSession && (
        <Card className="border-[#C9A14A] bg-[#C9A14A]/8">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#C9A14A] flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-[#0F1E3D]" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-[#A07F2C] font-semibold mb-0.5">{t('nextSession')}</div>
              <div className="font-serif font-bold text-[#0F1E3D]">
                {t('session')} {data.nextSession.number} — {lang === 'fr' ? data.nextSession.titleFr : data.nextSession.titleEn}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{data.nextSession.dayLabel}</div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Session grid */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-lg text-[#0F1E3D]">{lang === 'fr' ? 'Détail des sessions' : 'Sessions detail'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {data.sessions.map((sess: any) => (
              <div
                key={sess.number}
                title={`${t('session')} ${sess.number}: ${lang === 'fr' ? sess.titleFr : sess.titleEn}\n${sess.completed ? '✓ ' + (sess.cecrlLevel || 'done') : 'pending'}`}
                className={`aspect-square rounded text-[10px] sm:text-xs flex items-center justify-center font-bold cursor-help transition-all ${
                  sess.completed
                    ? 'bg-[#C9A14A] text-[#0F1E3D] hover:scale-110'
                    : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                }`}
              >
                {sess.number}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

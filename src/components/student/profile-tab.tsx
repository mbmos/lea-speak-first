'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Calendar, Briefcase, Target, Clock, Sparkles } from 'lucide-react';

export function StudentProfileTab({ studentId }: { studentId: string }) {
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
    return <div className="max-w-4xl mx-auto p-6 space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  }

  const s = data.student;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5">
      {/* Header card */}
      <Card className="border-border overflow-hidden">
        <div className="bg-[#0F1E3D] p-5 sm:p-6 text-white flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#C9A14A] text-[#0F1E3D] flex items-center justify-center font-serif text-2xl font-bold flex-shrink-0">
            {s.firstName[0]}{s.lastName[0]}
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold">{s.firstName} {s.lastName}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-mono text-xs text-[#E5C77A]">{s.code}</span>
              <span className="text-white/40 text-xs">·</span>
              <span className="text-white/70 text-sm">{s.email}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Personal info */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('personalInfo')}</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-3">
          {[
            { icon: Mail, label: t('email'), value: s.email },
            { icon: Phone, label: t('phone'), value: s.phone || '—' },
            { icon: Calendar, label: t('age'), value: s.age ? `${s.age} ${lang === 'fr' ? 'ans' : 'years'}` : '—' },
            { icon: MapPin, label: t('city'), value: s.city || '—' },
            { icon: Briefcase, label: t('occupation'), value: s.occupation || '—' },
            { icon: Calendar, label: t('enrolledOn'), value: new Date(s.enrolledAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US') },
          ].map((row, i) => {
            const Icon = row.icon;
            return (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/40">
                <div className="w-9 h-9 rounded-lg bg-[#0F1E3D] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#C9A14A]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{row.label}</div>
                  <div className="text-sm font-medium text-[#0F1E3D] truncate">{row.value}</div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Learning profile */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('learningProfile')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="px-3 py-2 rounded-lg bg-[#0F1E3D] text-white">
              <div className="text-[10px] uppercase tracking-widest text-[#C9A14A]">{t('englishLevel')}</div>
              <div className="font-bold">{s.englishLevel}</div>
            </div>
            {s.preferredTime && (
              <div className="px-3 py-2 rounded-lg bg-[#C9A14A]/15 border border-[#C9A14A]/30">
                <div className="text-[10px] uppercase tracking-widest text-[#A07F2C]">{t('preferredTime')}</div>
                <div className="font-bold text-[#0F1E3D]">{s.preferredTime}</div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-lg bg-secondary/40">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> {t('motivation')}
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{s.motivation}</p>
          </div>

          <div className="p-4 rounded-lg bg-[#C9A14A]/8 border border-[#C9A14A]/30">
            <div className="text-xs uppercase tracking-widest text-[#A07F2C] mb-2 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" /> {t('myGoals')}
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">{s.learningGoal}</p>
          </div>
        </CardContent>
      </Card>

      {/* Evaluations */}
      {data.evaluations && data.evaluations.length > 0 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('evaluationsHistory')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.evaluations.map((ev: any) => {
              const total = ev.greet + ev.questions + ev.routine + ev.family + ev.place + ev.abilities + ev.conversation + ev.presentation;
              return (
                <div key={ev.id} className="p-4 rounded-lg bg-secondary/40">
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                    <div className="font-semibold text-[#0F1E3D] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C9A14A]" />
                      {t('month')} {ev.month}
                    </div>
                    <Badge variant="outline" className="font-mono">{total}/32</Badge>
                  </div>
                  {ev.overallFr && (
                    <p className="text-sm text-foreground/80 italic">"{lang === 'fr' ? ev.overallFr : ev.overallEn || ev.overallFr}"</p>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookOpen, Waves as Wave, MessageSquareText, Brain, Users, Globe, Trophy, Lightbulb, Clock, Link2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const stepIcons: Record<string, any> = {
  wave: Wave, book: BookOpen, message: MessageSquareText, brain: Brain,
  users: Users, globe: Globe, trophy: Trophy,
};

const monthColors = { 1: '#0F1E3D', 2: '#1F3260', 3: '#C9A14A' };

export function AdminProgramTab() {
  const { t, lang } = useI18n();
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    fetch('/api/admin/sessions')
      .then((r) => r.json())
      .then((d) => { setSessions(d.sessions); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      <div className="grid sm:grid-cols-3 gap-3">
        {[1, 2, 3].map((m) => {
          const ms = sessions.filter((s) => s.month === m);
          return (
            <Card key={m} className="overflow-hidden border-border">
              <div className="px-4 py-2.5 text-white text-sm font-serif font-bold flex items-center justify-between" style={{ background: monthColors[m as 1 | 2 | 3] }}>
                <span>{m === 1 ? t('month1') : m === 2 ? t('month2') : t('month3')}</span>
                <span className="text-xs opacity-70">{ms.length} sessions</span>
              </div>
              <CardContent className="p-3 text-xs text-muted-foreground">
                {m === 1 && (lang === 'fr' ? 'Fondations : 7 étapes, 2h, template immuable.' : 'Foundations: 7 steps, 2h, immutable template.')}
                {m === 2 && (lang === 'fr' ? 'Connexion : 7 étapes, 2h, approfondissement.' : 'Connecting: 7 steps, 2h, deepening.')}
                {m === 3 && (lang === 'fr' ? 'Pratique orale : 5 étapes, 2h, 0% théorie.' : 'Oral practice: 5 steps, 2h, 0% theory.')}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {loading ? (
        <div className="grid gap-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : (
        <div className="space-y-4">
          {[1, 2, 3].map((m) => (
            <div key={m}>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-semibold">
                {m === 1 ? t('month1') : m === 2 ? t('month2') : t('month3')}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {sessions.filter((s) => s.month === m).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelected(s)}
                    className="text-left"
                  >
                    <Card className="lea-card-hover border-border h-full">
                      <CardContent className="p-4 flex flex-col gap-2 h-full">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                              style={{ background: `${monthColors[m as 1 | 2 | 3]}15`, color: monthColors[m as 1 | 2 | 3] }}
                            >
                              {s.number}
                            </div>
                            <Badge variant="outline" className="text-[10px] uppercase">{s.template === '7-STEP' ? t('template7') : t('template5')}</Badge>
                          </div>
                          <span className="text-[10px] text-muted-foreground">{s.dayLabel}</span>
                        </div>
                        <div className="font-serif font-bold text-[#0F1E3D] text-sm leading-snug">{lang === 'fr' ? s.titleFr : s.titleEn}</div>
                        {s.themeFr && (
                          <div className="text-xs text-muted-foreground italic">{lang === 'fr' ? s.themeFr : s.themeEn}</div>
                        )}
                      </CardContent>
                    </Card>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <SessionDetailDialog session={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

function SessionDetailDialog({ session, onClose }: { session: any; onClose: () => void }) {
  const { t, lang } = useI18n();
  const color = monthColors[session.month as 1 | 2 | 3];

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto lea-scroll">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-1">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-serif font-bold text-lg flex-shrink-0"
              style={{ background: color }}
            >
              {session.number}
            </div>
            <div>
              <DialogTitle className="font-serif text-xl text-[#0F1E3D] leading-tight">
                {lang === 'fr' ? session.titleFr : session.titleEn}
              </DialogTitle>
              <DialogDescription className="text-xs">{session.dayLabel} · {session.template === '7-STEP' ? t('template7') : t('template5')} · {session.durationMin} min</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Theme + connects */}
          {session.themeFr && (
            <div className="p-3 rounded-lg bg-[#C9A14A]/10 border border-[#C9A14A]/30 flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-[#A07F2C] mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <b className="text-[#0F1E3D]">{t('theme')}:</b> {lang === 'fr' ? session.themeFr : session.themeEn}
              </div>
            </div>
          )}
          {session.connectsToFr && (
            <div className="p-3 rounded-lg bg-secondary/50 flex items-start gap-2">
              <Link2 className="w-4 h-4 text-[#5A6B8C] mt-0.5 flex-shrink-0" />
              <div className="text-sm text-foreground/80">
                <b>{t('connectsTo')}:</b> {lang === 'fr' ? session.connectsToFr : session.connectsToEn}
              </div>
            </div>
          )}

          {/* Objectives */}
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 font-semibold">{t('objectives')}</div>
            <p className="text-sm text-foreground/90 leading-relaxed">{lang === 'fr' ? session.objectivesFr : session.objectivesEn}</p>
          </div>

          {/* Key vocab + expressions */}
          <div className="grid sm:grid-cols-2 gap-3">
            <Card className="border-border"><CardContent className="p-3">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-semibold">{t('keyVocab')}</div>
              <div className="flex flex-wrap gap-1.5">
                {session.keyVocab.split(',').map((v: string, i: number) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-[#0F1E3D] text-white text-xs">{v.trim()}</span>
                ))}
              </div>
            </CardContent></Card>
            <Card className="border-border"><CardContent className="p-3">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-semibold">{t('keyExpressions')}</div>
              <ul className="space-y-1 text-sm">
                {session.keyExpressions.split('|').map((e: string, i: number) => (
                  <li key={i} className="font-mono text-[#0F1E3D]">"{e.trim()}"</li>
                ))}
              </ul>
            </CardContent></Card>
          </div>

          {/* Real-life sim */}
          <Card className="border-border bg-secondary/40"><CardContent className="p-3">
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1 font-semibold flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> {t('realLifeSim')}</div>
            <p className="text-sm text-foreground/90">{lang === 'fr' ? session.realLifeSimFr : session.realLifeSimEn}</p>
          </CardContent></Card>

          {/* WhatsApp challenge */}
          <Card className="border-[#C9A14A] bg-[#C9A14A]/8"><CardContent className="p-3">
            <div className="text-xs uppercase tracking-widest text-[#A07F2C] mb-1 font-semibold flex items-center gap-1.5"><Trophy className="w-3.5 h-3.5" /> {t('whatsappChallenge')}</div>
            <p className="text-sm text-foreground/90">{lang === 'fr' ? session.whatsappFr : session.whatsappEn}</p>
          </CardContent></Card>

          {/* Minute-by-minute schedule */}
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {t('minuteByMinute')}
            </div>
            <div className="space-y-2">
              {session.steps.map((step: any, i: number) => {
                const Icon = stepIcons[step.iconKey] || Wave;
                return (
                  <div key={i} className="flex gap-3 p-3 rounded-lg border border-border bg-card">
                    <div className="flex flex-col items-center pt-1">
                      <div className="w-8 h-8 rounded-full bg-[#0F1E3D] text-[#C9A14A] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      {i < session.steps.length - 1 && <div className="w-px h-full bg-border mt-1" />}
                    </div>
                    <div className="flex-1 min-w-0 pb-2">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="font-semibold text-sm text-[#0F1E3D]">{step.stepName}</div>
                        <div className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                          {String(Math.floor(step.startMin / 60)).padStart(2, '0')}h{String(step.startMin % 60).padStart(2, '0')} → {String(Math.floor(step.endMin / 60)).padStart(2, '0')}h{String(step.endMin % 60).padStart(2, '0')} · {step.durationMin}min
                        </div>
                      </div>
                      <p className="text-sm text-foreground/80 mb-2">{lang === 'fr' ? step.contentFr : step.contentEn}</p>
                      {step.trainerNote && (
                        <div className="mt-2 p-2 rounded bg-[#C9A14A]/10 border-l-3 border-[#C9A14A] text-xs text-foreground/80 flex gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-[#A07F2C] flex-shrink-0 mt-0.5" />
                          <div><b className="text-[#A07F2C]">{t('trainerNotes')}:</b> {step.trainerNote}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

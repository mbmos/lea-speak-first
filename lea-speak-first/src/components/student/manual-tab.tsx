'use client';

import { useEffect, useState, useMemo } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, MessageCircle, BookOpen } from 'lucide-react';

const monthColors: Record<number, string> = { 1: '#0F1E3D', 2: '#1F3260', 3: '#C9A14A' };

export function StudentManualTab({ studentId }: { studentId: string }) {
  const { t, lang } = useI18n();
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(`/api/student/${studentId}/manual`)
      .then((r) => r.json())
      .then((d) => { setSessions(d.sessions); setLoading(false); })
      .catch(() => setLoading(false));
  }, [studentId]);

  const filtered = useMemo(() => {
    if (!search) return sessions;
    const q = search.toLowerCase();
    return sessions.filter((s) =>
      s.titleFr.toLowerCase().includes(q) ||
      s.titleEn.toLowerCase().includes(q) ||
      s.vocabulary.some((v: string) => v.toLowerCase().includes(q)) ||
      s.expressions.some((e: string) => e.toLowerCase().includes(q)) ||
      String(s.number) === q
    );
  }, [sessions, search]);

  if (loading) {
    return <div className="max-w-5xl mx-auto p-6 space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
      <Card className="border-border bg-secondary/40">
        <CardContent className="p-4 flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-[#C9A14A] flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-serif font-bold text-[#0F1E3D]">{t('studentManual')}</div>
            <p className="text-sm text-muted-foreground mt-0.5">{t('manualIntro')}</p>
          </div>
        </CardContent>
      </Card>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder={t('searchSession')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((s) => (
          <Card key={s.number} className="border-border lea-card-hover">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-serif font-bold flex-shrink-0"
                    style={{ background: monthColors[s.month] }}
                  >
                    {s.number}
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif font-bold text-[#0F1E3D] leading-tight">
                      {lang === 'fr' ? s.titleFr : s.titleEn}
                    </div>
                    <div className="text-xs text-muted-foreground">{t('month')} {s.month}</div>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {/* Vocabulary */}
                <div className="p-3 rounded-lg bg-secondary/40">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5 font-semibold">
                    <BookOpen className="w-3.5 h-3.5" /> {t('keyVocab')}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.vocabulary.map((v: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#0F1E3D] text-white text-xs">{v}</span>
                    ))}
                  </div>
                </div>

                {/* Expressions */}
                <div className="p-3 rounded-lg bg-[#C9A14A]/8 border border-[#C9A14A]/30">
                  <div className="text-xs uppercase tracking-widest text-[#A07F2C] mb-2 flex items-center gap-1.5 font-semibold">
                    <MessageCircle className="w-3.5 h-3.5" /> {t('keyExpressions')}
                  </div>
                  <ul className="space-y-1 text-sm">
                    {s.expressions.map((e: string, i: number) => (
                      <li key={i} className="font-mono text-[#0F1E3D] text-sm">"{e}"</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* WhatsApp challenge */}
              <div className="p-3 rounded-lg bg-[#0F1E3D] text-white">
                <div className="text-xs uppercase tracking-widest text-[#E5C77A] mb-1 flex items-center gap-1.5 font-semibold">
                  <MessageCircle className="w-3.5 h-3.5" /> {t('whatsappChallenge')}
                </div>
                <p className="text-sm text-white/90">{lang === 'fr' ? s.whatsappFr : s.whatsappEn}</p>
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <Card className="border-border border-dashed">
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              {lang === 'fr' ? 'Aucune session trouvée.' : 'No sessions found.'}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardCheck, Save } from 'lucide-react';
import { toast } from 'sonner';

const criteriaKeys = ['greet', 'questions', 'routine', 'family', 'place', 'abilities', 'conversation', 'presentation'] as const;
type Criterion = typeof criteriaKeys[number];

const scoreLabels = ['Not yet', 'Emerging', 'Developing', 'Competent', 'Fluent'];
const scoreColors = ['#B23A2A', '#E07A6A', '#C9A14A', '#5A6B8C', '#0F1E3D'];

export function AdminEvalTab({ adminId }: { adminId: string }) {
  const { t, lang } = useI18n();
  const [students, setStudents] = useState<{ id: string; name: string; code: string }[]>([]);
  const [month, setMonth] = useState('1');
  const [selected, setSelected] = useState<string>('');
  const [existing, setExisting] = useState<any | null>(null);
  const [scores, setScores] = useState<Record<Criterion, number>>({
    greet: 0, questions: 0, routine: 0, family: 0, place: 0, abilities: 0, conversation: 0, presentation: 0,
  });
  const [overallFr, setOverallFr] = useState('');
  const [overallEn, setOverallEn] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/students')
      .then((r) => r.json())
      .then((d) => {
        setStudents(d.students.map((s: any) => ({ id: s.id, name: `${s.firstName} ${s.lastName}`, code: s.code })));
        setLoading(false);
      });
  }, []);

  // Load existing eval when student/month changes
  useEffect(() => {
    if (!selected) return;
    setExisting(null);
    setScores({ greet: 0, questions: 0, routine: 0, family: 0, place: 0, abilities: 0, conversation: 0, presentation: 0 });
    setOverallFr(''); setOverallEn('');
    fetch(`/api/admin/students/${selected}`)
      .then((r) => r.json())
      .then((d) => {
        const ev = d.student.evaluations.find((e: any) => e.month === Number(month));
        if (ev) {
          setExisting(ev);
          setScores({
            greet: ev.greet, questions: ev.questions, routine: ev.routine, family: ev.family,
            place: ev.place, abilities: ev.abilities, conversation: ev.conversation, presentation: ev.presentation,
          });
          setOverallFr(ev.overallFr || '');
          setOverallEn(ev.overallEn || '');
        }
      });
  }, [selected, month]);

  const total = criteriaKeys.reduce((acc, k) => acc + scores[k], 0);
  const max = 32;

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/evaluations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: selected,
          evaluatorId: adminId,
          month: Number(month),
          scores,
          overallFr,
          overallEn,
        }),
      });
      if (res.ok) {
        toast.success(lang === 'fr' ? 'Évaluation enregistrée' : 'Evaluation saved');
        const d = await res.json();
        setExisting(d.evaluation);
      } else {
        toast.error(lang === 'fr' ? 'Erreur' : 'Error');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="max-w-5xl mx-auto p-6 space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-xl text-[#0F1E3D] flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#C9A14A]" />
            {t('evaluationRubric')}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{t('rubricDesc')}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>{t('selectStudent')}</Label>
              <Select value={selected} onValueChange={setSelected}>
                <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>
                  {students.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name} — {s.code}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t('selectMonth')}</Label>
              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{t('month')} 1</SelectItem>
                  <SelectItem value="2">{t('month')} 2</SelectItem>
                  <SelectItem value="3">{t('month')} 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {selected ? (
            <>
              {/* Score grid */}
              <div className="space-y-2">
                {criteriaKeys.map((c) => (
                  <div key={c} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                    <div className="flex-1 text-sm font-medium text-[#0F1E3D]">{t(`criterion_${c}` as any)}</div>
                    <div className="flex gap-1">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <button
                          key={n}
                          onClick={() => setScores((s) => ({ ...s, [c]: n }))}
                          className="w-8 h-8 rounded text-xs font-bold transition-all"
                          style={{
                            background: scores[c] === n ? scoreColors[n] : 'transparent',
                            color: scores[c] === n ? 'white' : '#5A6B8C',
                            border: `1px solid ${scores[c] === n ? scoreColors[n] : '#E5DCC4'}`,
                          }}
                          title={scoreLabels[n]}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                    <div className="w-20 text-xs text-muted-foreground text-right">{scoreLabels[scores[c]]}</div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="p-3 rounded-lg bg-[#0F1E3D] text-white flex items-center justify-between">
                <div className="text-sm">{t('score')}</div>
                <div className="font-serif text-2xl font-bold">
                  <span style={{ color: '#C9A14A' }}>{total}</span>
                  <span className="text-white/50 text-base"> / {max}</span>
                </div>
              </div>

              {/* Overall comment */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Commentaire (FR)</Label>
                  <Textarea rows={2} value={overallFr} onChange={(e) => setOverallFr(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Comment (EN)</Label>
                  <Textarea rows={2} value={overallEn} onChange={(e) => setOverallEn(e.target.value)} />
                </div>
              </div>

              <Button
                onClick={save}
                disabled={saving}
                className="bg-[#C9A14A] hover:bg-[#A07F2C] text-[#0F1E3D] gap-2 font-semibold"
              >
                <Save className="w-4 h-4" />
                {existing ? (lang === 'fr' ? 'Mettre à jour' : 'Update') : t('saveEvaluation')}
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-6">{t('selectStudent')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

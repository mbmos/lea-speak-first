'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { Search, Eye, Plus, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { toast } from 'sonner';

type Row = {
  id: string; code: string; firstName: string; lastName: string; email: string; phone: string | null;
  age: number | null; city: string | null; occupation: string | null; motivation: string;
  englishLevel: string; learningGoal: string; preferredTime: string | null; source: string | null;
  status: string; enrolledAt: string;
  progress: { completed: number; total: number; percent: number; cecrl: string; oralMinutes: number; attendanceRate: number; };
};

const statusColors: Record<string, string> = {
  ENROLLED: 'bg-[#5A6B8C]/15 text-[#5A6B8C]',
  ACTIVE: 'bg-[#C9A14A]/15 text-[#A07F2C]',
  COMPLETED: 'bg-green-100 text-green-700',
  PAUSED: 'bg-orange-100 text-orange-700',
  WITHDRAWN: 'bg-red-100 text-red-700',
};

const cecrlColors: Record<string, string> = {
  A0: '#0F1E3D', 'A0+': '#1F3260', 'A1-': '#5A6B8C', A1: '#C9A14A', 'A1+': '#E5C77A',
};

export function AdminRosterTab({ adminId }: { adminId: string }) {
  const { t, lang } = useI18n();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/students')
      .then((r) => r.json())
      .then((d) => { setRows(d.students); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = rows.filter((r) => {
    if (statusFilter !== 'ALL' && r.status !== statusFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        r.firstName.toLowerCase().includes(q) ||
        r.lastName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('search') + '...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[170px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">{t('all')}</SelectItem>
            <SelectItem value="ENROLLED">Enrolled</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="PAUSED">Paused</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
        </div>
      ) : (
        <Card className="border-border overflow-hidden">
          <div className="overflow-x-auto lea-scroll">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="text-left px-4 py-3">{t('studentCode')}</th>
                  <th className="text-left px-4 py-3">{t('studentName')}</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">{t('status')}</th>
                  <th className="text-left px-4 py-3">{t('cecrlLevel')}</th>
                  <th className="text-left px-4 py-3 hidden lg:table-cell">{t('attendance')}</th>
                  <th className="text-left px-4 py-3 min-w-[120px]">{lang === 'fr' ? 'Progression' : 'Progress'}</th>
                  <th className="text-right px-4 py-3">{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-t border-border hover:bg-secondary/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.code}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0F1E3D] text-[#C9A14A] flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {r.firstName[0]}{r.lastName[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-[#0F1E3D]">{r.firstName} {r.lastName}</div>
                          <div className="text-xs text-muted-foreground">{r.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${statusColors[r.status] || ''}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2.5 py-0.5 rounded font-mono text-xs font-bold text-white" style={{ background: cecrlColors[r.progress.cecrl] || '#5A6B8C' }}>
                        {r.progress.cecrl}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm font-semibold">{r.progress.attendanceRate}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <Progress value={r.progress.percent} className="h-1.5" />
                        <div className="text-xs text-muted-foreground">{r.progress.completed}/{r.progress.total}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedId(r.id)} className="gap-1.5">
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">{t('viewDossier')}</span>
                      </Button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground text-sm">
                      {lang === 'fr' ? 'Aucun étudiant trouvé.' : 'No students found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {selectedId && (
        <StudentDossierDialog studentId={selectedId} adminId={adminId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}

function StudentDossierDialog({ studentId, adminId, onClose }: { studentId: string; adminId: string; onClose: () => void }) {
  const { t, lang } = useI18n();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [newNote, setNewNote] = useState('');
  const [noteCategory, setNoteCategory] = useState('GENERAL');
  const [saving, setSaving] = useState(false);

  const load = () => {
    fetch(`/api/admin/students/${studentId}`)
      .then((r) => r.json())
      .then((d) => { setData(d.student); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, [studentId]);

  const addNote = async () => {
    if (newNote.trim().length < 2) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/students/${studentId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId, content: newNote, category: noteCategory }),
      });
      if (res.ok) {
        toast.success(lang === 'fr' ? 'Note ajoutée' : 'Note added');
        setNewNote('');
        load();
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteNote = async (noteId: string) => {
    if (!confirm(lang === 'fr' ? 'Supprimer cette note ?' : 'Delete this note?')) return;
    await fetch(`/api/admin/students/${studentId}/notes?noteId=${noteId}`, { method: 'DELETE' });
    load();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto lea-scroll">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-[#0F1E3D]">{t('dossier')}</DialogTitle>
          <DialogDescription>{lang === 'fr' ? 'Profil complet, progression et notes du formateur.' : 'Full profile, progress and trainer notes.'}</DialogDescription>
        </DialogHeader>

        {loading || !data ? (
          <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 rounded-lg" />)}</div>
        ) : (
          <div className="space-y-5">
            {/* Identity */}
            <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary/40">
              <div className="w-14 h-14 rounded-full bg-[#0F1E3D] text-[#C9A14A] flex items-center justify-center text-lg font-bold flex-shrink-0">
                {data.firstName[0]}{data.lastName[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-serif text-xl font-bold text-[#0F1E3D]">{data.firstName} {data.lastName}</h3>
                  <Badge variant="outline" className="font-mono">{data.code}</Badge>
                  <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${statusColors[data.status] || ''}`}>{data.status}</span>
                </div>
                <div className="mt-2 grid sm:grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {data.email}</div>
                  {data.phone && <div className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {data.phone}</div>}
                  {data.age && <div>{data.age} {lang === 'fr' ? 'ans' : 'years old'}</div>}
                  {data.city && <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {data.city}</div>}
                  {data.occupation && <div>{data.occupation}</div>}
                  <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {lang === 'fr' ? 'Inscrit le' : 'Enrolled'} {new Date(data.enrolledAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</div>
                </div>
              </div>
            </div>

            {/* Motivation & goal */}
            <div className="grid sm:grid-cols-2 gap-3">
              <Card className="border-border"><CardContent className="p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{lang === 'fr' ? 'Motivation' : 'Motivation'}</div>
                <p className="text-sm text-foreground/90">{data.motivation}</p>
              </CardContent></Card>
              <Card className="border-border"><CardContent className="p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{lang === 'fr' ? 'Objectif' : 'Goal'}</div>
                <p className="text-sm text-foreground/90">{data.learningGoal}</p>
              </CardContent></Card>
            </div>

            {/* Progress overview */}
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('progressBySession')}</div>
                <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 gap-1">
                  {data.progress.map((p: any, i: number) => (
                    <div
                      key={i}
                      title={`S${p.session.number} — ${p.session.titleFr}\n${p.completed ? '✓ ' + (p.cecrlLevel || 'done') : 'pending'}`}
                      className={`aspect-square rounded text-[9px] flex items-center justify-center font-bold cursor-help ${
                        p.completed ? 'bg-[#C9A14A] text-[#0F1E3D]' : 'bg-secondary text-muted-foreground'
                      }`}
                    >
                      {p.session.number}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Evaluations history */}
            {data.evaluations.length > 0 && (
              <Card className="border-border">
                <CardContent className="p-4">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('evaluationsHistory')}</div>
                  <div className="space-y-2">
                    {data.evaluations.map((ev: any) => {
                      const total = ev.greet + ev.questions + ev.routine + ev.family + ev.place + ev.abilities + ev.conversation + ev.presentation;
                      const max = 32;
                      return (
                        <div key={ev.id} className="p-3 rounded bg-secondary/40">
                          <div className="flex items-center justify-between mb-1">
                            <div className="text-sm font-semibold text-[#0F1E3D]">{t('month')} {ev.month}</div>
                            <div className="text-xs text-muted-foreground">{total}/{max} · {ev.evaluator.name}</div>
                          </div>
                          {ev.overallFr && <p className="text-xs text-foreground/70">{lang === 'fr' ? ev.overallFr : ev.overallEn || ev.overallFr}</p>}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Notes */}
            <Card className="border-border">
              <CardContent className="p-4 space-y-3">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{t('notes')}</div>

                {data.notes.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">{t('noNotes')}</p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto lea-scroll">
                    {data.notes.map((n: any) => (
                      <div key={n.id} className="p-3 rounded-lg bg-secondary/40 group">
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-[10px] uppercase">{n.category}</Badge>
                            <span className="text-xs text-muted-foreground">{n.admin.name} · {new Date(n.createdAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</span>
                          </div>
                          <button
                            onClick={() => deleteNote(n.id)}
                            className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-sm text-foreground/90">{n.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add note */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <div className="flex gap-2 items-center">
                    <Select value={noteCategory} onValueChange={setNoteCategory}>
                      <SelectTrigger className="w-[150px] h-9"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GENERAL">General</SelectItem>
                        <SelectItem value="PROGRESS">Progress</SelectItem>
                        <SelectItem value="PRAISE">Praise</SelectItem>
                        <SelectItem value="CONCERN">Concern</SelectItem>
                        <SelectItem value="BEHAVIOR">Behavior</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea
                    rows={2}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder={t('noteContent')}
                  />
                  <Button
                    onClick={addNote}
                    disabled={saving || newNote.trim().length < 2}
                    size="sm"
                    className="bg-[#0F1E3D] hover:bg-[#1F3260] text-white gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    {t('addNote')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

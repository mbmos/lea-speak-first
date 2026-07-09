'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, CheckCircle2, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid,
} from 'recharts';

type Stats = {
  totalStudents: number;
  activeStudents: number;
  sessionsDelivered: number;
  sessionsTotal: number;
  avgProgress: number;
  pendingRequests: number;
};
type RecentNote = {
  id: string;
  student: string;
  studentCode: string;
  admin: string;
  content: string;
  category: string;
  createdAt: string;
};

export function AdminOverviewTab() {
  const { t, lang } = useI18n();
  const [stats, setStats] = useState<Stats | null>(null);
  const [cecrl, setCecrl] = useState<Record<string, number>>({});
  const [cohort, setCohort] = useState<{ session: number; title: string; done: number }[]>([]);
  const [recent, setRecent] = useState<RecentNote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then((r) => r.json())
      .then((d) => {
        setStats(d.stats);
        setCecrl(d.cecrlDist);
        setCohort(d.progressBySession);
        setRecent(d.recentNotes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-4 sm:p-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        <Skeleton className="h-72 rounded-xl col-span-full" />
      </div>
    );
  }

  const statsCards = [
    { icon: Users, label: t('totalStudents'), value: stats?.totalStudents ?? 0, color: '#0F1E3D' },
    { icon: CheckCircle2, label: t('activeStudents'), value: stats?.activeStudents ?? 0, color: '#C9A14A' },
    { icon: Clock, label: t('sessionsCompleted'), value: `${stats?.sessionsDelivered ?? 0} / ${stats?.sessionsTotal ?? 36}`, color: '#1F3260' },
    { icon: TrendingUp, label: t('avgProgress'), value: `${stats?.avgProgress ?? 0}%`, color: '#5A6B8C' },
  ];

  const cecrlData = Object.entries(cecrl).map(([name, value]) => ({ name, value }));
  const cecrlColors: Record<string, string> = {
    A0: '#0F1E3D', 'A0+': '#1F3260', 'A1-': '#5A6B8C', A1: '#C9A14A', 'A1+': '#E5C77A',
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-5">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((s, i) => {
          const Icon = s.icon;
          return (
            <Card key={i} className="lea-card-hover border-border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{s.label}</div>
                    <div className="font-serif text-3xl font-bold text-[#0F1E3D]">{s.value}</div>
                  </div>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {stats?.pendingRequests ? (
        <Card className="border-[#C9A14A] bg-[#C9A14A]/8">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#A07F2C] flex-shrink-0" />
            <div className="text-sm">
              <b className="text-[#0F1E3D]">{stats.pendingRequests}</b>{' '}
              {lang === 'fr' ? 'requête(s) d\'ajout de formateur en attente d\'approbation. Voir l\'onglet Équipe.' : 'pending trainer approval request(s). See Team tab.'}
            </div>
          </CardContent>
        </Card>
      ) : null}

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border">
          <CardHeader>
            <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('cohortProgress')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cohort} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DCC4" vertical={false} />
                <XAxis dataKey="session" tick={{ fontSize: 11, fill: '#5A6B8C' }} />
                <YAxis tick={{ fontSize: 11, fill: '#5A6B8C' }} domain={[0, 30]} />
                <Tooltip
                  contentStyle={{ background: '#0F1E3D', border: 'none', borderRadius: 8, color: 'white', fontSize: 12 }}
                  labelStyle={{ color: '#C9A14A' }}
                  formatter={(v: number, _n, p: any) => [`${v} ${lang === 'fr' ? 'étudiants' : 'students'}`, p?.payload?.title]}
                />
                <Bar dataKey="done" fill="#C9A14A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('cecrlDistribution')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={cecrlData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={40}
                  label={(e: any) => e.value > 0 ? `${e.name}: ${e.value}` : ''}
                  labelLine={false}
                >
                  {cecrlData.map((entry, i) => (
                    <Cell key={i} fill={cecrlColors[entry.name] || '#5A6B8C'} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0F1E3D', border: 'none', borderRadius: 8, color: 'white', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="font-serif text-lg text-[#0F1E3D]">{t('recentActivity')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">{lang === 'fr' ? 'Aucune activité récente.' : 'No recent activity.'}</p>
          ) : (
            recent.map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40 hover:bg-secondary transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#0F1E3D] text-[#C9A14A] flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {n.student.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <div className="text-sm font-semibold text-[#0F1E3D]">{n.student}</div>
                    <div className="text-xs text-muted-foreground">{new Date(n.createdAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{n.studentCode} · {n.admin}</div>
                  <div className="text-sm text-foreground/80">{n.content}</div>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

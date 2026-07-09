'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Shield, Crown, UserCheck, Clock, CheckCircle2, XCircle, AlertCircle, UserPlus } from 'lucide-react';
import { toast } from 'sonner';

type Admin = { id: string; code: string; name: string; email: string; role: string; status: string; bio: string | null; avatarColor: string; createdAt: string };
type PendingReq = {
  id: string; reason: string; status: string; createdAt: string;
  requester: { id: string; name: string; email: string; bio: string | null; code: string };
  approvals: { adminId: string; adminName: string; adminRole: string; decision: string }[];
  awaitingDecisionFrom: { id: string; name: string; role: string }[];
};

const roleMeta: Record<string, { label: string; icon: any; color: string }> = {
  ALPHA: { label: 'Alpha', icon: Crown, color: '#0F1E3D' },
  BETA: { label: 'Beta', icon: Shield, color: '#1F3260' },
  TEAM: { label: 'Team', icon: UserCheck, color: '#5A6B8C' },
};

export function AdminTeamTab({ adminId }: { adminId: string }) {
  const { t, lang } = useI18n();
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [pending, setPending] = useState<PendingReq[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);

  const load = () => {
    fetch('/api/admin/team')
      .then((r) => r.json())
      .then((d) => {
        setAdmins(d.admins);
        setPending(d.pendingRequests);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const approve = async (reqId: string) => {
    setActing(reqId);
    try {
      const res = await fetch(`/api/admin/team/request/${reqId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId }),
      });
      const data = await res.json();
      if (data.status === 'APPROVED') {
        toast.success(lang === 'fr' ? 'Nouveau formateur activé !' : 'New trainer activated!');
      } else if (data.status === 'REJECTED') {
        toast.error(lang === 'fr' ? 'Requête rejetée.' : 'Request rejected.');
      } else {
        toast.info(data.message || (lang === 'fr' ? 'Approbation enregistrée. En attente du 2e formateur.' : 'Approval recorded. Waiting for 2nd trainer.'));
      }
      load();
    } finally {
      setActing(null);
    }
  };

  const reject = async (reqId: string) => {
    if (!confirm(lang === 'fr' ? 'Rejeter cette requête ?' : 'Reject this request?')) return;
    setActing(reqId);
    try {
      await fetch(`/api/admin/team/request/${reqId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId }),
      });
      toast.error(lang === 'fr' ? 'Requête rejetée.' : 'Request rejected.');
      load();
    } finally {
      setActing(null);
    }
  };

  if (loading) {
    return <div className="max-w-5xl mx-auto p-6 space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Active team */}
      <section>
        <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3 font-semibold flex items-center gap-2">
          <UserCheck className="w-4 h-4" />
          {t('teamMembers')}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {admins.filter((a) => a.status === 'ACTIVE').map((a) => {
            const meta = roleMeta[a.role] || roleMeta.TEAM;
            const Icon = meta.icon;
            return (
              <Card key={a.id} className="border-border lea-card-hover">
                <CardContent className="p-4 flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-serif font-bold flex-shrink-0"
                    style={{ background: a.avatarColor || meta.color }}
                  >
                    {a.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="font-semibold text-[#0F1E3D]">{a.name}</div>
                      <Badge variant="outline" className="text-[10px] gap-1">
                        <Icon className="w-3 h-3" style={{ color: meta.color }} />
                        {meta.label}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{a.email}</div>
                    {a.bio && <p className="text-xs text-foreground/70 mt-2 line-clamp-2">{a.bio}</p>}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pending requests */}
      <section>
        <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3 font-semibold flex items-center gap-2">
          <Clock className="w-4 h-4" />
          {t('pendingRequests')}
          {pending.length > 0 && <Badge className="bg-[#C9A14A] text-[#0F1E3D]">{pending.length}</Badge>}
        </div>

        {pending.length === 0 ? (
          <Card className="border-border border-dashed">
            <CardContent className="p-8 text-center text-sm text-muted-foreground">
              {lang === 'fr' ? 'Aucune requête d\'ajout de formateur en attente.' : 'No pending trainer addition requests.'}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {pending.map((r) => {
              const approvedBy = r.approvals.filter((a) => a.decision === 'APPROVED');
              const rejectedBy = r.approvals.find((a) => a.decision === 'REJECTED');
              const awaiting = r.awaitingDecisionFrom;

              return (
                <Card key={r.id} className="border-[#C9A14A]/40">
                  <CardContent className="p-4 space-y-3">
                    {/* Requester */}
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#5A6B8C] text-white flex items-center justify-center font-serif font-bold flex-shrink-0">
                        {r.requester.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <div className="font-semibold text-[#0F1E3D]">{r.requester.name}</div>
                          <Badge variant="outline" className="text-[10px] font-mono">{r.requester.code}</Badge>
                          <Badge className="bg-orange-100 text-orange-700 text-[10px]">{t('awaiting')}</Badge>
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">{r.requester.email}</div>
                        {r.requester.bio && <p className="text-xs text-foreground/70 mt-2">{r.requester.bio}</p>}
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="p-3 rounded-lg bg-secondary/40">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-semibold">{t('requestReason')}</div>
                      <p className="text-sm text-foreground/90">{r.reason}</p>
                    </div>

                    {/* Dual approval state */}
                    <div className="p-3 rounded-lg bg-[#0F1E3D]/5 border border-[#0F1E3D]/10">
                      <div className="text-xs text-foreground/80 mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-[#A07F2C]" />
                        {t('dualApprovalRequired')}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {admins.filter((a) => a.status === 'ACTIVE').map((a) => {
                          const ap = r.approvals.find((x) => x.adminId === a.id);
                          const meta = roleMeta[a.role] || roleMeta.TEAM;
                          return (
                            <div key={a.id} className="flex items-center gap-2 p-2 rounded bg-card border border-border">
                              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: a.avatarColor || meta.color }}>
                                {a.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                              </div>
                              <div className="flex-1 min-w-0 text-xs">
                                <div className="font-semibold text-[#0F1E3D]">{a.name}</div>
                                <div className="text-[10px] text-muted-foreground">{meta.label}</div>
                              </div>
                              {ap?.decision === 'APPROVED' ? (
                                <span className="text-xs flex items-center gap-1 text-green-600 font-semibold"><CheckCircle2 className="w-4 h-4" /> {t('approved')}</span>
                              ) : ap?.decision === 'REJECTED' ? (
                                <span className="text-xs flex items-center gap-1 text-red-600 font-semibold"><XCircle className="w-4 h-4" /> {t('rejected')}</span>
                              ) : (
                                <span className="text-xs flex items-center gap-1 text-orange-500 font-semibold"><Clock className="w-4 h-4" /> {t('awaiting')}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action buttons — only show for admins who haven't decided yet */}
                    {awaiting.some((a) => a.id === adminId) && (
                      <div className="flex gap-2 pt-1">
                        <Button
                          onClick={() => approve(r.id)}
                          disabled={acting === r.id}
                          size="sm"
                          className="bg-green-700 hover:bg-green-800 text-white gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          {t('approve')}
                        </Button>
                        <Button
                          onClick={() => reject(r.id)}
                          disabled={acting === r.id}
                          size="sm"
                          variant="outline"
                          className="border-red-300 text-red-700 hover:bg-red-50 gap-1.5"
                        >
                          <XCircle className="w-4 h-4" />
                          {t('reject')}
                        </Button>
                      </div>
                    )}

                    {/* Resolved state */}
                    {rejectedBy && (
                      <div className="text-xs text-red-600 italic flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" />
                        {lang === 'fr' ? `Requête rejetée par ${rejectedBy.adminName}.` : `Request rejected by ${rejectedBy.adminName}.`}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Note about dual-approval rule */}
      <Card className="border-border bg-secondary/40">
        <CardContent className="p-4 flex items-start gap-3">
          <UserPlus className="w-5 h-5 text-[#C9A14A] flex-shrink-0 mt-0.5" />
          <div className="text-sm text-foreground/80">
            <b className="text-[#0F1E3D]">{lang === 'fr' ? 'Politique d\'ajout de formateur :' : 'Trainer addition policy:'}</b>{' '}
            {lang === 'fr'
              ? 'Seuls Alpha et Beta peuvent valider une nouvelle requête. Les deux doivent approuver pour activer le compte. Un seul refus suffit pour rejeter.'
              : 'Only Alpha and Beta can validate a new request. Both must approve to activate the account. A single rejection suffices to deny.'}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

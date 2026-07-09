'use client';

import { useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { BrandHeader } from '@/components/brand-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useApp } from '@/lib/store';
import { ArrowLeft, Shield, Users, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function LoginView({ role }: { role: 'admin' | 'student' }) {
  const { t } = useI18n();
  const { goLanding, goAdmin, goStudent } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/${role}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(t('invalidCreds'));
        return;
      }
      if (role === 'admin') {
        goAdmin(data.admin.id, 'overview');
        toast.success(`${data.admin.name} — welcome`);
      } else {
        goStudent(data.student.id, 'progress');
        toast.success(`${data.student.firstName} — welcome`);
      }
    } catch {
      toast.error(t('invalidCreds'));
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    if (role === 'admin') {
      setEmail('alpha@lea-academy.com');
      setPassword('lea-admin-2025');
    } else {
      setEmail('grace.mukamana@example.com');
      setPassword('lea-student-2025');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <BrandHeader />
      <main className="flex-1 flex items-center justify-center p-4 bg-secondary/30">
        <div className="w-full max-w-md">
          <button
            onClick={goLanding}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('back')}
          </button>

          <Card className="border-border shadow-lg">
            <CardHeader className="space-y-3 text-center pb-3">
              <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center ${role === 'admin' ? 'bg-[#0F1E3D]' : 'bg-[#C9A14A]'}`}>
                {role === 'admin' ? (
                  <Shield className="w-7 h-7 text-[#C9A14A]" />
                ) : (
                  <Users className="w-7 h-7 text-[#0F1E3D]" />
                )}
              </div>
              <CardTitle className="font-serif text-2xl text-[#0F1E3D]">
                {role === 'admin' ? t('ctaAdmin') : t('ctaStudent')}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{t('loginTitle')}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">{t('email')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  onKeyDown={(e) => e.key === 'Enter' && submit()}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pwd">{t('password')}</Label>
                <Input
                  id="pwd"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={(e) => e.key === 'Enter' && submit()}
                />
              </div>

              <Button
                onClick={submit}
                disabled={loading || !email || !password}
                className="w-full bg-[#0F1E3D] hover:bg-[#1F3260] text-white h-11"
              >
                {loading ? t('loading') : t('signIn')}
              </Button>

              <div className="rounded-lg bg-[#C9A14A]/10 border border-[#C9A14A]/30 p-3 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-[#A07F2C] mb-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {t('demoCreds')}
                </div>
                {role === 'admin' ? (
                  <>
                    <div><b>Alpha:</b> alpha@lea-academy.com / lea-admin-2025</div>
                    <div><b>Beta:</b> beta@lea-academy.com / lea-admin-2025</div>
                  </>
                ) : (
                  <>
                    <div><b>Grace:</b> grace.mukamana@example.com / lea-student-2025</div>
                    <div><b>Patrick:</b> patrick.bizimana@example.com / lea-student-2025</div>
                    <div><b>Aline:</b> aline.uwase@example.com / lea-student-2025</div>
                    <div><b>Eric:</b> eric.nshuti@example.com / lea-student-2025</div>
                  </>
                )}
                <button
                  onClick={fillDemo}
                  className="mt-1.5 text-[#0F1E3D] font-semibold underline hover:no-underline"
                >
                  {useI18n().lang === 'fr' ? 'Remplir automatiquement →' : 'Auto-fill →'}
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { BrandHeader } from '@/components/brand-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useApp } from '@/lib/store';
import { ArrowLeft, ArrowRight, Check, ArrowLeft as ArrowLeftIcon, GraduationCap, PartyPopper } from 'lucide-react';
import { toast } from 'sonner';

export function EnrollView() {
  const { t, lang } = useI18n();
  const { goLanding } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ code: string } | null>(null);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', age: '', city: '', occupation: '',
    motivation: '',
    englishLevel: 'A0', learningGoal: '', preferredTime: '', source: '', consent: false,
  });

  const set = (k: keyof typeof form, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const step1Valid =
    form.firstName.trim().length >= 2 &&
    form.lastName.trim().length >= 2 &&
    /^\S+@\S+\.\S+$/.test(form.email) &&
    form.motivation.trim().length >= 10;

  const step2Valid = form.learningGoal.trim().length >= 5 && form.consent;

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error === 'email_already_registered'
          ? (lang === 'fr' ? 'Cet email est déjà enregistré.' : 'This email is already registered.')
          : data.error === 'consent_required'
          ? (lang === 'fr' ? 'Veuillez accepter d\'être contacté.' : 'Please accept to be contacted.')
          : (lang === 'fr' ? 'Erreur lors de l\'inscription.' : 'Enrollment error.');
        toast.error(msg);
        return;
      }
      setDone({ code: data.code });
      setStep(3);
      toast.success(t('enrollSuccess'));
    } catch {
      toast.error(t('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <BrandHeader />
      <main className="flex-1 py-8 px-4 bg-secondary/30">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={goLanding}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('back')}
          </button>

          {/* Progress dots */}
          {step < 3 && (
            <div className="flex items-center justify-center gap-2 mb-6">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-10 bg-[#C9A14A]' : step > s ? 'w-8 bg-[#0F1E3D]' : 'w-8 bg-muted'
                  }`}
                />
              ))}
            </div>
          )}

          {step === 1 && (
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-[#0F1E3D]">{t('enrollStep1')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>{t('firstName')} *</Label>
                    <Input value={form.firstName} onChange={(e) => set('firstName', e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t('lastName')} *</Label>
                    <Input value={form.lastName} onChange={(e) => set('lastName', e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>{t('email')} *</Label>
                  <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label>{t('phone')}</Label>
                    <Input value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t('age')}</Label>
                    <Input type="number" value={form.age} onChange={(e) => set('age', e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t('city')}</Label>
                    <Input value={form.city} onChange={(e) => set('city', e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>{t('occupation')}</Label>
                  <Input value={form.occupation} onChange={(e) => set('occupation', e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>{t('motivation')} *</Label>
                  <Textarea
                    rows={4}
                    value={form.motivation}
                    onChange={(e) => set('motivation', e.target.value)}
                    placeholder={lang === 'fr' ? 'Expliquez en quelques mots pourquoi vous voulez apprendre l\'anglais.' : 'Explain in a few words why you want to learn English.'}
                  />
                </div>
                <div className="flex justify-end pt-2">
                  <Button
                    onClick={() => setStep(2)}
                    disabled={!step1Valid}
                    className="bg-[#0F1E3D] hover:bg-[#1F3260] text-white gap-2"
                  >
                    {t('next')}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="border-border shadow-lg">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-[#0F1E3D]">{t('enrollStep2')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label>{t('englishLevel')}</Label>
                  <Select value={form.englishLevel} onValueChange={(v) => set('englishLevel', v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A0">A0 — {lang === 'fr' ? 'Débutant absolu' : 'Absolute beginner'}</SelectItem>
                      <SelectItem value="A0+">A0+ — {lang === 'fr' ? 'Faux débutant' : 'False beginner'}</SelectItem>
                      <SelectItem value="A1-">A1- — {lang === 'fr' ? 'Pré-élémentaire' : 'Pre-elementary'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>{t('learningGoal')} *</Label>
                  <Textarea
                    rows={3}
                    value={form.learningGoal}
                    onChange={(e) => set('learningGoal', e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex : voyager, travailler à l\'étranger, étudier, etc.' : 'Ex: travel, work abroad, study, etc.'}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>{t('preferredTime')}</Label>
                    <Select value={form.preferredTime} onValueChange={(v) => set('preferredTime', v)}>
                      <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Matin">{lang === 'fr' ? 'Matin' : 'Morning'}</SelectItem>
                        <SelectItem value="Soir">{lang === 'fr' ? 'Soir' : 'Evening'}</SelectItem>
                        <SelectItem value="Week-end">Week-end</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t('source')}</Label>
                    <Select value={form.source} onValueChange={(v) => set('source', v)}>
                      <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Instagram">Instagram</SelectItem>
                        <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                        <SelectItem value="Collègue">Collègue / Ami</SelectItem>
                        <SelectItem value="Affiche université">Affiche université</SelectItem>
                        <SelectItem value="Autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-border hover:bg-secondary/40">
                  <Checkbox
                    checked={form.consent}
                    onCheckedChange={(v) => set('consent', v === true)}
                    className="mt-0.5"
                  />
                  <span className="text-sm">{t('consent')}</span>
                </label>

                <div className="flex justify-between pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="gap-2"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                    {t('previous')}
                  </Button>
                  <Button
                    onClick={submit}
                    disabled={!step2Valid || loading}
                    className="bg-[#C9A14A] hover:bg-[#A07F2C] text-[#0F1E3D] gap-2 font-semibold"
                  >
                    {loading ? t('loading') : t('submit')}
                    <GraduationCap className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && done && (
            <Card className="border-[#C9A14A] shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 rounded-full bg-[#C9A14A] flex items-center justify-center mb-2">
                  <PartyPopper className="w-9 h-9 text-[#0F1E3D]" />
                </div>
                <CardTitle className="font-serif text-3xl text-[#0F1E3D]">
                  {lang === 'fr' ? 'Bienvenue chez LEA !' : 'Welcome to LEA!'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-muted-foreground">{t('enrollSuccess')}</p>
                <div className="inline-flex flex-col items-center gap-1 px-6 py-4 rounded-lg bg-[#0F1E3D] text-white">
                  <span className="text-xs uppercase tracking-widest text-[#C9A14A]">
                    {lang === 'fr' ? 'Votre code étudiant' : 'Your student code'}
                  </span>
                  <span className="font-mono text-2xl font-bold">{done.code}</span>
                </div>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  {lang === 'fr'
                    ? 'Conservez ce code. L\'équipe pédagogique vous contactera sous 48h pour finaliser votre inscription.'
                    : 'Keep this code. Our team will contact you within 48h to finalize your enrollment.'}
                </p>
                <Button onClick={goLanding} className="bg-[#0F1E3D] hover:bg-[#1F3260] text-white gap-2">
                  <Check className="w-4 h-4" />
                  {t('close')}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

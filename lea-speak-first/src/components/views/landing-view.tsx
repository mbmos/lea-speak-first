'use client';

import { useI18n } from '@/components/i18n-provider';
import { BrandHeader } from '@/components/brand-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/lib/store';
import { GraduationCap, Mic, Users, MessageCircle, Sparkles, ArrowRight, BookOpen, Shield, Trophy } from 'lucide-react';

export function LandingView() {
  const { t, lang } = useI18n();
  const { goEnroll, goLogin } = useApp();

  return (
    <div className="flex flex-col min-h-screen">
      <BrandHeader variant="dark" />

      {/* HERO */}
      <section className="lea-hero-navy text-white py-16 sm:py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A14A]/15 border border-[#C9A14A]/40 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C77A]" />
            <span className="text-xs sm:text-sm tracking-wide text-[#E5C77A] font-medium">
              {t('poweredBy')}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t('heroTitle')}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              onClick={goEnroll}
              className="bg-[#C9A14A] hover:bg-[#A07F2C] text-[#0F1E3D] font-semibold px-7 h-12 text-base gap-2 shadow-lg"
            >
              <GraduationCap className="w-5 h-5" />
              {t('ctaEnroll')}
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => goLogin('student')}
              className="border-white/30 text-white hover:bg-white/10 hover:text-white px-6 h-12 text-base gap-2"
            >
              <Users className="w-5 h-5" />
              {t('ctaStudent')}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => goLogin('admin')}
              className="border-[#C9A14A]/60 text-[#E5C77A] hover:bg-[#C9A14A]/10 hover:text-[#E5C77A] px-6 h-12 text-base gap-2"
            >
              <Shield className="w-5 h-5" />
              {t('ctaAdmin')}
            </Button>
          </div>
        </div>
      </section>

      {/* METHOD PILLARS */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-3 text-[#0F1E3D]">
            {lang === 'fr' ? 'La méthode' : 'The method'}
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            {lang === 'fr'
              ? 'Une approche actionnelle : 70% pratique, 30% théorie. Vous parlez dès le premier jour.'
              : 'An action-oriented approach: 70% practice, 30% theory. You speak from day one.'}
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Mic, title: '70% / 30%', fr: 'Pratique d\'abord, théorie minimum', en: 'Practice first, theory minimum' },
              { icon: MessageCircle, title: 'WhatsApp', fr: 'Défi quotidien hors salle', en: 'Daily challenge outside class' },
              { icon: Users, title: '20–30', fr: 'Cohorte de pairs motivés', en: 'Cohort of motivated peers' },
              { icon: Trophy, title: 'A0 → A1', fr: 'Trajectoire CECRL mesurée', en: 'Measured CECRL trajectory' },
            ].map((p, i) => {
              const Icon = p.icon;
              return (
                <Card key={i} className="lea-card-hover border-border">
                  <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#0F1E3D] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#C9A14A]" />
                    </div>
                    <div className="font-serif text-2xl font-bold text-[#0F1E3D]">{p.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {lang === 'fr' ? p.fr : p.en}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAM STRUCTURE */}
      <section className="py-16 px-4 bg-secondary/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-3 text-[#0F1E3D]">
            {lang === 'fr' ? '3 mois, 36 sessions, 1 trajectoire' : '3 months, 36 sessions, 1 trajectory'}
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            {lang === 'fr'
              ? 'Chaque session de 2 heures suit un template immuable : warm-up, vocabulaire, expressions, mini-leçon, pratique guidée, simulation réelle, réflexion.'
              : 'Each 2-hour session follows an immutable template: warm-up, vocabulary, expressions, mini-lesson, guided practice, real-life simulation, reflection.'}
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                month: 1,
                titleFr: 'Mois 1 — Fondations',
                titleEn: 'Month 1 — Foundations',
                fr: '12 sessions pour poser les briques : salutations, présentation, to be, have, famille, routine, lieux, goûts, can.',
                en: '12 sessions to lay the bricks: greetings, intro, to be, have, family, routine, places, likes, can.',
                color: '#0F1E3D',
              },
              {
                month: 2,
                titleFr: 'Mois 2 — Connexion',
                titleEn: 'Month 2 — Connecting',
                fr: '12 sessions pour relier : pronoms objets, articles, adjectifs, conjonctions, present simple, passé, futur, modaux.',
                en: '12 sessions to connect: object pronouns, articles, adjectives, conjunctions, present simple, past, future, modals.',
                color: '#1F3260',
              },
              {
                month: 3,
                titleFr: 'Mois 3 — Pratique orale',
                titleEn: 'Month 3 — Oral practice',
                fr: '12 sessions 100% pratique : speed networking, survie, storytelling, débats, entretiens, téléphone, présentations finales.',
                en: '12 sessions 100% practice: speed networking, survival, storytelling, debates, interviews, phone, final presentations.',
                color: '#C9A14A',
                textDark: true,
              },
            ].map((m) => (
              <Card key={m.month} className="overflow-hidden lea-card-hover border-border">
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ background: m.color, color: m.textDark ? '#0F1E3D' : 'white' }}
                >
                  <div className="font-serif text-xl font-bold">{m.titleFr}</div>
                  <div className="text-3xl font-bold opacity-30">{m.month}</div>
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {lang === 'fr' ? m.fr : m.en}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="mt-auto py-12 px-4 bg-[#0F1E3D] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <BookOpen className="w-10 h-10 text-[#C9A14A] mx-auto mb-4" />
          <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
            {lang === 'fr' ? 'Prêt à parler dès le premier jour ?' : 'Ready to speak from day one?'}
          </h3>
          <p className="text-white/70 mb-6">
            {lang === 'fr'
              ? 'Inscrivez-vous en 2 étapes. L\'équipe pédagogique étudie votre dossier sous 48h.'
              : 'Enroll in 2 steps. Our team reviews your application within 48h.'}
          </p>
          <Button
            size="lg"
            onClick={goEnroll}
            className="bg-[#C9A14A] hover:bg-[#A07F2C] text-[#0F1E3D] font-semibold px-7 h-12 gap-2"
          >
            <GraduationCap className="w-5 h-5" />
            {t('ctaEnroll')}
          </Button>
        </div>
      </section>

      <footer className="bg-[#0A1428] text-white/60 py-5 px-4 text-center text-xs">
        <p>© 2025 LEA Speak First™ — Innova Leaply Startup. {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}</p>
      </footer>
    </div>
  );
}

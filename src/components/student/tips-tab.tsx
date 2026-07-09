'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Mic, Repeat, Shield, Ear, Film, Users as People, ExternalLink, Sparkles } from 'lucide-react';

const tipIcons: Record<string, any> = {
  mic: Mic, repeat: Repeat, shield: Shield, ear: Ear, film: Film, people: People,
};

export function StudentTipsTab() {
  const { t, lang } = useI18n();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/tips`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <div className="max-w-5xl mx-auto p-6 space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Tips */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-[#C9A14A]" />
          <h2 className="font-serif text-2xl font-bold text-[#0F1E3D]">{t('tipsTitle')}</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {data.tips.map((tip: any, i: number) => {
            const Icon = tipIcons[tip.icon] || Mic;
            return (
              <Card key={i} className="border-border lea-card-hover">
                <CardContent className="p-4 flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F1E3D] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A14A]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif font-bold text-[#0F1E3D] text-sm mb-1">
                      {lang === 'fr' ? tip.titleFr : tip.titleEn}
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">
                      {lang === 'fr' ? tip.bodyFr : tip.bodyEn}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Resources */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <ExternalLink className="w-5 h-5 text-[#C9A14A]" />
          <h2 className="font-serif text-2xl font-bold text-[#0F1E3D]">{t('resourcesTitle')}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.resources.map((r: any, i: number) => (
            <a
              key={i}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="border-border lea-card-hover h-full">
                <CardContent className="p-4">
                  <div className="font-semibold text-[#0F1E3D] text-sm mb-1 line-clamp-2">{r.title}</div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                      {lang === 'fr' ? r.typeFr : r.typeEn}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#C9A14A]/15 text-[#A07F2C] font-mono">
                      {lang === 'fr' ? r.levelFr : r.levelEn}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </section>

      {/* Movies by level — from LEA source document */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Film className="w-5 h-5 text-[#C9A14A]" />
          <h2 className="font-serif text-2xl font-bold text-[#0F1E3D]">
            {lang === 'fr' ? 'Films & séries par niveau' : 'Movies & shows by level'}
          </h2>
        </div>
        <Card className="border-border">
          <CardContent className="p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#0F1E3D] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="text-left px-4 py-2.5">{lang === 'fr' ? 'Niveau' : 'Level'}</th>
                  <th className="text-left px-4 py-2.5">{lang === 'fr' ? 'Titre' : 'Title'}</th>
                  <th className="text-left px-4 py-2.5 hidden sm:table-cell">{lang === 'fr' ? 'Pourquoi' : 'Why'}</th>
                </tr>
              </thead>
              <tbody>
                {data.moviesByLevel.map((m: any, i: number) => (
                  <tr key={i} className="border-t border-border hover:bg-secondary/30">
                    <td className="px-4 py-2.5">
                      <span className="inline-block px-2 py-0.5 rounded font-mono text-xs font-bold text-white" style={{ background: '#0F1E3D' }}>
                        {m.level}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-medium text-[#0F1E3D]">{m.title}</td>
                    <td className="px-4 py-2.5 text-xs text-muted-foreground hidden sm:table-cell">{m.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

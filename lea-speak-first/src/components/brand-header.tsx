'use client';

import { useI18n } from '@/components/i18n-provider';
import { Button } from '@/components/ui/button';
import { Languages, LogOut } from 'lucide-react';
import { useApp } from '@/lib/store';

export function BrandHeader({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const { lang, toggle, t } = useI18n();
  const { view, logout } = useApp();
  const isAuthed = view.kind === 'admin' || view.kind === 'student';
  const isDark = variant === 'dark';

  return (
    <header
      className={`w-full border-b ${
        isDark ? 'border-white/10 bg-[#0F1E3D] text-white' : 'border-border bg-card'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <button
          onClick={logout}
          className="flex items-center gap-3 group"
          aria-label="LEA home"
        >
          <img src="/lea-emblem.svg" alt="LEA" className="w-9 h-9 sm:w-10 sm:h-10" />
          <div className="text-left">
            <div className={`font-serif text-base sm:text-lg font-bold tracking-wide ${isDark ? 'text-[#E5C77A]' : 'text-[#0F1E3D]'}`}>
              LEA
            </div>
            <div className={`text-[10px] sm:text-xs tracking-widest ${isDark ? 'text-white/70' : 'text-[#C9A14A]'}`}>
              SPEAK FIRST™
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggle}
            className={`gap-2 ${isDark ? 'text-white hover:bg-white/10 hover:text-white' : ''}`}
          >
            <Languages className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase">{lang}</span>
          </Button>
          {isAuthed && (
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className={`gap-2 ${isDark ? 'text-white hover:bg-white/10 hover:text-white' : ''}`}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline text-xs">{t('logout')}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

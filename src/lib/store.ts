'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// App-level view routing — single-page state machine
// since only `/` is user-visible per fullstack skill rules.

export type Role = 'admin' | 'student';
export type AdminTab = 'overview' | 'roster' | 'program' | 'team' | 'eval';
export type StudentTab = 'progress' | 'profile' | 'manual' | 'tips';
export type View =
  | { kind: 'landing' }
  | { kind: 'login'; role: Role }
  | { kind: 'enroll' }
  | { kind: 'admin'; tab: AdminTab; adminId: string }
  | { kind: 'student'; tab: StudentTab; studentId: string };

type AppState = {
  view: View;
  setView: (v: View) => void;
  goLanding: () => void;
  goLogin: (role: Role) => void;
  goEnroll: () => void;
  goAdmin: (adminId: string, tab?: AdminTab) => void;
  goStudent: (studentId: string, tab?: StudentTab) => void;
  logout: () => void;
};

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      view: { kind: 'landing' },
      setView: (v) => set({ view: v }),
      goLanding: () => set({ view: { kind: 'landing' } }),
      goLogin: (role) => set({ view: { kind: 'login', role } }),
      goEnroll: () => set({ view: { kind: 'enroll' } }),
      goAdmin: (adminId, tab = 'overview') => set({ view: { kind: 'admin', tab, adminId } }),
      goStudent: (studentId, tab = 'progress') => set({ view: { kind: 'student', tab, studentId } }),
      logout: () => set({ view: { kind: 'landing' } }),
    }),
    {
      name: 'lea-view',
      partialize: (s) => ({ view: s.view }),
    },
  ),
);

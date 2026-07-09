'use client';

import { useEffect } from 'react';
import { useApp } from '@/lib/store';
import { LandingView } from '@/components/views/landing-view';
import { LoginView } from '@/components/views/login-view';
import { EnrollView } from '@/components/views/enroll-view';
import { AdminView } from '@/components/views/admin-view';
import { StudentView } from '@/components/views/student-view';

export default function Home() {
  const { view } = useApp();

  // Scroll to top on view change
  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  switch (view.kind) {
    case 'landing':
      return <LandingView />;
    case 'login':
      return <LoginView role={view.role} />;
    case 'enroll':
      return <EnrollView />;
    case 'admin':
      return <AdminView adminId={view.adminId} tab={view.tab} />;
    case 'student':
      return <StudentView studentId={view.studentId} tab={view.tab} />;
    default:
      return <LandingView />;
  }
}

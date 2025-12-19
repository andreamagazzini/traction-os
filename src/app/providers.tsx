'use client';

import { useEffect, ReactNode } from 'react';
import { ToastProvider } from '@/components/ui';
import { seedDatabase } from '@/lib/db';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    seedDatabase();
  }, []);

  return <ToastProvider>{children}</ToastProvider>;
}

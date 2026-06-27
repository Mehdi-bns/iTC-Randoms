import type { ReactNode } from 'react';
import { AppNavbar } from './AppNavbar';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      <div className="fixed top-40 -left-60 w-[600px] h-[600px] rounded-full bg-lavender blur-[150px] -z-10 pointer-events-none" />
      <div className="fixed top-60 -right-60 w-[500px] h-[500px] rounded-full bg-rose blur-[130px] -z-10 pointer-events-none" />
      <div className="fixed bottom-40 left-1/4 w-[400px] h-[400px] rounded-full bg-aqua blur-[120px] -z-10 pointer-events-none" />
      <AppNavbar />

      <div className="mx-auto px-6 pt-6 pb-12" style={{ maxWidth: '1280px' }}>
        {children}
      </div>
    </main>
  );
}

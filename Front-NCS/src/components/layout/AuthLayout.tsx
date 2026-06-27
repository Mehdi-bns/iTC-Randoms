import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <main className="relative min-h-screen bg-white flex items-center justify-center p-6 overflow-hidden">
      <div className="fixed top-20 -left-40 w-[500px] h-[500px] rounded-full bg-lavender blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-rose blur-[120px] -z-10 pointer-events-none" />
      <div className="w-full" style={{ maxWidth: '500px' }}>
        <Link to="/" className="inline-block text-lg font-extrabold tracking-tight text-text-primary mb-10">
          LAWI
        </Link>

        <div className="rounded-[20px] border border-border-light bg-white p-10 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          <h1 className="text-[28px] font-bold text-text-primary mb-1.5">{title}</h1>
          {subtitle && <p className="text-sm text-text-secondary mb-8">{subtitle}</p>}
          {!subtitle && <div className="mb-8" />}
          {children}
        </div>
      </div>
    </main>
  );
}

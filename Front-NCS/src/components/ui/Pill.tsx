import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: ReactNode;
}

export function Pill({ active = false, children, className = '', ...props }: PillProps) {
  return (
    <button
      className={`inline-flex items-center text-xs font-semibold px-4 py-2 rounded-full border transition-colors ${
        active
          ? 'bg-navy text-white border-navy'
          : 'bg-white text-text-secondary border-border-light hover:border-navy/30 hover:text-text-primary'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

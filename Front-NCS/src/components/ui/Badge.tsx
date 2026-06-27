import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'gold' | 'green' | 'navy';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-text-secondary',
    gold: 'bg-gold/10 text-gold',
    green: 'bg-green-50 text-green-700',
    navy: 'bg-navy text-white',
  };

  return (
    <span className={`inline-flex items-center text-[11px] font-semibold px-3 py-1.5 rounded-full ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

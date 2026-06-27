import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 cursor-pointer select-none border';

  const variants = {
    primary: 'bg-navy text-white border-navy hover:bg-navy-light',
    secondary: 'bg-white text-text-primary border-border-light hover:bg-soft-white',
    ghost: 'bg-transparent text-text-secondary border-transparent hover:text-text-primary',
  };

  const sizes = {
    sm: 'text-xs px-4 h-8',
    md: 'text-sm px-5 h-10',
    lg: 'text-base px-7 h-12',
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

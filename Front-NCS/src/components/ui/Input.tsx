import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2">{label}</label>
      )}
      <input
        className={`w-full h-12 px-4 rounded-[18px] border border-border-light bg-white text-text-primary text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)] focus:border-gold/40 placeholder:text-text-muted ${error ? 'border-red-400' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
}

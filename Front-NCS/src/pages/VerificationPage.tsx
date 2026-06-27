import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Button } from '../components/ui/Button';

export function VerificationPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const handleChange = (i: number, val: string) => {
    if (val.length > 1) return;
    const next = [...code];
    next[i] = val;
    setCode(next);
    if (val && i < 5) {
      const nextInput = document.getElementById(`code-${i + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <AuthLayout title={t('auth.verify')} subtitle={t('auth.verifySubtitle')}>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="flex gap-3 justify-center">
          {code.map((digit, i) => (
            <input
              key={i}
              id={`code-${i}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              className="w-12 h-14 rounded-xl border border-border-light bg-white text-center text-lg font-bold text-text-primary outline-none focus:border-gold/60 focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)]"
            />
          ))}
        </div>
        <Button variant="primary" size="lg" className="w-full">
          {t('auth.verifyButton')}
        </Button>
        <p className="text-sm text-text-secondary text-center">
          {t('auth.noCode')}{' '}
          <button type="button" className="text-gold font-semibold hover:underline bg-transparent border-0 cursor-pointer">
            {t('auth.resendCode')}
          </button>
        </p>
        <Link to="/login" className="block text-sm text-text-muted text-center hover:text-text-primary transition-colors">
          {t('auth.backToLogin')}
        </Link>
      </form>
    </AuthLayout>
  );
}

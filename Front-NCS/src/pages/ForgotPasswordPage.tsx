import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <AuthLayout title={t('auth.emailSent')} subtitle={t('auth.checkInbox')}>
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-sm text-text-secondary mb-6">
            {t('auth.sentTo')} <strong className="text-text-primary">{email}</strong>
          </p>
          <Button variant="primary" className="w-full" onClick={() => setSent(false)}>
            {t('auth.resend')}
          </Button>
          <Link to="/login" className="block text-sm text-gold font-semibold mt-4 hover:underline">
            {t('auth.backToLogin')}
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title={t('auth.forgotPassword')} subtitle={t('auth.forgotSubtitle')}>
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <Input
          label={t('auth.email')}
          type="email"
          placeholder={t('auth.emailPlaceholder')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button variant="primary" size="lg" className="w-full mt-2">
          {t('auth.sendLink')}
        </Button>
        <Link to="/login" className="block text-sm text-gold font-semibold text-center mt-4 hover:underline">
          {t('auth.backToLogin')}
        </Link>
      </form>
    </AuthLayout>
  );
}

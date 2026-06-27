import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function ResetPasswordPage() {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <AuthLayout title={t('auth.resetPassword')} subtitle={t('auth.resetSubtitle')}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Input
          label={t('auth.newPassword')}
          type="password"
          placeholder={t('auth.newPasswordPlaceholder')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          label={t('auth.confirmPassword')}
          type="password"
          placeholder={t('auth.confirmPasswordPlaceholder')}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <Button variant="primary" size="lg" className="w-full mt-2">
          {t('auth.resetButton')}
        </Button>
        <Link to="/login" className="block text-sm text-gold font-semibold text-center mt-4 hover:underline">
          {t('auth.backToLogin')}
        </Link>
      </form>
    </AuthLayout>
  );
}

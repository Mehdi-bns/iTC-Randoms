import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <AuthLayout title={t('auth.login')} subtitle={t('auth.loginSubtitle')}>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label={t('auth.email')}
          type="email"
          placeholder={t('auth.emailPlaceholder')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div>
          <Input
            label={t('auth.password')}
            type="password"
            placeholder={t('auth.passwordPlaceholder')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Link to="/forgot-password" className="block text-xs text-text-muted hover:text-gold mt-2 transition-colors">
            {t('auth.forgotLink')}
          </Link>
        </div>
        <Button variant="primary" size="lg" className="w-full mt-2">
          {t('auth.login')}
        </Button>
        <p className="text-sm text-text-secondary text-center mt-6">
          {t('auth.noAccount')}{' '}
          <Link to="/signup" className="text-gold font-semibold hover:underline">
            {t('auth.signupLink')}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

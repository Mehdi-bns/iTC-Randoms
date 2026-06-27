import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { User, Scale } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';

type AccountRole = 'citoyen' | 'avocat';

interface RoleOption {
  id: AccountRole;
  icon: LucideIcon;
  titleKey: string;
  descKey: string;
}

const roleOptions: RoleOption[] = [
  { id: 'citoyen', icon: User, titleKey: 'accountType.citoyen', descKey: 'accountType.citoyenDesc' },
  { id: 'avocat', icon: Scale, titleKey: 'accountType.avocat', descKey: 'accountType.avocatDesc' },
];

export function AccountTypePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<AccountRole | null>(null);

  const handleContinue = () => {
    if (!selected) return;
    navigate(`/signup?role=${selected}`);
  };

  return (
    <main className="relative min-h-screen bg-white flex items-center justify-center p-6 overflow-hidden">
      <div className="fixed top-20 -left-40 w-[500px] h-[500px] rounded-full bg-lavender blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-rose blur-[120px] -z-10 pointer-events-none" />

      <div className="w-full" style={{ maxWidth: '520px' }}>
        <Link to="/" className="inline-block text-lg font-extrabold tracking-tight text-text-primary mb-10">
          LAWI
        </Link>

        <div className="rounded-[20px] border border-border-light bg-white p-10 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          <h1 className="text-[28px] font-bold text-text-primary text-center mb-1.5">
            {t('accountType.title')}
          </h1>
          <p className="text-sm text-text-secondary text-center mb-8">
            {t('accountType.subtitle')}
          </p>

          <div className="space-y-4">
            {roleOptions.map((opt) => {
              const isActive = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelected(opt.id)}
                  className={`w-full flex items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-navy bg-soft-white shadow-[0_4px_16px_0_rgba(15,23,42,0.08)]'
                      : 'border-border-light bg-white hover:border-navy-muted/40 hover:bg-soft-white'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl transition-colors ${
                      isActive ? 'bg-navy text-white' : 'bg-soft-white text-text-secondary'
                    }`}
                  >
                    <opt.icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-bold text-text-primary">{t(opt.titleKey)}</span>
                    <span className="block text-sm text-text-secondary">{t(opt.descKey)}</span>
                  </span>
                  <span
                    className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-colors ${
                      isActive ? 'border-navy' : 'border-border-light'
                    }`}
                  >
                    {isActive && <span className="h-2.5 w-2.5 rounded-full bg-navy" />}
                  </span>
                </button>
              );
            })}
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full mt-8 disabled:opacity-40 disabled:cursor-not-allowed"
            disabled={!selected}
            onClick={handleContinue}
          >
            {t('accountType.continue')}
          </Button>

          <p className="text-sm text-text-secondary text-center mt-6">
            {t('auth.hasAccount')}{' '}
            <Link to="/login" className="text-gold font-semibold hover:underline">
              {t('auth.loginLink')}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

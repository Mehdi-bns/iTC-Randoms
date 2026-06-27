import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from '../shared/LanguageSwitcher';

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border-subtle">
      <div className="mx-auto flex h-16 items-center justify-between px-8" style={{ maxWidth: '1280px' }}>
        <Link to="/" className="text-lg font-extrabold tracking-tight text-text-primary">
          LAWI
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link to="/signup"><Button variant="ghost" size="sm">{t('nav.signup')}</Button></Link>
          <Link to="/login"><Button variant="primary" size="sm">{t('nav.login')}</Button></Link>
        </div>
      </div>
    </header>
  );
}

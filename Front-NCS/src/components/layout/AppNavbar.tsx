import { Link, NavLink } from 'react-router-dom';
import { Search, MoreVertical } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../shared/LanguageSwitcher';

const navLinks = [
  { key: 'nav.chatbot', to: '/dashboard' },
  { key: 'nav.avocat', to: '/lawyers' },
  { key: 'nav.constitution', to: '/law-explorer' },
  { key: 'nav.complaint', to: '/complaint' },
];

export function AppNavbar() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-4 z-50 w-full px-6">
      <div className="mx-auto flex h-14 items-center justify-between rounded-[20px] border border-border-light bg-white/95 shadow-[0_2px_12px_0_rgba(0,0,0,0.04)] backdrop-blur-md px-6" style={{ maxWidth: '1400px' }}>
        <Link to="/" className="text-base font-extrabold tracking-tight text-text-primary">
          {t('nav.lawi')}
        </Link>

        <nav className="flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive: active }) =>
                `text-xs font-bold tracking-wide transition-colors ${active ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'}`
              }
            >
              {t(link.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
            <Search className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

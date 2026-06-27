import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/Button';
import { SearchX } from 'lucide-react';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <main className="relative min-h-screen bg-white flex items-center justify-center p-6 overflow-hidden">
      <div className="fixed top-20 -left-40 w-[500px] h-[500px] rounded-full bg-lavender blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-rose blur-[120px] -z-10 pointer-events-none" />
      <div className="text-center" style={{ maxWidth: '440px' }}>
        <div className="w-16 h-16 rounded-[20px] bg-navy/5 flex items-center justify-center mx-auto mb-6">
          <SearchX className="w-8 h-8 text-navy" />
        </div>
        <h1 className="text-[32px] font-bold text-text-primary mb-3">{t('notFound.title')}</h1>
        <p className="text-sm text-text-secondary mb-8 leading-relaxed">
          {t('notFound.desc')}
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">{t('notFound.button')}</Button>
        </Link>
      </div>
    </main>
  );
}

import { useTranslation } from 'react-i18next';
import { AppNavbar } from '../components/layout/AppNavbar';
import { HeroSection } from '../components/sections/HeroSection';
import { DashboardPreview } from '../components/sections/DashboardPreview';

export function NewLandingPage() {
  const { t } = useTranslation();
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      <div className="fixed top-40 -left-60 w-[600px] h-[600px] rounded-full bg-lavender blur-[150px] -z-10 pointer-events-none" />
      <div className="fixed top-60 -right-60 w-[500px] h-[500px] rounded-full bg-rose blur-[130px] -z-10 pointer-events-none" />
      <div className="fixed bottom-40 left-1/4 w-[400px] h-[400px] rounded-full bg-aqua blur-[120px] -z-10 pointer-events-none" />
      <AppNavbar />
      <HeroSection />
      <DashboardPreview />

      <footer className="border-t border-border-subtle py-8">
        <div className="mx-auto px-8 flex items-center justify-between" style={{ maxWidth: '1400px' }}>
          <p className="text-xs text-text-muted font-medium">{t('footer.rights')}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

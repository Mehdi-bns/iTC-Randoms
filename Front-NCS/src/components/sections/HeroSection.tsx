import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative pt-20 pb-8 text-center overflow-hidden">
      <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-lavender blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-40 -right-40 w-[400px] h-[400px] rounded-full bg-rose blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[300px] h-[300px] rounded-full bg-aqua blur-[90px] -z-10 pointer-events-none" />
      <div className="mx-auto px-8" style={{ maxWidth: '1400px' }}>
        <p className="text-xs font-bold tracking-[0.22em] text-gold/70 uppercase mb-4">
          {t('hero.overline')}
        </p>

        <h1 className="text-[54px] leading-[1.05] font-bold tracking-tight text-text-primary mx-auto mb-5" style={{ maxWidth: '700px' }}>
          {t('hero.title')}
        </h1>

        <div className="flex items-center justify-center gap-6 text-sm text-text-secondary">
          <span className="inline-flex items-center gap-2">
            <Check className="w-4 h-4 text-gold" />
            {t('hero.checkLaw')}
          </span>
          <span className="inline-flex items-center gap-2">
            <Check className="w-4 h-4 text-gold" />
            {t('hero.checkPrivacy')}
          </span>
        </div>
      </div>
    </section>
  );
}

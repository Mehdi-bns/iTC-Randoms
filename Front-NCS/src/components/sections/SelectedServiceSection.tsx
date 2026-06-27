import { useTranslation } from 'react-i18next';
import { FileSearch } from 'lucide-react';

export function SelectedServiceSection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 border-t border-border-subtle">
      <div className="mx-auto px-8" style={{ maxWidth: '1280px' }}>
        <div className="rounded-2xl border border-border-light bg-surface p-12 text-center shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
          <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mx-auto mb-5">
            <FileSearch className="w-6 h-6 text-white" />
          </div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-3">{t('selectedService.overline')}</p>
          <h2 className="text-[32px] leading-[1.12] font-bold text-text-primary mb-4">
            {t('selectedService.title')}
          </h2>
          <p className="max-w-[520px] mx-auto text-sm leading-relaxed text-text-secondary">
            {t('selectedService.desc')}
          </p>
        </div>
      </div>
    </section>
  );
}

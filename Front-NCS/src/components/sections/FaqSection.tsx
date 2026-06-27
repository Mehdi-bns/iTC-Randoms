import { useTranslation } from 'react-i18next';

export function FaqSection() {
  const { t } = useTranslation();

  const faqKeys = ['lawi', 'firm', 'draft', 'data'];

  return (
    <section className="py-20 border-t border-border-subtle">
      <div className="mx-auto px-8" style={{ maxWidth: '1280px' }}>
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-3">{t('faq.overline')}</p>
        <h2 className="text-[32px] leading-[1.12] font-bold text-text-primary mb-10">
          {t('faq.title')}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {faqKeys.map((key) => (
            <div
              key={key}
              className="rounded-2xl border border-border-light bg-surface p-7 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]"
            >
              <h3 className="text-[15px] font-bold text-text-primary mb-2">{t(`faq.${key}Q`)}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">{t(`faq.${key}A`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useTranslation } from 'react-i18next';

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 border-t border-border-subtle">
      <div className="mx-auto px-8" style={{ maxWidth: '1280px' }}>
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-3">{t('contact.overline')}</p>
        <h2 className="text-[32px] leading-[1.12] font-bold text-text-primary mb-4">
          {t('contact.title')}
        </h2>
        <p className="max-w-[480px] text-sm leading-relaxed text-text-secondary mb-12">
          {t('contact.desc')}
        </p>

        <div className="rounded-2xl border border-border-light bg-surface p-10 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-2">{t('contact.emailLabel')}</p>
              <p className="text-sm text-text-primary font-medium">{t('contact.emailValue')}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-2">{t('contact.responseLabel')}</p>
              <p className="text-sm text-text-primary font-medium">{t('contact.responseValue')}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-2">{t('contact.followLabel')}</p>
              <p className="text-sm text-text-primary font-medium">{t('contact.followValue')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

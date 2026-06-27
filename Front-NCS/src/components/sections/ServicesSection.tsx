import { useTranslation } from 'react-i18next';
import { Scale, FileText, Users, BookOpen } from 'lucide-react';

const serviceKeys = [
  { icon: Scale, key: 'consultation', featured: false },
  { icon: FileText, key: 'documents', featured: true },
  { icon: Users, key: 'lawyers', featured: false },
  { icon: BookOpen, key: 'constitution', featured: false },
];

export function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 border-t border-border-subtle">
      <div className="mx-auto px-8" style={{ maxWidth: '1280px' }}>
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-3">{t('services.overline')}</p>

        <div className="flex items-end justify-between gap-6 mb-10">
          <h2 className="text-[32px] leading-[1.12] font-bold text-text-primary">
            {t('services.title')}
          </h2>
          <p className="max-w-[420px] text-sm leading-relaxed text-text-secondary">
            {t('services.desc')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {serviceKeys.map((svc) => (
            <div
              key={svc.key}
              className={`rounded-2xl border p-7 transition-shadow ${
                svc.featured
                  ? 'bg-navy border-navy text-white shadow-[0_8px_25px_-5px_rgba(15,23,42,0.2)]'
                  : 'bg-surface border-border-light text-text-primary shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]'
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                svc.featured ? 'bg-white/15' : 'bg-navy'
              }`}>
                <svc.icon className={`w-5 h-5 ${svc.featured ? 'text-white' : 'text-white'}`} />
              </div>
              <h3 className={`text-lg font-bold mb-2 ${svc.featured ? 'text-white' : 'text-text-primary'}`}>
                {t(`services.${svc.key}`)}
              </h3>
              <p className={`text-sm leading-relaxed ${svc.featured ? 'text-gray-300' : 'text-text-secondary'}`}>
                {t(`services.${svc.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

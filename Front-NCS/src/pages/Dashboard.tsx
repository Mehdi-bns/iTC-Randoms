import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export function Dashboard() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-3xl font-bold mb-6">{t('dashboard.recentActivity')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Placeholder cards */}
        <div className="p-6 bg-surface rounded-2xl border border-border shadow-sm">
          <h3 className="font-semibold mb-2 text-primary">{t('explorer.title')}</h3>
          <p className="text-muted text-sm mb-4">{t('services.constitutionDesc')}</p>
        </div>
        <div className="p-6 bg-surface rounded-2xl border border-border shadow-sm">
          <h3 className="font-semibold mb-2 text-primary">{t('lawyers.title')}</h3>
          <p className="text-muted text-sm mb-4">{t('services.lawyersDesc')}</p>
        </div>
        <div className="p-6 bg-surface rounded-2xl border border-border shadow-sm">
          <h3 className="font-semibold mb-2 text-primary">{t('analyzer.title')}</h3>
          <p className="text-muted text-sm mb-4">{t('services.documentsDesc')}</p>
        </div>
      </div>
    </motion.div>
  );
}

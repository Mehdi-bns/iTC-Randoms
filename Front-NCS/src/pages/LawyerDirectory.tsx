import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export function LawyerDirectory() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-3xl font-bold mb-6">{t('directory')}</h1>
      
      {/* Search and filters */}
      <div className="flex gap-4 mb-8">
        <input 
          type="text" 
          placeholder="Rechercher par nom ou spécialité..." 
          className="flex-1 p-3 rounded-lg border border-border bg-surface focus:ring-2 focus:ring-secondary outline-none"
        />
        <select className="p-3 rounded-lg border border-border bg-surface outline-none">
          <option>Wilaya</option>
          <option>Alger</option>
          <option>Oran</option>
          <option>Constantine</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder cards for lawyers */}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="p-6 bg-surface rounded-2xl border border-border shadow-sm flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 mb-4" />
            <h3 className="font-semibold text-lg">Maître Benali</h3>
            <p className="text-sm text-secondary mb-2">Droit des Affaires</p>
            <p className="text-sm text-muted mb-4">Alger, Algérie</p>
            <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors">
              Prendre rendez-vous
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

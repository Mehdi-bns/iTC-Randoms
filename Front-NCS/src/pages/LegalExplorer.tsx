import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

export function LegalExplorer() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col"
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold mb-4">{t('explorer')}</h1>
        <p className="text-muted mb-8 max-w-xl">
          Posez vos questions sur la législation algérienne ou recherchez un article spécifique.
        </p>

        <div className="w-full relative shadow-sm rounded-xl overflow-hidden glass focus-within:ring-2 focus-within:ring-secondary transition-all">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 bg-transparent border-0 text-primary placeholder-muted focus:ring-0 sm:text-lg outline-none"
            placeholder={t('searchLaw')}
          />
        </div>
      </div>
      
      {/* Chat area would go here */}
    </motion.div>
  );
}

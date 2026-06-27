import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { UploadCloud, File, FileText, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';

export function DocumentAnalyzer() {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-3xl font-bold mb-6">{t('analyzer.title')}</h1>

      <div 
        className={`w-full max-w-3xl mx-auto mt-12 p-12 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all ${
          isDragging ? 'border-secondary bg-secondary/5' : 'border-border bg-surface hover:border-primary/30'
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
      >
        <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6">
          <UploadCloud className="w-8 h-8 text-secondary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{t('analyzer.uploadTitle')}</h3>
        <p className="text-muted text-center mb-8">
          {t('analyzer.uploadDesc')}
        </p>
        
          <div className="flex gap-4 mb-8 text-muted">
          <div className="flex items-center gap-1 bg-black/5 px-3 py-1.5 rounded-full text-xs font-medium"><File className="w-4 h-4"/> {t('analyzer.supportedPdf')}</div>
          <div className="flex items-center gap-1 bg-black/5 px-3 py-1.5 rounded-full text-xs font-medium"><FileText className="w-4 h-4"/> {t('analyzer.supportedWord')}</div>
          <div className="flex items-center gap-1 bg-black/5 px-3 py-1.5 rounded-full text-xs font-medium"><ImageIcon className="w-4 h-4"/> {t('analyzer.supportedImages')}</div>
        </div>

        <button className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-light transition-colors shadow-sm">
          {t('analyzer.selectFiles')}
        </button>
      </div>
    </motion.div>
  );
}

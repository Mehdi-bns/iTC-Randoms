import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { SearchBar } from '../components/ui/SearchBar';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Download, File } from 'lucide-react';

const recentUploads = [
  { name: 'Contrat_bail.pdf', date: '2 hours ago', analyzed: true },
  { name: 'Decision_tribunal.docx', date: 'Yesterday', analyzed: false },
];

export function DocumentAnalyzerPage() {
  const { t } = useTranslation();
  const [view, setView] = useState<'upload' | 'analysis'>('upload');
  const [search, setSearch] = useState('');

  const analysisResult = {
    summary: 'This is a standard commercial lease agreement between a landlord and a tenant for office space in Algiers.',
    clauses: [
      'Clause 4: Rent escalation of 5% annually - above market average',
      'Clause 12: Tenant responsible for all maintenance costs',
      'Clause 18: Termination requires 90 days notice',
    ],
    risks: [
      'Unlimited personal guarantee in Clause 22',
      'No cap on service charge increases',
    ],
    articles: ['Code Civil - Art. 462', 'Loi 08-12 - Art. 15'],
  };

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('analyzer.overline')}</p>
          <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('analyzer.title')}</h1>
        </div>
        <SearchBar placeholder={t('analyzer.searchPlaceholder')} value={search} onChange={setSearch} className="w-72" />
      </div>

      {view === 'upload' ? (
        <>
          <div className="rounded-[20px] border-2 border-dashed border-border-light bg-white p-16 text-center mb-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] hover:border-gold/40 transition-colors cursor-pointer">
            <UploadCloud className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">{t('analyzer.uploadTitle')}</h3>
            <p className="text-sm text-text-secondary mb-5">{t('analyzer.uploadFormats')}</p>
            <Button variant="primary" size="md">{t('analyzer.browse')}</Button>
          </div>

          <div className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
            <h3 className="text-base font-semibold text-text-primary mb-4">{t('analyzer.recent')}</h3>
            <div className="space-y-3">
              {recentUploads.map((doc) => (
                <div key={doc.name} className="flex items-center gap-4 p-4 rounded-xl border border-border-light">
                  <div className="w-10 h-10 rounded-xl bg-soft-white flex items-center justify-center">
                    <File className="w-5 h-5 text-text-muted" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{doc.name}</p>
                    <p className="text-xs text-text-muted">{doc.date}</p>
                  </div>
                  <Button
                    variant={doc.analyzed ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => doc.analyzed && setView('analysis')}
                  >
                    {doc.analyzed ? t('analyzer.viewAnalysis') : t('analyzer.analyze')}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-5">
          <button onClick={() => setView('upload')} className="text-sm text-gold font-semibold hover:underline mb-4 inline-block">
            {t('analyzer.back')}
          </button>

          <div className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text-primary">Analysis: Contrat_bail.pdf</h3>
              <Button variant="secondary" size="sm">
                <Download className="w-4 h-4 mr-1.5" /> {t('analyzer.downloadPdf')}
              </Button>
            </div>

            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-soft-white">
                <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gold" /> {t('analyzer.summary')}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">{analysisResult.summary}</p>
              </div>

              <div className="p-4 rounded-xl bg-soft-white">
                <h4 className="text-sm font-semibold text-text-primary mb-3">{t('analyzer.keyClauses')}</h4>
                <ul className="space-y-2">
                  {analysisResult.clauses.map((clause, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {clause}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-soft-white">
                <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" /> {t('analyzer.risks')}
                </h4>
                <ul className="space-y-2">
                  {analysisResult.risks.map((risk, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                      {risk}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-soft-white">
                <h4 className="text-sm font-semibold text-text-primary mb-3">{t('analyzer.legalArticles')}</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.articles.map((art) => (
                    <button key={art} className="text-xs font-medium text-navy px-3 py-1.5 rounded-full border border-navy/20 bg-navy/5 hover:bg-navy/10 transition-colors">
                      {art}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

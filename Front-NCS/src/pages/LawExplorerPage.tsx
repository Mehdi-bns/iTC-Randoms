import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/ui/SearchBar';
import { Pill } from '../components/ui/Pill';
import { Button } from '../components/ui/Button';
import { BookOpen, FileText } from 'lucide-react';
import { fetchLegalDocuments, type LegalDocument } from '../lib/api';

const filters = ['All', 'Civil', 'Commercial', 'Penal', 'Family'];

const filterKeys: Record<string, string> = {
  All: 'explorer.all',
  Civil: 'explorer.civil',
  Commercial: 'explorer.commercial',
  Penal: 'explorer.criminal',
  Family: 'explorer.family',
};

export function LawExplorerPage() {
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [docs, setDocs] = useState<LegalDocument[]>([]);
  const [error, setError] = useState<string | null>(null);
  const isArabic = i18n.language?.startsWith('ar');

  useEffect(() => {
    let cancelled = false;
    fetchLegalDocuments()
      .then((data) => {
        if (!cancelled) setDocs(data);
      })
      .catch(() => {
        if (!cancelled) setError(t('explorer.loadError', 'Impossible de charger les documents juridiques.'));
      });
    return () => {
      cancelled = true;
    };
  }, [t]);

  const title = (doc: LegalDocument) => (isArabic ? doc.title_ar : doc.title_fr);

  const filtered = docs.filter((d) => {
    if (filter !== 'All' && d.category !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return d.title_fr.toLowerCase().includes(q) || d.title_ar.includes(search);
    }
    return true;
  });

  // PDF urls are relative ("/api/...") and resolved by the dev proxy / same origin.
  const openPdf = (doc: LegalDocument) => window.open(doc.pdf_url, '_blank', 'noopener');

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('explorer.overline')}</p>
          <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('explorer.title')}</h1>
        </div>
        <SearchBar placeholder={t('explorer.searchPlaceholder')} value={search} onChange={setSearch} className="w-72" />
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto">
        {filters.map((f) => (
          <Pill key={f} active={filter === f} onClick={() => setFilter(f)}>{t(filterKeys[f])}</Pill>
        ))}
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div className="rounded-[20px] border border-border-light bg-white shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] overflow-hidden">
        {filtered.length === 0 && !error && (
          <p className="p-6 text-sm text-text-muted">{t('explorer.empty', 'Aucun document.')}</p>
        )}
        {filtered.map((doc, i) => (
          <div
            key={doc.slug}
            className={`flex items-center gap-4 p-5 hover:bg-soft-white transition-colors ${
              i < filtered.length - 1 ? 'border-b border-border-subtle' : ''
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-navy" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-sm font-semibold text-text-primary">{title(doc)}</span>
              <p className="text-xs text-text-muted mt-0.5">{t(filterKeys[doc.category] || doc.category)}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => openPdf(doc)} className="shrink-0">
              <FileText className="w-4 h-4 mr-1.5" />
              {t('explorer.viewPdf', 'Voir le PDF')}
            </Button>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

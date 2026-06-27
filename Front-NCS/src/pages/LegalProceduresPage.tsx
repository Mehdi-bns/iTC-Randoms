import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/ui/SearchBar';
import { Pill } from '../components/ui/Pill';
import { Clock, ArrowRight } from 'lucide-react';

const procedures = [
  { title: 'Création SARL', titleKey: 'procedures.creationSARL', category: 'Business', descKey: 'procedures.creationSARLDesc', duration: '2-3 weeks' },
  { title: 'Divorce Procedure', titleKey: 'procedures.divorce', category: 'Family', descKey: 'procedures.divorceDesc', duration: '1-3 months' },
  { title: 'Property Transfer', titleKey: 'procedures.property', category: 'Real Estate', descKey: 'procedures.propertyDesc', duration: '4-6 weeks' },
  { title: 'Work Contract', titleKey: 'procedures.workContract', category: 'Labor', descKey: 'procedures.workContractDesc', duration: '1 week' },
  { title: 'Citizenship Application', titleKey: 'procedures.citizenship', category: 'Civil', descKey: 'procedures.citizenshipDesc', duration: '6-12 months' },
  { title: 'Tax Registration', titleKey: 'procedures.taxRegistration', category: 'Tax', descKey: 'procedures.taxRegistrationDesc', duration: '2-3 weeks' },
];

const categories = ['All', 'Business', 'Family', 'Real Estate', 'Labor', 'Civil', 'Tax'];

const categoryKeys: Record<string, string> = {
  All: 'procedures.all',
  Business: 'procedures.business',
  Family: 'procedures.family',
  'Real Estate': 'procedures.realEstate',
  Labor: 'procedures.labor',
  Civil: 'procedures.civil',
  Tax: 'procedures.tax',
};

export function LegalProceduresPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = procedures.filter((p) => {
    if (category !== 'All' && p.category !== category) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('procedures.overline')}</p>
          <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('procedures.title')}</h1>
        </div>
        <SearchBar placeholder={t('procedures.searchPlaceholder')} value={search} onChange={setSearch} className="w-72" />
      </div>

      <div className="flex gap-2 mb-8">
        {categories.map((c) => (
          <Pill key={c} active={category === c} onClick={() => setCategory(c)}>{t(categoryKeys[c])}</Pill>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {filtered.map((proc) => (
          <div key={proc.title} className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.08)] transition-all cursor-pointer group">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-semibold text-gold uppercase bg-gold/5 px-2.5 py-1 rounded-full">{t(categoryKeys[proc.category])}</span>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-gold transition-colors">{t(proc.titleKey)}</h3>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">{t(proc.descKey)}</p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <Clock className="w-3.5 h-3.5" />
                {proc.duration}
              </span>
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-gold transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

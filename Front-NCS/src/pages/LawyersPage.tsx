import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/ui/SearchBar';
import { Pill } from '../components/ui/Pill';
import { Badge } from '../components/ui/Badge';
import { MapPin, ChevronDown } from 'lucide-react';
import { fetchLawyers } from '../lib/api';

type LawyerCard = {
  id: number;
  name: string;
  specialization: string;
  city: string;
  verified: boolean;
  image: string;
};

// Shown while the backend has no lawyers seeded (or is unreachable) so the page
// still renders meaningfully.
const fallbackLawyers: LawyerCard[] = [
  { id: 1, name: 'Me. Ahmed Benali', specialization: 'Commercial Law', city: 'Algiers', verified: true, image: 'AB' },
  { id: 2, name: 'Me. Sarah Mansouri', specialization: 'Family Law', city: 'Oran', verified: true, image: 'SM' },
  { id: 3, name: 'Me. Karim Ouali', specialization: 'Real Estate', city: 'Constantine', verified: true, image: 'KO' },
  { id: 4, name: 'Me. Leila Bouzid', specialization: 'Labor Law', city: 'Algiers', verified: false, image: 'LB' },
  { id: 5, name: 'Me. Reda Cherif', specialization: 'Criminal Law', city: 'Annaba', verified: true, image: 'RC' },
  { id: 6, name: 'Me. Nadia Tazi', specialization: 'Tax Law', city: 'Blida', verified: true, image: 'NT' },
];

function initials(name: string): string {
  const parts = name.replace(/^Me\.?\s*/i, '').trim().split(/\s+/);
  return (parts[0]?.[0] ?? '').concat(parts[1]?.[0] ?? '').toUpperCase() || '?';
}

const specializations = ['All', 'Commercial', 'Family', 'Real Estate', 'Labor', 'Criminal', 'Tax'];
const cities = ['All', 'Algiers', 'Oran', 'Constantine', 'Annaba', 'Blida'];

const specKeys: Record<string, string> = {
  All: 'lawyers.all',
  Commercial: 'lawyers.commercial',
  Family: 'lawyers.family',
  'Real Estate': 'lawyers.realEstate',
  Labor: 'lawyers.labor',
  Criminal: 'lawyers.criminal',
  Tax: 'lawyers.tax',
};

const cityKeys: Record<string, string> = {
  All: 'lawyers.all',
  Algiers: 'lawyers.alger',
  Oran: 'lawyers.oran',
  Constantine: 'lawyers.constantine',
  Annaba: 'lawyers.annaba',
  Blida: 'lawyers.blida',
};

export function LawyersPage() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [spec, setSpec] = useState('All');
  const [city, setCity] = useState('All');
  const [lawyers, setLawyers] = useState<LawyerCard[]>(fallbackLawyers);
  const [usingFallback, setUsingFallback] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchLawyers()
      .then((data) => {
        if (cancelled || !Array.isArray(data) || data.length === 0) return;
        setLawyers(
          data.map((l) => ({
            id: l.id,
            name: l.full_name || l.profession || `Lawyer #${l.id}`,
            specialization: l.specialty || l.profession || '',
            city: '',
            verified: l.verification_status === 'verified',
            image: initials(l.full_name || l.profession || '?'),
          })),
        );
        setUsingFallback(false);
      })
      .catch(() => {
        /* keep fallback list; backend unreachable */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = lawyers.filter((l) => {
    if (spec !== 'All' && l.specialization !== spec + ' Law') return false;
    if (city !== 'All' && l.city !== city) return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('lawyers.overline')}</p>
          <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('lawyers.title')}</h1>
          {usingFallback && (
            <p className="text-[11px] text-text-muted mt-1">{t('lawyers.demoData', 'Données de démonstration')}</p>
          )}
        </div>
        <SearchBar placeholder={t('lawyers.searchPlaceholder')} value={search} onChange={setSearch} className="w-72" />
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="flex gap-2">
          {specializations.map((s) => (
            <Pill key={s} active={spec === s} onClick={() => setSpec(s)}>{t(specKeys[s])}</Pill>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary px-3 py-2 rounded-full border border-border-light bg-white">
          <MapPin className="w-3.5 h-3.5" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-transparent border-0 outline-none text-text-primary text-xs font-semibold cursor-pointer"
          >
            {cities.map((c) => <option key={c} value={c}>{t(cityKeys[c])}</option>)}
          </select>
          <ChevronDown className="w-3 h-3" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {filtered.map((lawyer) => (
          <Link
            key={lawyer.id}
            to={`/lawyers/${lawyer.id}`}
            className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.08)] transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-white text-lg font-bold">
                {lawyer.image}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-text-primary">{lawyer.name}</h3>
                  {lawyer.verified && <Badge variant="green">{t('lawyers.verified')}</Badge>}
                </div>
                <p className="text-sm text-text-secondary">{lawyer.specialization}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {lawyer.city}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}

import { useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/ui/SearchBar';
import { Pill } from '../components/ui/Pill';
import { Calendar, ArrowRight } from 'lucide-react';

const articles = [
  { title: 'New Commercial Law Amendments 2026', category: 'Legislation', date: 'Jun 24, 2026', featured: true, desc: 'Major reforms to Algeria\'s commercial code aimed at simplifying business registration and reducing bureaucratic hurdles for entrepreneurs.' },
  { title: 'Understanding Your Rights as a Tenant', category: 'Rights', date: 'Jun 22, 2026', desc: 'A comprehensive guide to tenant rights under Algerian law, including lease agreements, rent increases, and eviction procedures.' },
  { title: 'Digital Transformation of Courts', category: 'Technology', date: 'Jun 20, 2026', desc: 'Algeria\'s judicial system embraces digital transformation with e-filing systems and virtual court hearings.' },
  { title: 'New Labor Law Reforms Explained', category: 'Labor', date: 'Jun 18, 2026', desc: 'Recent changes to labor laws affecting employee rights, working hours, and severance packages.' },
  { title: 'Family Law Updates 2026', category: 'Family', date: 'Jun 15, 2026', desc: 'Important updates to family law regarding custody arrangements and alimony calculations.' },
  { title: 'Tax Guide for Freelancers', category: 'Tax', date: 'Jun 12, 2026', desc: 'Essential tax information for freelancers and independent contractors operating in Algeria.' },
];

const categories = ['All', 'Legislation', 'Rights', 'Technology', 'Labor', 'Family', 'Tax'];

export function NewsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = articles.filter((a) => {
    if (category !== 'All' && a.category !== category) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const featured = filtered.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured);

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">News</p>
          <h1 className="text-[28px] font-bold text-text-primary mt-1">Legal News</h1>
        </div>
        <SearchBar placeholder="Search articles..." value={search} onChange={setSearch} className="w-72" />
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto">
        {categories.map((c) => (
          <Pill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Pill>
        ))}
      </div>

      {featured && (
        <div className="rounded-[20px] border border-border-light bg-white overflow-hidden shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] mb-5 group cursor-pointer">
          <div className="h-52 bg-navy" />
          <div className="p-7">
            <span className="text-[11px] font-bold text-gold uppercase tracking-wider">{featured.category}</span>
            <h2 className="text-2xl font-bold text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">{featured.title}</h2>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">{featured.desc}</p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <Calendar className="w-3.5 h-3.5" />
                {featured.date}
              </span>
              <span className="text-sm font-semibold text-gold flex items-center gap-1">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-5">
        {rest.map((article) => (
          <div key={article.title} className="rounded-[20px] border border-border-light bg-white overflow-hidden shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] group cursor-pointer">
            <div className="h-36 bg-gray-100" />
            <div className="p-5">
              <span className="text-[11px] font-bold text-gold uppercase tracking-wider">{article.category}</span>
              <h3 className="text-base font-semibold text-text-primary mt-2 mb-2 group-hover:text-gold transition-colors">{article.title}</h3>
              <p className="text-sm text-text-secondary mb-3 leading-relaxed line-clamp-2">{article.desc}</p>
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}

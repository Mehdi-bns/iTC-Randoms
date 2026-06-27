import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { Bookmark, Scale, FileText, Users, MessageSquare } from 'lucide-react';

const tabs = [
  { key: 'laws', labelKey: 'saved.laws', icon: Scale },
  { key: 'procedures', labelKey: 'saved.procedures', icon: FileText },
  { key: 'lawyers', labelKey: 'saved.lawyers', icon: Users },
  { key: 'conversations', labelKey: 'saved.conversations', icon: MessageSquare },
];

const savedItems: Record<string, { title: string; subtitle: string }[]> = {
  laws: [
    { title: 'Code de Commerce - Art. 564', subtitle: 'Commercial Law' },
    { title: 'Code Civil - Art. 32', subtitle: 'Civil Law' },
  ],
  procedures: [
    { title: 'Création SARL', subtitle: 'Business Procedure' },
    { title: 'Divorce Procedure', subtitle: 'Family Law' },
  ],
  lawyers: [
    { title: 'Me. Ahmed Benali', subtitle: 'Commercial Law - Algiers' },
    { title: 'Me. Sarah Mansouri', subtitle: 'Family Law - Oran' },
  ],
  conversations: [
    { title: 'SARL Registration', subtitle: 'June 24, 2026' },
    { title: 'Contract Review', subtitle: 'June 22, 2026' },
  ],
};

export function SavedPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('laws');

  const items = savedItems[activeTab] || [];

  return (
    <AppLayout>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('saved.overline')}</p>
        <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('saved.title')}</h1>
      </div>

      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full border transition-colors ${
                activeTab === tab.key
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-text-secondary border-border-light hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t(tab.labelKey)}
            </button>
          );
        })}
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-[20px] border border-border-light bg-white p-5 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <Bookmark className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                <p className="text-xs text-text-muted">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-border-light bg-white p-16 text-center shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          <Bookmark className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-base font-semibold text-text-primary mb-1">{t('saved.emptyTitle')}</p>
          <p className="text-sm text-text-secondary">{t('saved.emptyDesc')}</p>
        </div>
      )}
    </AppLayout>
  );
}

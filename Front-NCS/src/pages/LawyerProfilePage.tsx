import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Star, MapPin, Phone, Mail, Clock, Calendar, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const tabs = ['About', 'Practice Areas', 'Languages', 'Reviews', 'Information'];

const tabKeys: Record<string, string> = {
  About: 'profile.about',
  'Practice Areas': 'profile.practiceAreas',
  Languages: 'profile.languages',
  Reviews: 'profile.reviews',
  Information: 'profile.info',
};

const reviews = [
  { name: 'Mohamed K.', text: 'Very professional and helpful. Explained everything clearly.', rating: 5 },
  { name: 'Sara B.', text: 'Excellent service. Highly recommended for commercial law matters.', rating: 5 },
];

export function LawyerProfilePage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('About');

  return (
    <AppLayout>
      <div className="rounded-[20px] border border-border-light bg-white overflow-hidden shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] mb-5">
        <div className="h-40 bg-navy" />
        <div className="px-8 pb-6 -mt-12">
          <div className="flex items-end gap-5 mb-6">
            <div className="w-24 h-24 rounded-full border-4 border-white bg-navy flex items-center justify-center text-white text-3xl font-bold">
              MK
            </div>
            <div className="flex-1 pb-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-text-primary">Me. Karim Ouali</h1>
                <Badge variant="green">{t('lawyers.verified')}</Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-text-secondary">
                <span className="flex items-center gap-1"><Star className="w-4 h-4 text-gold fill-gold" /> 4.8</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Algiers</span>
                <span>Commercial Law</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" size="sm">{t('profile.contact')}</Button>
              <Button variant="secondary" size="sm">{t('profile.book')}</Button>
            </div>
          </div>

          <div className="flex gap-6 border-b border-border-subtle">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-semibold pb-3 border-b-2 transition-colors ${
                  activeTab === tab ? 'text-gold border-gold' : 'text-text-muted border-transparent hover:text-text-primary'
                }`}
              >
                {t(tabKeys[tab])}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_300px] gap-5 items-start">
        <div className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          {activeTab === 'About' && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">{t('profile.about')}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                With over 15 years of experience in commercial law, Me. Karim Ouali has assisted numerous businesses
                with corporate structuring, contract negotiation, and regulatory compliance. He is recognized for his
                thorough approach and dedication to client success.
              </p>
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">{t('profile.reviews')}</h4>
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div key={r.name} className="p-4 rounded-xl bg-soft-white">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-text-primary">{r.name}</span>
                        <span className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < r.rating ? 'text-gold fill-gold' : 'text-gray-200'}`} />
                          ))}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === 'Practice Areas' && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">{t('profile.practiceAreas')}</h3>
              <div className="space-y-3">
                {['Corporate Law', 'Contract Law', 'Mergers & Acquisitions', 'Compliance'].map((area) => (
                  <div key={area} className="flex items-center justify-between p-3 rounded-xl border border-border-light">
                    <span className="text-sm text-text-primary font-medium">{area}</span>
                    <ChevronRight className="w-4 h-4 text-text-muted" />
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'Languages' && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">{t('profile.languages')}</h3>
              <div className="space-y-3">
                {[{ lang: 'Arabic', level: 'Native' }, { lang: 'French', level: 'Fluent' }, { lang: 'English', level: 'Advanced' }].map((l) => (
                  <div key={l.lang} className="flex items-center justify-between p-3 rounded-xl border border-border-light">
                    <span className="text-sm text-text-primary font-medium">{l.lang}</span>
                    <span className="text-xs text-text-muted">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {(activeTab === 'Reviews' || activeTab === 'Information') && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">{t(tabKeys[activeTab] || activeTab)}</h3>
              <p className="text-sm text-text-secondary">{t('settings.comingSoon')}</p>
            </div>
          )}
        </div>

        <aside className="rounded-[20px] border border-border-light bg-white p-5 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <Phone className="w-4 h-4 text-text-muted" />
            <span className="text-text-primary">+213 550 12 34 56</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Mail className="w-4 h-4 text-text-muted" />
            <span className="text-text-primary">k.ouali@lawi.dz</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-text-muted" />
            <span className="text-text-primary">Algiers, Algeria</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Clock className="w-4 h-4 text-text-muted" />
            <span className="text-text-primary">9:00 AM - 5:00 PM</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-text-muted" />
            <span className="text-text-primary">Sun - Thu</span>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}

import { useTranslation } from 'react-i18next';
import { Sparkles, Plus, Mic, Upload, Zap, BadgeCheck } from 'lucide-react';

export function DashboardPreview() {
  const { t } = useTranslation();

  const recentItems = [
    { key: 'dashboard.recent1', timeKey: 'dashboard.time1' },
    { key: 'dashboard.recent2', timeKey: 'dashboard.time2' },
    { key: 'dashboard.recent3', timeKey: 'dashboard.time3' },
  ];

  const legalCodesKeys = ['dashboard.codeCivil', 'dashboard.codePenal', 'dashboard.codeCommerce'];

  const messages = [
    { role: 'assistant', content: t('dashboard.assistantWelcome') },
    { role: 'user', content: t('dashboard.userQuestion') },
    {
      role: 'assistant',
      content: t('dashboard.assistantResponse'),
      steps: [
        t('dashboard.step1'),
        t('dashboard.step2'),
        t('dashboard.step3'),
        t('dashboard.step4'),
      ],
    },
  ];

  return (
    <section className="pb-16">
      <div className="mx-auto px-8" style={{ maxWidth: '1400px' }}>
        <div className="grid grid-cols-[240px_1fr_260px] gap-5 items-start">
          {/* Left Column - Recent Activity */}
          <aside className="rounded-[20px] border border-border-light bg-white p-5 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
            <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-4">{t('dashboard.recentActivity')}</p>
            <div className="space-y-1 mb-6">
              {recentItems.map((item) => (
                <div key={item.key} className="px-3 py-2.5 rounded-xl hover:bg-soft-white transition-colors cursor-pointer">
                  <p className="text-sm font-medium text-text-primary">{t(item.key)}</p>
                  <p className="text-[11px] text-text-muted mt-0.5">{t(item.timeKey)}</p>
                </div>
              ))}
            </div>

            <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-3">{t('dashboard.legalCode')}</p>
            <div className="flex flex-wrap gap-2">
              {legalCodesKeys.map((key) => (
                <span key={key} className="text-xs font-semibold text-text-secondary px-3 py-1.5 rounded-full border border-border-light bg-white">
                  {t(key)}
                </span>
              ))}
            </div>
          </aside>

          {/* Center Column - AI Chat */}
          <div className="rounded-[20px] border border-border-light bg-white shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border-subtle">
              <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-text-primary">{t('dashboard.chatHeader')}</div>
                <div className="text-xs text-text-muted">{t('dashboard.chatSubtitle')}</div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.12)]" />
            </div>

            <div className="px-6 py-5 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-[20px] px-5 py-3.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-navy text-white rounded-tr-md'
                      : 'bg-white text-text-secondary border border-border-light shadow-[0_1px_2px_0_rgba(0,0,0,0.04)] rounded-tl-md'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.steps && (
                      <ol className="mt-3 space-y-1.5 list-decimal ms-4">
                        {msg.steps.map((step, j) => (
                          <li key={j} className="text-sm">{step}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-3 mt-3 ms-[54px]">
                <button className="text-[11px] font-semibold text-gold/80 hover:text-gold transition-colors">{t('hero.chatLink')}</button>
                <span className="text-text-muted text-[11px]">|</span>
                <button className="text-[11px] font-semibold text-gold/80 hover:text-gold transition-colors">{t('hero.chatCopy')}</button>
              </div>
            </div>

            <div className="px-6 pb-5">
              <div className="flex items-center gap-2 ps-3 pe-2 py-2 rounded-[18px] border border-border-light bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
                <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-sm text-text-muted">{t('dashboard.chatInput')}</span>
                <span className="text-xs font-medium text-text-muted px-2 py-1 rounded-md bg-gray-50 border border-border-light">GPT-4</span>
                <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-full bg-navy flex items-center justify-center hover:bg-navy-light transition-colors">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Stacked Cards */}
          <aside className="space-y-4">
            <div className="rounded-[20px] border-2 border-dashed border-border-light bg-white p-5 text-center shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
              <Upload className="w-7 h-7 text-text-muted mx-auto mb-3" />
              <p className="text-sm font-medium text-text-primary mb-1">{t('dashboard.uploadText')}</p>
              <div className="flex items-center justify-center gap-3 text-xs text-text-muted">
                <span>{t('dashboard.uploadPdf')}</span>
                <span className="w-1 h-1 rounded-full bg-text-muted" />
                <span>{t('dashboard.uploadDocx')}</span>
                <span className="w-1 h-1 rounded-full bg-text-muted" />
                <span>{t('dashboard.uploadSize')}</span>
              </div>
            </div>

            <div className="rounded-[20px] bg-navy text-white p-6 shadow-[0_8px_25px_-5px_rgba(15,23,42,0.2)]">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-gold" />
                <span className="text-lg font-bold">{t('dashboard.premiumTitle')}</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-300 mb-4">
                {t('dashboard.premiumDesc')}
              </p>
              <button className="w-full py-2.5 rounded-xl bg-gold text-navy text-sm font-bold hover:bg-gold-muted transition-colors">
                {t('dashboard.premiumCTA')}
              </button>
            </div>

            <div className="rounded-[20px] border border-border-light bg-white p-4 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/80 flex items-center justify-center text-white text-[10px] font-black shrink-0">
                  {t('hero.badge')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t('dashboard.expertTitle')}</p>
                  <p className="text-xs text-text-muted">{t('dashboard.expertSubtitle')}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border-subtle text-xs text-green-600 font-medium">
                <BadgeCheck className="w-3.5 h-3.5" />
                {t('dashboard.expertBadge')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Sparkles } from 'lucide-react';

export function ChatbotDemoSection() {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState('');

  return (
    <section className="py-20 border-t border-border-subtle">
      <div className="mx-auto px-8" style={{ maxWidth: '1280px' }}>
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase mb-3">{t('chatbot.overline')}</p>

        <div className="grid grid-cols-2 gap-14 items-start">
          <div>
            <h2 className="text-[32px] leading-[1.12] font-bold text-text-primary mb-4">
              {t('chatbot.title')}
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary mb-8">
              {t('chatbot.desc')}
            </p>

            <p className="text-[11px] font-bold tracking-[0.14em] text-text-muted uppercase mb-3">{t('chatbot.tryAsking')}</p>
            <div className="rounded-xl border border-border-light bg-surface overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  className="w-full text-left px-5 py-3.5 text-sm text-text-secondary hover:bg-soft-white transition-colors border-b border-border-subtle last:border-b-0"
                >
                  {t(`chatbot.suggestion${i}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border-light bg-white/90 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.08)] p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-text-primary">{t('chatbot.aiName')}</div>
                <div className="text-xs text-text-muted">{t('chatbot.status')}</div>
              </div>
            </div>

            <div className="rounded-xl bg-[#f7f5fa] px-4 py-3 mb-5">
              <p className="text-sm leading-relaxed text-text-secondary">
                {t('chatbot.greeting')}
              </p>
            </div>

            <div className="flex items-center gap-2 pl-4 pr-1.5 py-1.5 border border-border-light rounded-full bg-white">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('chatbot.placeholder')}
                className="flex-1 text-sm text-text-primary outline-none bg-transparent placeholder:text-text-muted"
              />
              <button className="w-9 h-9 rounded-full bg-navy flex items-center justify-center hover:bg-navy-light transition-colors">
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

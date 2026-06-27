import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { ChatBubble } from '../components/chat/ChatBubble';
import { ChatInput } from '../components/chat/ChatInput';
import { Upload, Zap, BadgeCheck, Sparkles } from 'lucide-react';
import { sendChatMessage, ApiError } from '../lib/api';

type Message = {
  role: 'assistant' | 'user';
  content: string;
  steps?: string[];
  sources?: string[];
};

const recentItems = [
  { title: 'Statut Auto-entrepreneur', time: 'IL Y A 2H' },
  { title: 'Contrat de bail commercial', time: 'HIER' },
  { title: 'Procédure de divorce', time: '2 JOURS' },
];

const legalCodes = ['Code Civil', 'Code Pénal', 'Commerce', 'Famille'];

const initialMessages: Message[] = [
  { role: 'assistant', content: 'Bonjour.\n\nComment puis-je vous assister dans vos démarches juridiques aujourd\'hui ? Je peux analyser vos documents ou répondre à vos questions sur le droit algérien.' },
];

const codeKeys = ['codeCivil', 'codePenal', 'codeCommerce', 'codeFamille'];

export function DashboardPage() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [loading, setLoading] = useState(false);
  const conversationId = useRef<number | undefined>(undefined);

  const handleSend = async (text: string) => {
    if (loading) return;
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);
    try {
      const res = await sendChatMessage(text, conversationId.current);
      conversationId.current = res.conversation_id;
      const sources = (res.sources ?? []).map((s) => (typeof s === 'string' ? s : JSON.stringify(s)));
      setMessages((prev) => [...prev, { role: 'assistant', content: res.answer, sources }]);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? `Erreur: ${err.message}`
          : 'Impossible de joindre le serveur. Vérifiez que le backend est démarré.';
      setMessages((prev) => [...prev, { role: 'assistant', content: message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-[240px_1fr_260px] gap-5 items-start">
        {/* Left Column - Recent Activity */}
        <aside className="rounded-[20px] border border-border-light bg-white p-5 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-4">{t('dashboard.recentActivity')}</p>
          <div className="space-y-1 mb-6">
            {recentItems.map((item, i) => (
              <button key={item.title} className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-soft-white transition-colors">
                <p className="text-sm font-medium text-text-primary">{t(`dashboard.recent${i + 1}`)}</p>
                <p className="text-[11px] text-text-muted mt-0.5">{t(`dashboard.time${i + 1}`)}</p>
              </button>
            ))}
          </div>

          <p className="text-[11px] font-bold tracking-[0.1em] text-text-muted uppercase mb-3">{t('dashboard.legalCode')}</p>
          <div className="flex flex-wrap gap-2">
            {legalCodes.map((code, i) => (
              <button key={code} className="text-xs font-semibold text-text-secondary px-3 py-1.5 rounded-full border border-border-light bg-white hover:border-navy/30 hover:text-text-primary transition-colors">
                {t(`dashboard.${codeKeys[i]}`)}
              </button>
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
            <div className={`w-2.5 h-2.5 rounded-full ${loading ? 'bg-amber-400 shadow-[0_0_0_4px_rgba(251,191,36,0.12)]' : 'bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.12)]'}`} />
          </div>

          <div className="px-6 py-5 space-y-4 min-h-[400px] max-h-[500px] overflow-y-auto">
            {messages.map((msg, i) => (
              <ChatBubble key={i} role={msg.role} content={msg.content} steps={msg.steps} sources={msg.sources} />
            ))}
            {loading && <ChatBubble role="assistant" content={t('dashboard.thinking', '…')} />}
          </div>

          <div className="px-6 pb-5">
            <ChatInput onSend={handleSend} placeholder={t('dashboard.chatInput')} />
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
                DZ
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
    </AppLayout>
  );
}

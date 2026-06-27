import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { ChatBubble } from '../components/chat/ChatBubble';
import { ChatInput } from '../components/chat/ChatInput';
import { Badge } from '../components/ui/Badge';
import { Sparkles, ChevronRight } from 'lucide-react';
import { sendChatMessage, ApiError, type ChatSource } from '../lib/api';

type ChatMessage = { role: 'assistant' | 'user'; content: string };

const initialMessages: ChatMessage[] = [
  { role: 'assistant', content: 'Bonjour.\n\nComment puis-je vous assister dans vos démarches juridiques aujourd\'hui ? Je peux analyser vos documents ou répondre à vos questions sur le droit algérien.' },
];

const badgeTypeLabel: Record<string, string> = {
  Loi: 'chat.badgeLaw',
  Article: 'chat.badgeArticle',
  Procédure: 'chat.badgeProcedure',
};

// Best-effort extraction of a human-readable label from a backend source object,
// whose exact shape depends on the RAG pipeline.
function sourceLabel(source: ChatSource, index: number): string {
  if (typeof source === 'string') return source;
  const s = source as Record<string, unknown>;
  const candidate =
    s.title ?? s.source ?? s.article_number ?? s.code_name ?? s.reference ?? s.name;
  return candidate ? String(candidate) : `Source ${index + 1}`;
}

export function ChatPage() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [sources, setSources] = useState<ChatSource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const conversationId = useRef<number | undefined>(undefined);

  const handleSend = async (text: string) => {
    if (loading) return;
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await sendChatMessage(text, conversationId.current);
      conversationId.current = res.conversation_id;
      setMessages((prev) => [...prev, { role: 'assistant', content: res.answer }]);
      setSources(res.sources ?? []);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? `${t('chat.errorPrefix', 'Erreur')}: ${err.message}`
          : t('chat.errorNetwork', 'Impossible de joindre le serveur. Vérifiez que le backend est démarré.');
      setError(message);
      setMessages((prev) => [...prev, { role: 'assistant', content: message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-[1fr_280px] gap-5 items-start">
        <div className="rounded-[20px] border border-border-light bg-white shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-border-subtle">
            <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-text-primary">{t('chat.header')}</div>
              <div className="text-xs text-text-muted">{t('chat.subtitle')}</div>
            </div>
            <div className={`w-2.5 h-2.5 rounded-full ${loading ? 'bg-amber-400 shadow-[0_0_0_4px_rgba(251,191,36,0.12)]' : 'bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.12)]'}`} />
          </div>

          <div className="px-6 py-5 space-y-4 min-h-[500px] max-h-[600px] overflow-y-auto">
            {messages.map((msg, i) => (
              <ChatBubble key={i} role={msg.role} content={msg.content} />
            ))}
            {loading && (
              <ChatBubble role="assistant" content={t('chat.thinking', '…')} />
            )}
          </div>

          <div className="px-6 pb-5">
            {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
            <ChatInput onSend={handleSend} placeholder={t('chat.input')} />
          </div>
        </div>

        <aside className="rounded-[20px] border border-border-light bg-white p-5 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          <p className="text-sm font-semibold text-text-primary mb-4">{t('chat.sources')}</p>
          <div className="space-y-3">
            {sources.length === 0 && (
              <p className="text-xs text-text-muted">{t('chat.noSources', 'Les sources citées apparaîtront ici.')}</p>
            )}
            {sources.map((law, i) => (
              <div key={i} className="w-full text-left p-3 rounded-xl border border-border-light hover:bg-soft-white transition-colors group">
                <Badge variant="navy" className="mb-2">{t(badgeTypeLabel.Article)}</Badge>
                <p className="text-sm font-medium text-text-primary group-hover:text-gold transition-colors break-words">{sourceLabel(law, i)}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-border-subtle">
            <p className="text-sm font-semibold text-text-primary mb-3">{t('chat.suggestedLawyers')}</p>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-soft-white">
              <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white text-sm font-bold">MK</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Me. Karim</p>
                <p className="text-xs text-text-muted">Droit Commercial</p>
              </div>
              <ChevronRight className="w-4 h-4 text-text-muted" />
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  steps?: string[];
  sources?: string[];
}

export function ChatBubble({ role, content, steps, sources }: ChatBubbleProps) {
  return (
    <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] rounded-[22px] px-5 py-3.5 text-sm leading-relaxed ${
        role === 'user'
          ? 'bg-navy text-white rounded-tr-md'
          : 'bg-white text-text-secondary border border-border-light shadow-[0_1px_2px_0_rgba(0,0,0,0.04)] rounded-tl-md'
      }`}>
        <p className="whitespace-pre-wrap">{content}</p>
        {steps && steps.length > 0 && (
          <ol className="mt-3 space-y-1.5 list-decimal pl-4">
            {steps.map((step, i) => (
              <li key={i} className="text-sm">{step}</li>
            ))}
          </ol>
        )}
        {sources && sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border-subtle">
            <p className="text-[11px] font-semibold text-text-muted uppercase mb-2">Sources</p>
            {sources.map((src, i) => (
              <button key={i} className="block text-xs text-gold hover:underline mb-1">{src}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plus, Mic, ArrowUp } from 'lucide-react';

interface ChatInputProps {
  onSend?: (message: string) => void;
  placeholder?: string;
}

export function ChatInput({ onSend, placeholder = 'Posez une question juridique...' }: ChatInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (value.trim()) {
      onSend?.(value);
      setValue('');
    }
  };

  return (
    <div className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-[18px] border border-border-light bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
      <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
        <Plus className="w-4 h-4" />
      </button>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        className="flex-1 text-sm text-text-primary outline-none bg-transparent placeholder:text-text-muted"
      />
      <div className="flex items-center gap-1">
        <span className="text-[11px] text-text-muted font-medium px-2 py-1 rounded-md bg-gray-50 border border-border-light">
          GPT-4
        </span>
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-gray-100 transition-colors">
          <Mic className="w-4 h-4" />
        </button>
        <button
          onClick={handleSend}
          className="w-9 h-9 rounded-full bg-navy flex items-center justify-center hover:bg-navy-light transition-colors"
        >
          <ArrowUp className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}

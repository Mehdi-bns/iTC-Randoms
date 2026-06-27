import { LanguageSwitcher } from './LanguageSwitcher';
import { Bell, User } from 'lucide-react';

export function Navbar() {
  return (
    <header className="h-16 border-b border-border bg-surface/80 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
      <div className="flex-1">
        {/* Can put breadcrumbs or search bar here */}
      </div>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <button className="p-2 text-muted hover:text-primary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-surface"></span>
        </button>
        <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
          <User className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

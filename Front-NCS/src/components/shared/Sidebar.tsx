import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Search, Users, FileText, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export function Sidebar() {
  const { t } = useTranslation();

  const navItems = [
    { to: '/', icon: Home, label: t('dashboard') },
    { to: '/explorer', icon: Search, label: t('explorer') },
    { to: '/directory', icon: Users, label: t('directory') },
    { to: '/analyzer', icon: FileText, label: t('analyzer') },
  ];

  return (
    <aside className="w-64 border-r border-border bg-surface h-screen sticky top-0 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-white shrink-0">
          <Scale className="w-5 h-5" />
        </div>
        <span className="font-semibold text-primary leading-tight">
          {t('appName')}
        </span>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative overflow-hidden group",
                isActive ? "text-secondary bg-secondary/10" : "text-primary-light hover:text-primary hover:bg-black/5"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={clsx("w-5 h-5 z-10", isActive ? "text-secondary" : "text-muted group-hover:text-primary")} />
                <span className="z-10">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-secondary/10 rounded-lg"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-border">
        {/* Additional footer items could go here */}
      </div>
    </aside>
  );
}

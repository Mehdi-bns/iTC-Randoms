import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { User, Globe, Sun, Bell, Lock, Shield, Info } from 'lucide-react';

const settingsSections = [
  { key: 'profile', labelKey: 'settings.profile', icon: User },
  { key: 'language', labelKey: 'settings.language', icon: Globe },
  { key: 'theme', labelKey: 'settings.theme', icon: Sun },
  { key: 'notifications', labelKey: 'settings.notifications', icon: Bell },
  { key: 'security', labelKey: 'settings.security', icon: Lock },
  { key: 'privacy', labelKey: 'settings.privacy', icon: Shield },
  { key: 'about', labelKey: 'settings.about', icon: Info },
];

export function SettingsPage() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('profile');

  const sectionContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-text-primary">{t('settings.profileInfo')}</h3>
            <div className="flex items-center gap-5 mb-6">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white text-xl font-bold">JD</div>
              <div>
                <Button variant="secondary" size="sm">{t('settings.changePhoto')}</Button>
              </div>
            </div>
            <Input label={t('settings.fullName')} defaultValue="John Doe" />
            <Input label={t('settings.email')} type="email" defaultValue="john@example.com" />
            <Input label={t('settings.phone')} type="tel" defaultValue="+213 550 12 34 56" />
            <Button variant="primary">{t('settings.saveChanges')}</Button>
          </div>
        );
      case 'language':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">{t('settings.langSection')}</h3>
            {['arabic', 'french', 'english'].map((lang) => (
              <label key={lang} className="flex items-center gap-3 p-4 rounded-xl border border-border-light cursor-pointer hover:bg-soft-white transition-colors">
                <input type="radio" name="lang" defaultChecked={lang === 'french'} className="accent-gold" />
                <span className="text-sm font-medium text-text-primary">{t(`settings.${lang}`)}</span>
              </label>
            ))}
          </div>
        );
      case 'theme':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">{t('settings.themeSection')}</h3>
            {['light', 'dark', 'system'].map((theme) => (
              <label key={theme} className="flex items-center gap-3 p-4 rounded-xl border border-border-light cursor-pointer hover:bg-soft-white transition-colors">
                <input type="radio" name="theme" defaultChecked={theme === 'light'} className="accent-gold" />
                <span className="text-sm font-medium text-text-primary">{t(`settings.${theme}`)}</span>
              </label>
            ))}
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">{t('settings.notifSection')}</h3>
            {[
              { labelKey: 'settings.emailNotif', descKey: 'settings.emailNotifDesc' },
              { labelKey: 'settings.pushNotif', descKey: 'settings.pushNotifDesc' },
              { labelKey: 'settings.weeklyDigest', descKey: 'settings.weeklyDigestDesc' },
            ].map((n) => (
              <div key={n.labelKey} className="flex items-center justify-between p-4 rounded-xl border border-border-light">
                <div>
                  <p className="text-sm font-medium text-text-primary">{t(n.labelKey)}</p>
                  <p className="text-xs text-text-muted">{t(n.descKey)}</p>
                </div>
                <div className="w-10 h-6 rounded-full bg-navy relative cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-white absolute top-1 right-1" />
                </div>
              </div>
            ))}
          </div>
        );
      case 'security':
        return (
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-text-primary">{t('settings.securitySection')}</h3>
            <Input label={t('settings.currentPassword')} type="password" />
            <Input label={t('settings.newPassword')} type="password" />
            <Input label={t('settings.confirmNewPassword')} type="password" />
            <Button variant="primary">{t('settings.updatePassword')}</Button>
          </div>
        );
      default:
        return (
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-3">{t(`settings.${activeSection}`)}</h3>
            <p className="text-sm text-text-secondary">{t('settings.comingSoon')}</p>
          </div>
        );
    }
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('settings.overline')}</p>
        <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('settings.title')}</h1>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-5 items-start">
        <div className="rounded-[20px] border border-border-light bg-white p-2 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.key}
                onClick={() => setActiveSection(section.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === section.key
                    ? 'bg-navy text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-soft-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t(section.labelKey)}
              </button>
            );
          })}
        </div>

        <div className="rounded-[20px] border border-border-light bg-white p-6 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]">
          {sectionContent()}
        </div>
      </div>
    </AppLayout>
  );
}

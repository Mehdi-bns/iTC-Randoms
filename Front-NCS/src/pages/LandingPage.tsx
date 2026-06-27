import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search, MoreVertical, Sparkles, ArrowUp, Check, FileSearch,
  FileCheck2, UsersRound, BookOpen, Gavel, CircleHelp,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LanguageSwitcher } from '../components/shared/LanguageSwitcher';

type Feature = {
  icon: LucideIcon;
  tKey: string;
  tDescKey: string;
  highlighted?: boolean;
};

const navItemKeys = ['nav.chatbot', 'nav.avocat', 'nav.constitution', 'nav.complaint'];
const navItemLinks = ['/dashboard', '/lawyers', '/law-explorer', '/complaint'];

export function LandingPage() {
  const { t } = useTranslation();

  const features: Feature[] = [
    { icon: CircleHelp, tKey: 'services.consultation', tDescKey: 'services.consultationDesc', highlighted: true },
    { icon: FileSearch, tKey: 'services.documents', tDescKey: 'services.documentsDesc' },
    { icon: FileCheck2, tKey: 'services.complaints', tDescKey: 'services.complaintsDesc' },
    { icon: UsersRound, tKey: 'services.lawyers', tDescKey: 'services.lawyersDesc' },
    { icon: BookOpen, tKey: 'services.constitution', tDescKey: 'services.constitutionDesc' },
    { icon: Gavel, tKey: 'services.procedures', tDescKey: 'services.proceduresDesc' },
  ];

  const faqKeys = [
    { qKey: 'faq.q1', aKey: 'faq.a1' },
    { qKey: 'faq.q2', aKey: 'faq.a2' },
    { qKey: 'faq.q3', aKey: 'faq.a3' },
    { qKey: 'faq.q4', aKey: 'faq.a4' },
  ];

  const assistantMessages = [
    { role: 'assistant', textKey: 'hero.assistantGreeting' },
    { role: 'user', textKey: 'hero.userQuestion' },
    { role: 'assistant', textKey: 'hero.assistantResponse', steps: ['hero.step1', 'hero.step2', 'hero.step3'] },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden" style={{
      background: `
        radial-gradient(circle at 11% 15%, rgba(255, 220, 239, 0.78), transparent 23rem),
        radial-gradient(circle at 86% 11%, rgba(221, 224, 255, 0.88), transparent 24rem),
        radial-gradient(circle at 78% 91%, rgba(214, 250, 246, 0.62), transparent 25rem),
        #ffffff
      `,
      color: '#141125',
      fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }}>
      {/* ===== STICKY HEADER ===== */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 20,
        display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
        width: 'min(100% - 44px, 1200px)', height: 64, margin: '0 auto',
        color: '#141125',
      }}>
        <Link to="/" style={{ justifySelf: 'start', fontSize: 15, fontWeight: 900, color: '#141125' }}>
          {t('nav.lawi')}
        </Link>
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(18px, 4vw, 42px)', color: '#2c2838', fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>
          {navItemKeys.map((key, i) => (
            <Link key={key} to={navItemLinks[i]} style={{ opacity: 0.76, transition: 'opacity 180ms ease' }}>
              {t(key)}
            </Link>
          ))}
        </nav>
        <div style={{ justifySelf: 'end', display: 'flex', alignItems: 'center', gap: 10 }}>
          <LanguageSwitcher />
          <button style={{ display: 'inline-flex', minWidth: 34, height: 34, alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 999, background: 'rgba(255,255,255,0.72)', color: '#141125', boxShadow: '0 8px 24px rgba(29,24,52,0.06)', cursor: 'pointer' }}>
            <Search style={{ width: 16, height: 16 }} />
          </button>
          <button style={{ display: 'inline-flex', minWidth: 34, height: 34, alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 999, background: 'rgba(255,255,255,0.72)', color: '#141125', boxShadow: '0 8px 24px rgba(29,24,52,0.06)', cursor: 'pointer' }}>
            <MoreVertical style={{ width: 16, height: 16 }} />
          </button>
          <Link to="/account-type" style={{ display: 'inline-flex', minWidth: 34, height: 34, alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 999, background: 'rgba(255,255,255,0.72)', color: '#141125', boxShadow: '0 8px 24px rgba(29,24,52,0.06)', padding: '0 14px', fontSize: 12, fontWeight: 700 }}>
            {t('nav.signup')}
          </Link>
          <Link to="/login" style={{ display: 'inline-flex', minWidth: 34, height: 34, alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 999, background: 'rgba(255,255,255,0.72)', color: '#141125', boxShadow: '0 8px 24px rgba(29,24,52,0.06)', padding: '0 14px', fontSize: 12, fontWeight: 700 }}>
            {t('nav.login')}
          </Link>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section style={{ position: 'relative', width: 'min(100% - 32px, 1120px)', margin: '0 auto', padding: 'clamp(54px, 9vw, 112px) 0 40px', textAlign: 'center' }}>
        <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          {t('hero.overline')}
        </p>
        <h1 style={{ maxWidth: 740, margin: '12px auto 14px', color: '#171323', fontSize: 'clamp(32px, 5vw, 54px)', lineHeight: 1.02, fontWeight: 700, letterSpacing: 0 }}>
          {t('hero.title')}
        </h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 14, color: '#4f4a63', fontSize: 12, fontWeight: 700 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Check style={{ width: 14, height: 14, color: '#caa748' }} /> {t('hero.checkLaw')}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Check style={{ width: 14, height: 14, color: '#caa748' }} /> {t('hero.checkPrivacy')}
          </span>
        </div>

        {/* ===== HERO SHOWCASE (Chat mockup + floating cards) ===== */}
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', alignItems: 'center', width: 'min(100%, 730px)', margin: '46px auto 18px' }}>
          {/* Floating Expertise Badge (left) */}
          <div style={{ position: 'absolute', left: -94, bottom: 116, zIndex: 3, display: 'flex', width: 156, alignItems: 'center', gap: 10, padding: 10, border: '1px solid #eee9f2', borderRadius: 8, background: 'rgba(255,255,255,0.92)', boxShadow: '0 14px 40px rgba(36,31,59,0.09)' }}>
            <div style={{ display: 'grid', width: 34, height: 34, flex: '0 0 auto', placeItems: 'center', borderRadius: 7, background: '#1b1532', color: '#fff', fontSize: 10, fontWeight: 900 }}>{t('hero.badge')}</div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: '#141125' }}>{t('hero.cardTitle')}</div>
              <div style={{ fontSize: 9, color: '#8f8a9f' }}>{t('hero.cardSubtitle')}</div>
            </div>
          </div>

          {/* Chat Panel (center) */}
          <div style={{ position: 'relative', zIndex: 2, width: 'min(100%, 620px)', padding: 18, border: '1px solid rgba(232,228,239,0.88)', borderRadius: 8, background: 'rgba(255,255,255,0.9)', boxShadow: '0 28px 70px rgba(30,25,57,0.14)', textAlign: 'left', backdropFilter: 'blur(18px)', gridColumn: '1 / 3', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'grid', width: 28, height: 28, placeItems: 'center', borderRadius: '50%', background: '#11102a', color: '#fff' }}>
                <Sparkles style={{ width: 14, height: 14 }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#141125' }}>{t('hero.chatHeader')}</div>
                <div style={{ fontSize: 10, color: '#8f8a9f' }}>{t('hero.chatSubtitle')}</div>
              </div>
              <div style={{ width: 7, height: 7, marginLeft: 'auto', borderRadius: 999, background: '#21c785', boxShadow: '0 0 0 4px rgba(33,199,133,0.1)' }} />
            </div>
            <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
              {assistantMessages.map((msg) => (
                <div key={msg.textKey} style={{ maxWidth: '82%', padding: '12px 14px', borderRadius: 8, fontSize: 12, lineHeight: 1.6, color: '#4f4a63', ...(msg.role === 'user' ? { justifySelf: 'end', background: '#171234', color: '#fff' } : { background: '#f7f5fa' }) }}>
                  <p style={{ margin: 0 }}>{t(msg.textKey)}</p>
                  {msg.steps && (
                    <ol style={{ margin: '9px 0 0', paddingLeft: 18 }}>
                      {msg.steps.map((s) => <li key={s} style={{ marginBottom: 2 }}>{t(s)}</li>)}
                    </ol>
                  )}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, width: 'max-content', maxWidth: '100%', margin: '12px 0 14px 54px', color: '#6c6849', fontSize: 10 }}>
              <Check style={{ width: 13, height: 13, color: '#21c785' }} />
              <span>{t('hero.chatLink')}</span>
              <button style={{ border: 0, background: 'transparent', color: '#88806c', cursor: 'pointer', fontSize: 10 }}>{t('hero.chatCopy')}</button>
            </div>
            <div style={{ display: 'flex', minHeight: 42, alignItems: 'center', gap: 12, padding: '6px 7px 6px 14px', border: '1px solid #ebe7f1', borderRadius: 999, background: '#fff', color: '#8f8a9f', fontSize: 11 }}>
              <span style={{ flex: 1 }}>{t('hero.chatInput')}</span>
              <button style={{ display: 'grid', width: 30, height: 30, placeItems: 'center', border: 0, borderRadius: '50%', background: '#0f0e22', color: '#fff', cursor: 'pointer' }}>
                <ArrowUp style={{ width: 15, height: 15 }} />
              </button>
            </div>
          </div>

          {/* Premium Card (right) */}
          <div style={{ position: 'absolute', right: -112, top: 60, zIndex: 4, width: 190, padding: 16, border: '1px solid rgba(255,255,255,0.14)', borderRadius: 8, background: '#17132f', color: '#fff', boxShadow: '0 24px 46px rgba(20,17,37,0.25)', textAlign: 'left' }}>
            <span style={{ fontSize: 16, fontWeight: 800 }}>{t('hero.premiumTitle')}</span>
            <p style={{ margin: '6px 0 14px', color: '#d9d4e5', fontSize: 10, lineHeight: 1.5 }}>{t('hero.premiumDesc')}</p>
            <Link to="/account-type" style={{ display: 'flex', minHeight: 32, alignItems: 'center', justifyContent: 'center', borderRadius: 6, background: '#f4cf67', color: '#1d1733', fontSize: 10, fontWeight: 900 }}>{t('hero.premiumCTA')}</Link>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section style={{ width: 'min(100% - 40px, 1100px)', margin: '0 auto', padding: '76px 0 18px' }}>
        <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{t('services.overline')}</p>
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: 24, margin: '10px 0 28px' }}>
          <h2 style={{ margin: 0, color: '#141125', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.12 }}>{t('services.title')}</h2>
          <p style={{ maxWidth: 460, margin: 0, color: '#4f4a63', fontSize: 14, lineHeight: 1.7 }}>{t('services.desc')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', border: '1px solid #e9e5ef', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
          {features.map((f) => (
            <div key={f.tKey} style={{ minHeight: 158, padding: 24, borderRight: '1px solid #e9e5ef', borderBottom: '1px solid #e9e5ef', background: f.highlighted ? '#17132f' : '#fff', color: f.highlighted ? '#fff' : '#141125' }}>
              <f.icon style={{ width: 32, height: 32, padding: 8, borderRadius: 8, background: f.highlighted ? 'rgba(255,255,255,0.12)' : '#11102a', color: '#fff' }} />
              <h3 style={{ margin: '18px 0 7px', fontSize: 15, color: f.highlighted ? '#fff' : '#141125' }}>{t(f.tKey)}</h3>
              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: f.highlighted ? '#fff' : '#4f4a63' }}>{t(f.tDescKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== RIGHTS SECTION ===== */}
      <section style={{ display: 'grid', gridTemplateColumns: 'minmax(0,0.78fr) minmax(0,1fr)', gap: 44, alignItems: 'start', width: 'min(100% - 40px, 1100px)', margin: '0 auto', padding: '70px 0', borderTop: '1px solid #e9e5ef' }}>
        <div>
          <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{t('services.rightsOverline')}</p>
          <h2 style={{ margin: '10px 0 0', color: '#141125', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.12 }}>{t('services.rightsTitle')}</h2>
          <p style={{ margin: '12px 0 0', maxWidth: 460, color: '#4f4a63', fontSize: 14, lineHeight: 1.7 }}>{t('services.rightsDesc')}</p>
        </div>
        <div style={{ display: 'grid', overflow: 'hidden', border: '1px solid #e9e5ef', borderRadius: 8, background: 'rgba(255,255,255,0.72)' }}>
          <span style={{ minHeight: 48, padding: '16px 20px', borderBottom: '1px solid #e9e5ef', color: '#a39ea9', fontSize: 11, fontWeight: 900, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{t('services.rightsLabel')}</span>
          <span style={{ minHeight: 48, padding: '16px 20px', borderBottom: '1px solid #e9e5ef', color: '#4f4a63' }}>{t('services.rightsEx1')}</span>
          <span style={{ minHeight: 48, padding: '16px 20px', color: '#4f4a63' }}>{t('services.rightsEx2')}</span>
        </div>
      </section>

      {/* ===== CHAT CTA SECTION ===== */}
      <section style={{ display: 'grid', gridTemplateColumns: 'minmax(0,0.78fr) minmax(0,1fr)', gap: 44, alignItems: 'center', width: 'min(100% - 40px, 1100px)', margin: '0 auto', padding: '70px 0', borderTop: '1px solid #e9e5ef' }}>
        <div>
          <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{t('chatbot.overline')}</p>
          <h2 style={{ margin: '10px 0 0', color: '#141125', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.12 }}>{t('chatbot.title')}</h2>
          <p style={{ margin: '12px 0 0', maxWidth: 460, color: '#4f4a63', fontSize: 14, lineHeight: 1.7 }}>{t('chatbot.desc')}</p>
          <div style={{ display: 'grid', overflow: 'hidden', border: '1px solid #e9e5ef', borderRadius: 8, background: 'rgba(255,255,255,0.72)', marginTop: 26 }}>
            <span style={{ minHeight: 48, padding: '16px 20px', borderBottom: '1px solid #e9e5ef', color: '#a39ea9', fontSize: 11, fontWeight: 900, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{t('chatbot.tryLabel')}</span>
            {['chatbot.ex1', 'chatbot.ex2', 'chatbot.ex3'].map((key) => (
              <button key={key} style={{ minHeight: 48, padding: '16px 20px', border: 0, borderBottom: '1px solid #e9e5ef', background: 'transparent', color: '#4f4a63', textAlign: 'left', cursor: 'pointer', fontSize: 12 }}>{t(key)}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: 22, border: '1px solid #e9e5ef', borderRadius: 8, background: 'rgba(255,255,255,0.9)', boxShadow: '0 14px 40px rgba(36,31,59,0.09)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <strong style={{ fontSize: 12 }}>{t('chatbot.cardTitle')}</strong>
            <span style={{ marginLeft: 'auto', color: '#21c785', fontWeight: 800, fontSize: 11 }}>{t('chatbot.online')}</span>
          </div>
          <p style={{ margin: '18px 0', color: '#4f4a63', fontSize: 13, lineHeight: 1.6 }}>{t('hero.assistantGreeting')}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, border: '1px solid #e9e5ef', borderRadius: 8, background: '#fff' }}>
            <span style={{ flex: 1, paddingLeft: 10, color: '#8f8a9f', fontSize: 11 }}>{t('chatbot.input')}</span>
            <button style={{ minWidth: 58, height: 32, border: 0, borderRadius: 6, background: '#171234', color: '#fff', fontSize: 11, fontWeight: 800, cursor: 'pointer' }}>{t('chatbot.send')}</button>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section style={{ width: 'min(100% - 40px, 1100px)', margin: '0 auto', padding: '44px 0 18px' }}>
        <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{t('faq.overline')}</p>
        <h2 style={{ margin: '10px 0 0', color: '#141125', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.12 }}>{t('faq.title')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', marginTop: 28, border: '1px solid #e9e5ef', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
          {faqKeys.map((item) => (
            <div key={item.qKey} style={{ minHeight: 134, padding: 24, borderRight: '1px solid #e9e5ef', borderBottom: '1px solid #e9e5ef' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 14, color: '#141125' }}>{t(item.qKey)}</h3>
              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.7, color: '#4f4a63' }}>{t(item.aKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section style={{ width: 'min(100% - 40px, 1100px)', margin: '0 auto', minHeight: 360, padding: '70px 0 130px', borderTop: '1px solid #e9e5ef' }}>
        <p style={{ margin: 0, color: '#998c5a', fontSize: 10, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{t('contact.overline')}</p>
        <h2 style={{ margin: '10px 0 0', color: '#141125', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.12 }}>{t('contact.title')}</h2>
        <p style={{ margin: '12px 0 0', maxWidth: 460, color: '#4f4a63', fontSize: 14, lineHeight: 1.7 }}>{t('contact.desc')}</p>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{ borderTop: '1px solid #e9e5ef', padding: '24px 0' }}>
        <div style={{ width: 'min(100% - 40px, 1100px)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 12, color: '#8f8a9f' }}>{t('footer.rights')}</p>
        </div>
      </footer>
    </main>
  );
}

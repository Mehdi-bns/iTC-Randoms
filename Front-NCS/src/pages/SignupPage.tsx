import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthLayout } from '../components/layout/AuthLayout';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { MapPin } from 'lucide-react';

export function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role');
  const isAvocat = role === 'avocat';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  // Lawyer-specific fields
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [mapsLocation, setMapsLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/verification');
  };

  const roleLabel = role === 'avocat' ? t('accountType.avocat') : role === 'citoyen' ? t('accountType.citoyen') : null;

  // Google Maps embed works without an API key via the "output=embed" query.
  const mapSrc = mapsLocation.trim()
    ? `https://www.google.com/maps?q=${encodeURIComponent(mapsLocation.trim())}&output=embed`
    : null;

  return (
    <AuthLayout title={t('auth.signup')} subtitle={t('auth.signupSubtitle')}>
      <form className="space-y-5" onSubmit={handleSubmit}>
        {roleLabel && (
          <div className="flex items-center justify-between rounded-xl border border-border-light bg-soft-white px-4 py-3">
            <span className="text-sm text-text-secondary">{t('accountType.title')}</span>
            <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
              {roleLabel}
              <Link to="/account-type" className="text-xs font-normal text-gold hover:underline">
                {t('complaint.back')}
              </Link>
            </span>
          </div>
        )}
        <Input
          label={t('auth.fullName')}
          type="text"
          placeholder={t('auth.fullNamePlaceholder')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {isAvocat && (
          <>
            <Input
              label={t('auth.phone', 'Numéro de téléphone')}
              type="tel"
              placeholder={t('auth.phonePlaceholder', '+213 ...')}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              label={t('auth.specialty', 'Spécialité')}
              type="text"
              placeholder={t('auth.specialtyPlaceholder', 'Ex : Droit commercial')}
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            />
            <div>
              <Input
                label={t('auth.mapsLocation', 'Localisation (Google Maps)')}
                type="text"
                placeholder={t('auth.mapsPlaceholder', 'Adresse du cabinet ou lien Google Maps')}
                value={mapsLocation}
                onChange={(e) => setMapsLocation(e.target.value)}
              />
              <p className="mt-1.5 flex items-center gap-1 text-xs text-text-muted">
                <MapPin className="w-3 h-3" />
                {t('auth.mapsHint', "Entrez l'adresse de votre cabinet pour l'afficher sur la carte.")}
              </p>
              {mapSrc && (
                <div className="mt-3 overflow-hidden rounded-xl border border-border-light">
                  <iframe
                    title="map-preview"
                    src={mapSrc}
                    className="w-full h-48 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>
          </>
        )}

        <Input
          label={t('auth.email')}
          type="email"
          placeholder={t('auth.emailPlaceholder')}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label={t('auth.password')}
          type="password"
          placeholder={t('auth.passwordPlaceholder')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          label={t('auth.confirmPassword')}
          type="password"
          placeholder={t('auth.confirmPasswordPlaceholder')}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <Button variant="primary" size="lg" className="w-full mt-2">
          {t('auth.createAccount')}
        </Button>
        <p className="text-sm text-text-secondary text-center mt-6">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="text-gold font-semibold hover:underline">
            {t('auth.loginLink')}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

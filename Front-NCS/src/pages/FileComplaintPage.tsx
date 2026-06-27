import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import {
  ChevronRight, ChevronLeft, Check, Send, FileText, Shield, MapPin,
  Phone, User, Calendar, IdCard, Upload, CheckCircle, AlertCircle,
} from 'lucide-react';

const WILAYAS = [
  '01 — Adrar', '02 — Chlef', '03 — Laghouat', '04 — Oum El Bouaghi',
  '05 — Batna', '06 — Béjaïa', '07 — Biskra', '08 — Béchar',
  '09 — Blida', '10 — Bouira', '11 — Tamanrasset', '12 — Tébessa',
  '13 — Tlemcen', '14 — Tiaret', '15 — Tizi Ouzou', '16 — Alger',
  '17 — Djelfa', '18 — Jijel', '19 — Sétif', '20 — Saïda',
  '21 — Skikda', '22 — Sidi Bel Abbès', '23 — Annaba', '24 — Guelma',
  '25 — Constantine', '26 — Médéa',   '27 — Mostaganem', "28 — M'Sila",
  '29 — Mascara', '30 — Ouargla', '31 — Oran', '32 — El Bayadh',
  '33 — Illizi', '34 — Bordj Bou Arréridj', '35 — Boumerdès', '36 — El Tarf',
  '37 — Tindouf', '38 — Tissemsilt', '39 — El Oued', '40 — Khenchela',
  '41 — Souk Ahras', '42 — Tipaza', '43 — Mila', '44 — Aïn Defla',
  '45 — Naâma', '46 — Aïn Témouchent', '47 — Ghardaïa', '48 — Relizane',
];

const STEP_ICONS = [User, MapPin, FileText, Shield];

interface FormData {
  nature: string;
  nom: string; nomFr: string;
  prenom: string; prenomFr: string;
  sexe: string;
  dateNaissance: string;
  naissanceAlgerie: string;
  lieuNaissance: string;
  wilayaNaissance: string;
  communeNaissance: string;
  acteNaissance: string;
  nomPere: string;
  nomMere: string;
  nin: string;
  pieceType: string;
  pieceNumero: string;
  pieceDate: string;
  pieceLieu: string;
  adresse: string;
  residenceAlgerie: string;
  wilayaResidence: string;
  communeResidence: string;
  telephone: string;
  email: string;
  plainteType: string;
  plainteObjet: string;
  plainteDescription: string;
  fichiers: File[];
}

export function FileComplaintPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const ID_TYPES = [
    { value: '1', label: t('complaint.idCarte') },
    { value: '2', label: t('complaint.idPasseport') },
    { value: '3', label: t('complaint.idPermis') },
  ];
  const COMPLAINT_TYPES = [
    t('complaint.typePenal'), t('complaint.typeCivil'), t('complaint.typeFamilial'),
    t('complaint.typeCommercial'), t('complaint.typeImmobilier'), t('complaint.typeTravail'), t('complaint.typeAutre'),
  ];

  const [form, setForm] = useState<FormData>({
    nature: '', nom: '', nomFr: '', prenom: '', prenomFr: '', sexe: '',
    dateNaissance: '', naissanceAlgerie: 'Y', lieuNaissance: '',
    wilayaNaissance: '', communeNaissance: '', acteNaissance: '',
    nomPere: '', nomMere: '', nin: '',
    pieceType: '', pieceNumero: '', pieceDate: '', pieceLieu: '',
    adresse: '', residenceAlgerie: 'Y', wilayaResidence: '', communeResidence: '',
    telephone: '', email: '',
    plainteType: '', plainteObjet: '', plainteDescription: '', fichiers: [],
  });

  const update = (field: keyof FormData, value: string | File[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    if (step === 0) {
      if (!form.nature) return false;
      if (form.nature === '1') {
        if (!form.nom || !form.nomFr || !form.prenom || !form.prenomFr || !form.sexe) return false;
        if (!form.dateNaissance || !form.lieuNaissance || !form.wilayaNaissance) return false;
      }
      return true;
    }
    if (step === 1) {
      if (!form.telephone) return false;
      return true;
    }
    if (step === 2) {
      if (!form.plainteType || !form.plainteObjet || !form.plainteDescription) return false;
      return true;
    }
    return true;
  };

  if (submitted) {
    return (
      <AppLayout>
        <div className="rounded-[20px] border border-border-light bg-white p-16 text-center shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]" style={{ maxWidth: 600, margin: '40px auto' }}>
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-[28px] font-bold text-text-primary mb-3">{t('complaint.successTitle')}</h1>
          <p className="text-sm text-text-secondary mb-2">{t('complaint.successMessage')}</p>
          <p className="text-sm text-text-secondary mb-1">Réf : <strong className="text-text-primary">LAWI-{Date.now().toString(36).toUpperCase()}</strong></p>
          <p className="text-sm text-text-muted mb-6">{t('complaint.successInfo')}</p>
          <Button variant="primary" onClick={() => { setSubmitted(false); setStep(0); setForm({ nature: '', nom: '', nomFr: '', prenom: '', prenomFr: '', sexe: '', dateNaissance: '', naissanceAlgerie: 'Y', lieuNaissance: '', wilayaNaissance: '', communeNaissance: '', acteNaissance: '', nomPere: '', nomMere: '', nin: '', pieceType: '', pieceNumero: '', pieceDate: '', pieceLieu: '', adresse: '', residenceAlgerie: 'Y', wilayaResidence: '', communeResidence: '', telephone: '', email: '', plainteType: '', plainteObjet: '', plainteDescription: '', fichiers: [] }); setFiles([]); }}>
            {t('complaint.newComplaint')}
          </Button>
        </div>
      </AppLayout>
    );
  }

  const renderSelect = (label: string, value: string, options: { value: string; label: string }[], onChange: (v: string) => void, required?: boolean) => (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-primary mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full h-12 px-4 rounded-[18px] border border-border-light bg-white text-text-primary text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)] focus:border-gold/40 appearance-none cursor-pointer"
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );

  const steps = [t('complaint.step1'), t('complaint.step2'), t('complaint.step3'), t('complaint.step4')];

  const renderStepIndicator = () => (
    <div className="flex items-center gap-0 mb-8">
      {steps.map((s, i) => {
        const Icon = STEP_ICONS[i];
        const isActive = i === step;
        const isDone = i < step;
        return (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                isDone ? 'bg-navy text-white' : isActive ? 'bg-navy text-white' : 'bg-gray-100 text-text-muted'
              }`}>
                {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-sm font-semibold hidden sm:inline ${isActive ? 'text-text-primary' : 'text-text-muted'}`}>
                {s}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-px mx-3 ${isDone ? 'bg-navy' : 'bg-border-light'}`} />
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <AppLayout>
      <div className="mx-auto pb-10" style={{ maxWidth: 840 }}>
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">{t('complaint.overline')}</p>
        <h1 className="text-[28px] font-bold text-text-primary mt-1">{t('complaint.title')}</h1>
        <p className="text-sm text-text-secondary mt-1">{t('complaint.subtitle')}</p>
      </div>

      {renderStepIndicator()}

      <div className="rounded-[20px] border border-border-light bg-white p-8 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]" style={{ maxWidth: 800, margin: '0 auto' }}>
        <form onSubmit={e => { e.preventDefault(); if (step < 3) { setStep(s => s + 1); } else { setSubmitted(true); } }}>
          {step === 0 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2.5">
                <User className="w-5 h-5 text-gold" /> {t('complaint.section1')}
              </h2>

              {renderSelect(t('complaint.nature'), form.nature, [
                { value: '', label: t('complaint.selectDefault') },
                { value: '1', label: t('complaint.personPhysique') },
                { value: '2', label: t('complaint.personMorale') },
              ], v => update('nature', v), true)}

              {form.nature === '1' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input label={t('complaint.nomAr')} placeholder={t('complaint.nomArPlaceholder')} value={form.nom} onChange={e => update('nom', e.target.value)} />
                    <Input label={t('complaint.nomLat')} placeholder={t('complaint.nomLatPlaceholder')} value={form.nomFr} onChange={e => update('nomFr', e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input label={t('complaint.prenomAr')} placeholder={t('complaint.prenomArPlaceholder')} value={form.prenom} onChange={e => update('prenom', e.target.value)} />
                    <Input label={t('complaint.prenomLat')} placeholder={t('complaint.prenomLatPlaceholder')} value={form.prenomFr} onChange={e => update('prenomFr', e.target.value)} />
                  </div>

                  {renderSelect(t('complaint.sexe'), form.sexe, [
                    { value: '', label: t('complaint.selectDefault') },
                    { value: 'M', label: t('complaint.masculin') },
                    { value: 'F', label: t('complaint.feminin') },
                  ], v => update('sexe', v), true)}

                  <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2"><Calendar className="w-4 h-4 text-gold" /> {t('complaint.birthSection')}</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Input label={t('complaint.birthDate')} type="date" value={form.dateNaissance} onChange={e => update('dateNaissance', e.target.value)} />
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.birthLabel')} <span className="text-red-500">*</span></label>
                        <div className="flex gap-4 h-12 items-center">
                          <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                            <input type="radio" name="naissance" checked={form.naissanceAlgerie === 'Y'} onChange={() => update('naissanceAlgerie', 'Y')} className="accent-navy w-4 h-4" />
                            {t('complaint.birthAlgeria')}
                          </label>
                          <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                            <input type="radio" name="naissance" checked={form.naissanceAlgerie === 'N'} onChange={() => update('naissanceAlgerie', 'N')} className="accent-navy w-4 h-4" />
                            {t('complaint.birthAbroad')}
                          </label>
                        </div>
                      </div>
                    </div>

                    <Input label={t('complaint.birthPlace')} placeholder={t('complaint.birthPlacePlaceholder')} value={form.lieuNaissance} onChange={e => update('lieuNaissance', e.target.value)} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.wilayaNaissance')} <span className="text-red-500">*</span></label>
                        <select value={form.wilayaNaissance} onChange={e => update('wilayaNaissance', e.target.value)} className="w-full h-12 px-4 rounded-[18px] border border-border-light bg-white text-text-primary text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)] focus:border-gold/40 appearance-none cursor-pointer">
                          <option value="">{t('complaint.selectDefault')}</option>
                          {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                        </select>
                      </div>
                      <Input label={t('complaint.communeNaissance')} placeholder={t('complaint.communePlaceholder')} value={form.communeNaissance} onChange={e => update('communeNaissance', e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input label={t('complaint.acteNaissance')} placeholder={t('complaint.actePlaceholder')} value={form.acteNaissance} onChange={e => update('acteNaissance', e.target.value)} />
                    <Input label={t('complaint.nin')} placeholder={t('complaint.ninPlaceholder')} value={form.nin} onChange={e => update('nin', e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input label={t('complaint.nomPere')} placeholder={t('complaint.nomPerePlaceholder')} value={form.nomPere} onChange={e => update('nomPere', e.target.value)} />
                    <Input label={t('complaint.nomMere')} placeholder={t('complaint.nomMerePlaceholder')} value={form.nomMere} onChange={e => update('nomMere', e.target.value)} />
                  </div>

                  <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-5 space-y-4">
                    <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2"><IdCard className="w-4 h-4 text-gold" /> {t('complaint.idSection')}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {renderSelect(t('complaint.idType'), form.pieceType, [
                        { value: '', label: t('complaint.selectDefault') },
                        ...ID_TYPES.map(i => ({ value: i.value, label: i.label })),
                      ], v => update('pieceType', v))}
                      <Input label={t('complaint.idNumero')} placeholder={t('complaint.idNumeroPlaceholder')} value={form.pieceNumero} onChange={e => update('pieceNumero', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Input label={t('complaint.idDate')} type="date" value={form.pieceDate} onChange={e => update('pieceDate', e.target.value)} />
                      <Input label={t('complaint.idLieu')} placeholder={t('complaint.idLieuPlaceholder')} value={form.pieceLieu} onChange={e => update('pieceLieu', e.target.value)} />
                    </div>
                  </div>
                </>
              )}

              {form.nature === '2' && (
                <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-5">
                  <p className="text-sm text-text-secondary">{t('complaint.moraleInfo')}</p>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-gold" /> {t('complaint.coords')}
              </h2>

              <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-5 space-y-4">
                <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> {t('complaint.residence')}</h3>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.residence')} <span className="text-red-500">*</span></label>
                  <div className="flex gap-4 h-12 items-center">
                    <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                      <input type="radio" name="residence" checked={form.residenceAlgerie === 'Y'} onChange={() => update('residenceAlgerie', 'Y')} className="accent-navy w-4 h-4" />
                      {t('complaint.residenceInside')}
                    </label>
                    <label className="flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                      <input type="radio" name="residence" checked={form.residenceAlgerie === 'N'} onChange={() => update('residenceAlgerie', 'N')} className="accent-navy w-4 h-4" />
                      {t('complaint.residenceAbroad')}
                    </label>
                  </div>
                </div>

                <Input label={t('complaint.address')} placeholder={t('complaint.addressPlaceholder')} value={form.adresse} onChange={e => update('adresse', e.target.value)} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.wilayaResidence')} <span className="text-red-500">*</span></label>
                    <select value={form.wilayaResidence} onChange={e => update('wilayaResidence', e.target.value)} className="w-full h-12 px-4 rounded-[18px] border border-border-light bg-white text-text-primary text-sm outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)] focus:border-gold/40 appearance-none cursor-pointer">
                      <option value="">{t('complaint.selectDefault')}</option>
                      {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                    </select>
                  </div>
                  <Input label={t('complaint.communeResidence')} placeholder={t('complaint.communePlaceholder')} value={form.communeResidence} onChange={e => update('communeResidence', e.target.value)} />
                </div>
              </div>

              <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-5 space-y-4">
                <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2"><Phone className="w-4 h-4 text-gold" /> {t('complaint.contact')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label={t('complaint.phone')} type="tel" placeholder={t('complaint.phonePlaceholder')} value={form.telephone} onChange={e => update('telephone', e.target.value)} />
                  <Input label={t('complaint.email')} type="email" placeholder={t('complaint.emailPlaceholder')} value={form.email} onChange={e => update('email', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-gold" /> {t('complaint.details')}
              </h2>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.type')} <span className="text-red-500">*</span></label>
                <div className="flex flex-wrap gap-2">
                  {COMPLAINT_TYPES.map(ct => (
                    <button key={ct} type="button" onClick={() => update('plainteType', ct)}
                      className={`text-sm font-semibold px-4 py-2 rounded-full border transition-colors ${
                        form.plainteType === ct
                          ? 'bg-navy text-white border-navy'
                          : 'bg-white text-text-secondary border-border-light hover:border-navy/30'
                      }`}
                    >{ct}</button>
                  ))}
                </div>
              </div>

              <Input label={t('complaint.objet')} placeholder={t('complaint.objetPlaceholder')} value={form.plainteObjet} onChange={e => update('plainteObjet', e.target.value)} />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.description')} <span className="text-red-500">*</span></label>
                <textarea rows={6} placeholder={t('complaint.descriptionPlaceholder')}
                  value={form.plainteDescription} onChange={e => update('plainteDescription', e.target.value)}
                  className="w-full px-4 py-3 rounded-[18px] border border-border-light bg-white text-sm text-text-primary outline-none focus:border-gold/40 focus:shadow-[0_0_0_3px_rgba(201,162,39,0.1)] placeholder:text-text-muted resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">{t('complaint.files')}</label>
                <label className="flex flex-col items-center justify-center w-full h-28 rounded-[18px] border-2 border-dashed border-border-light bg-gray-50/50 cursor-pointer hover:border-gold/40 transition-colors">
                  <Upload className="w-5 h-5 text-text-muted mb-1" />
                  <span className="text-sm text-text-muted">{t('complaint.filesClick')}</span>
                  <span className="text-xs text-text-muted mt-0.5">{t('complaint.filesLimit')}</span>
                  <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={e => {
                    const selected = Array.from(e.target.files || []);
                    setFiles(prev => [...prev, ...selected]);
                  }} />
                </label>
                {files.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {files.map((f, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-text-secondary px-3 py-1.5 rounded-full flex items-center gap-1.5">
                        <FileText className="w-3 h-3" /> {f.name}
                        <button type="button" onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600 ml-0.5">&times;</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-gold" /> {t('complaint.confirmation')}
              </h2>

              <div className="rounded-[16px] border border-border-subtle bg-gray-50/50 p-6 space-y-4">
                <h3 className="text-sm font-semibold text-text-primary">{t('complaint.summary')}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                  {form.nature === '1' && <>
                    <div><span className="text-text-muted">{t('complaint.summaryNom')}</span> <span className="text-text-primary font-medium">{form.nomFr} {form.prenomFr}</span></div>
                    <div><span className="text-text-muted">{t('complaint.summaryBirth')}</span> <span className="text-text-primary">{form.dateNaissance}</span></div>
                    <div><span className="text-text-muted">{t('complaint.summaryLieu')}</span> <span className="text-text-primary">{form.lieuNaissance}</span></div>
                    <div><span className="text-text-muted">{t('complaint.summaryWilaya')}</span> <span className="text-text-primary">{form.wilayaNaissance}</span></div>
                    <div><span className="text-text-muted">{t('complaint.summaryTel')}</span> <span className="text-text-primary">{form.telephone}</span></div>
                    {form.email && <div><span className="text-text-muted">{t('complaint.summaryEmail')}</span> <span className="text-text-primary">{form.email}</span></div>}
                  </>}
                  <div><span className="text-text-muted">{t('complaint.summaryObjet')}</span> <span className="text-text-primary">{form.plainteObjet}</span></div>
                  <div className="sm:col-span-2"><span className="text-text-muted">{t('complaint.summaryType')}</span> <span className="text-text-primary">{form.plainteType}</span></div>
                  {form.adresse && <div className="sm:col-span-2"><span className="text-text-muted">{t('complaint.summaryAdresse')}</span> <span className="text-text-primary">{form.adresse}</span></div>}
                </div>

                {form.plainteDescription && (
                  <div>
                    <span className="text-sm text-text-muted">{t('complaint.summaryDesc')}</span>
                    <p className="text-sm text-text-primary mt-1 leading-relaxed">{form.plainteDescription}</p>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t('complaint.disclaimer')}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border-light">
            <Button variant="secondary" size="lg" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>
              <ChevronLeft className="w-4 h-4 mr-1.5" /> {t('complaint.back')}
            </Button>

            {step < 3 ? (
              <Button variant="primary" size="lg" type="submit" disabled={!canProceed()}>
                {t('complaint.next')} <ChevronRight className="w-4 h-4 ml-1.5" />
              </Button>
            ) : (
              <Button variant="primary" size="lg" type="submit">
                <Send className="w-4 h-4 mr-2" /> {t('complaint.submit')}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
    </AppLayout>
  );
}

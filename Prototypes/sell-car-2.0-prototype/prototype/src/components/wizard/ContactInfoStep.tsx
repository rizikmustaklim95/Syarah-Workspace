import { useState } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { CITIES } from '../../data/mockData';
import Button from '../shared/Button';
import './ContactInfoStep.css';

export default function ContactInfoStep() {
  const { data, updateData, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const [name, setName] = useState(data.name);
  const [phone, setPhone] = useState(data.phone);
  const [city, setCity] = useState(data.city);
  const [isGuest, setIsGuest] = useState(false);

  const isComplete = name.trim().length > 0 && phone.trim().length >= 9 && city.length > 0;

  function handleContinue() {
    if (!isComplete) return;
    updateData({ name, phone, city });
    nextStep();
  }

  function handleGuestContinue() {
    setIsGuest(true);
    // Simulate guest auth - pre-fill with placeholder
    const guestName = t('زائر', 'Guest');
    const guestPhone = '500000000';
    const guestCity = CITIES[0].name_en;
    setName(guestName);
    setPhone(guestPhone);
    setCity(guestCity);
    updateData({ name: guestName, phone: guestPhone, city: guestCity });
    nextStep();
  }

  return (
    <div className="contact-step">
      <h2 className="step-title">{t('معلومات التواصل', 'Contact Information')}</h2>
      <p className="step-subtitle">
        {t('أدخل بياناتك للتواصل معك', 'Enter your details so we can reach you')}
      </p>

      <div className="contact-form">
        {/* Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="contact-name">
            {t('الاسم الكامل', 'Full Name')}
          </label>
          <input
            id="contact-name"
            type="text"
            className="form-input"
            placeholder={t('أدخل اسمك', 'Enter your name')}
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="name"
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label className="form-label" htmlFor="contact-phone">
            {t('رقم الجوال', 'Phone Number')}
          </label>
          <div className="phone-input-wrapper">
            <span className="phone-prefix">+966</span>
            <input
              id="contact-phone"
              type="tel"
              className="form-input form-input--phone"
              placeholder="5XXXXXXXX"
              value={phone}
              onChange={e => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 9);
                setPhone(val);
              }}
              maxLength={9}
              autoComplete="tel"
              dir="ltr"
            />
          </div>
        </div>

        {/* City */}
        <div className="form-group">
          <label className="form-label" htmlFor="contact-city">
            {t('المدينة', 'City')}
          </label>
          <select
            id="contact-city"
            className="form-select"
            value={city}
            onChange={e => setCity(e.target.value)}
          >
            <option value="">{t('اختر المدينة', 'Select city')}</option>
            {CITIES.map(c => (
              <option key={c.id} value={lang === 'ar' ? c.name : c.name_en}>
                {lang === 'ar' ? c.name : c.name_en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Divider */}
      <div className="contact-divider">
        <span className="contact-divider__line" />
        <span className="contact-divider__text">{t('أو', 'or')}</span>
        <span className="contact-divider__line" />
      </div>

      {/* Guest option */}
      <button className="guest-btn" onClick={handleGuestContinue}>
        <span className="guest-btn__icon">&#128100;</span>
        <span className="guest-btn__text">
          {t('المتابعة كزائر', 'Continue as Guest')}
        </span>
      </button>

      {/* Actions */}
      <div className="step-actions">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!isComplete}
          onClick={handleContinue}
        >
          {t('متابعة', 'Continue')}
        </Button>
        <button className="back-link" onClick={prevStep}>
          {t('الرجوع', 'Go Back')}
        </button>
      </div>
    </div>
  );
}

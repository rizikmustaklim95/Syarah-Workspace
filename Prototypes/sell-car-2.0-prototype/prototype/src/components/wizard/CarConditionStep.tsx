import { useState } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { ODOMETER_RANGES, OWNERSHIP_OPTIONS } from '../../data/mockData';
import Button from '../shared/Button';
import './CarConditionStep.css';

export default function CarConditionStep() {
  const { data, updateData, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const [odometer, setOdometer] = useState<number | null>(data.odometer);
  const [ownership, setOwnership] = useState<number | null>(data.ownership);

  const isOdometerRejected = odometer === 6;
  const isComplete = odometer !== null && ownership !== null && !isOdometerRejected;

  function handleContinue() {
    if (!isComplete) return;
    updateData({ odometer, ownership });
    nextStep();
  }

  return (
    <div className="condition-step">
      <h2 className="step-title">{t('حالة السيارة', 'Car Condition')}</h2>
      <p className="step-subtitle">
        {t('أخبرنا عن حالة سيارتك الحالية', 'Tell us about your car\'s current condition')}
      </p>

      {/* Odometer */}
      <div className="section">
        <div className="section-label-row">
          <label className="section-label">
            <span className="section-label__icon">&#128663;</span>
            {t('عداد الكيلومترات', 'Odometer Reading')}
          </label>
          <span className="section-info-hint">
            <span className="section-info-hint__icon">&#8505;&#65039;</span>
            {t('نقبل سيارات أقل من 150,000 كم', 'We accept cars with less than 150,000 km')}
          </span>
        </div>
        <div className="odometer-grid">
          {ODOMETER_RANGES.map(range => (
            <button
              key={range.id}
              className={`odometer-card ${odometer === range.id ? 'odometer-card--active' : ''} ${range.id === 6 ? 'odometer-card--dimmed' : ''}`}
              onClick={() => setOdometer(range.id)}
            >
              <span className="odometer-card__text">
                {lang === 'ar' ? range.name : range.name_en}
              </span>
              {odometer === range.id && (
                <span className="odometer-card__check">&#10003;</span>
              )}
            </button>
          ))}
        </div>

        {isOdometerRejected && (
          <div className="rejection-banner section--animate">
            <div className="rejection-banner__icon">&#9888;&#65039;</div>
            <div className="rejection-banner__content">
              <p className="rejection-banner__title">
                {t('عذراً، لا نستقبل سيارات تجاوزت 150,000 كم', "Sorry, we don't accept cars with over 150,000 km")}
              </p>
              <p className="rejection-banner__subtitle">
                {t('نقبل حالياً سيارات أقل من 150,000 كم فقط', 'We currently only accept cars with less than 150,000 km')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Ownership */}
      <div className="section">
        <label className="section-label">
          <span className="section-label__icon">&#128100;</span>
          {t('الملكية', 'Ownership')}
        </label>
        <div className="ownership-grid">
          {OWNERSHIP_OPTIONS.map(option => (
            <button
              key={option.id}
              className={`ownership-btn ${ownership === option.id ? 'ownership-btn--active' : ''}`}
              onClick={() => setOwnership(option.id)}
            >
              <span className="ownership-btn__radio">
                {ownership === option.id && <span className="ownership-btn__radio-dot" />}
              </span>
              <span className="ownership-btn__text">
                {lang === 'ar' ? option.name : option.name_en}
              </span>
            </button>
          ))}
        </div>
      </div>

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
        {isOdometerRejected ? (
          <a href="/" className="back-home-link">
            {t('العودة للرئيسية', 'Back to Home')}
          </a>
        ) : (
          <button className="back-link" onClick={prevStep}>
            {t('الرجوع', 'Go Back')}
          </button>
        )}
      </div>
    </div>
  );
}

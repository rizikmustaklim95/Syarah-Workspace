import { useState, useMemo } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { MOCK_BRANDS } from '../../data/mockData';
import type { Brand, Model, ModelYear, Trim } from '../../data/mockData';
import Button from '../shared/Button';
import './CarDetailsStep.css';

export default function CarDetailsStep() {
  const { data, updateData, nextStep } = useWizard();
  const { t, lang } = useLang();

  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(data.brand);
  const [selectedModel, setSelectedModel] = useState<Model | null>(data.model);
  const [selectedYear, setSelectedYear] = useState<ModelYear | null>(data.year);
  const [selectedTrim, setSelectedTrim] = useState<Trim | null>(data.trim);

  const availableModels = useMemo(() => selectedBrand?.models ?? [], [selectedBrand]);
  const availableYears = useMemo(() => selectedModel?.years ?? [], [selectedModel]);
  const availableTrims = useMemo(() => selectedYear?.trims ?? [], [selectedYear]);

  const isYearRejected = selectedYear ? selectedYear.year < 2023 : false;
  const isComplete = selectedBrand && selectedModel && selectedYear && selectedTrim && !isYearRejected;

  function handleBrandSelect(brand: Brand) {
    setSelectedBrand(brand);
    setSelectedModel(null);
    setSelectedYear(null);
    setSelectedTrim(null);
  }

  function handleModelSelect(model: Model) {
    setSelectedModel(model);
    setSelectedYear(null);
    setSelectedTrim(null);
  }

  function handleYearSelect(year: ModelYear) {
    setSelectedYear(year);
    setSelectedTrim(null);
  }

  function handleTrimSelect(trim: Trim) {
    setSelectedTrim(trim);
  }

  function handleContinue() {
    if (!isComplete) return;
    updateData({
      brand: selectedBrand,
      model: selectedModel,
      year: selectedYear,
      trim: selectedTrim,
    });
    nextStep();
  }

  return (
    <div className="car-details-step">
      <h2 className="step-title">{t('تفاصيل السيارة', 'Car Details')}</h2>
      <p className="step-subtitle">
        {t('اختر ماركة وموديل سيارتك', 'Select your car brand and model')}
      </p>

      {/* Brand Selection */}
      <div className="section">
        <label className="section-label">
          {t('الماركة', 'Brand')}
        </label>
        <div className="brand-grid">
          {MOCK_BRANDS.map(brand => (
            <button
              key={brand.id}
              className={`brand-card ${selectedBrand?.id === brand.id ? 'brand-card--active' : ''}`}
              onClick={() => handleBrandSelect(brand)}
            >
              <div className="brand-card__logo">
                <img src={brand.logo} alt={lang === 'ar' ? brand.name : brand.name_en} />
              </div>
              <span className="brand-card__name">
                {lang === 'ar' ? brand.name : brand.name_en}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Model Selection */}
      {selectedBrand && (
        <div className="section section--animate">
          <label className="section-label">
            {t('الموديل', 'Model')}
          </label>
          <div className="option-grid">
            {availableModels.map(model => (
              <button
                key={model.id}
                className={`option-btn ${selectedModel?.id === model.id ? 'option-btn--active' : ''}`}
                onClick={() => handleModelSelect(model)}
              >
                {lang === 'ar' ? model.name : model.name_en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Year Selection */}
      {selectedModel && (
        <div className="section section--animate">
          <div className="section-label-row">
            <label className="section-label">
              {t('سنة الصنع', 'Year')}
            </label>
            <span className="section-info-hint">
              <span className="section-info-hint__icon">&#8505;&#65039;</span>
              {t('نقبل موديلات 2023 وأحدث فقط', 'We only accept 2023 and newer models')}
            </span>
          </div>
          <div className="option-grid option-grid--compact">
            {availableYears.map(year => (
              <button
                key={year.year}
                className={`option-btn ${selectedYear?.year === year.year ? 'option-btn--active' : ''} ${year.year < 2023 ? 'option-btn--dimmed' : ''}`}
                onClick={() => handleYearSelect(year)}
              >
                {year.year}
              </button>
            ))}
          </div>

          {isYearRejected && (
            <div className="rejection-banner section--animate">
              <div className="rejection-banner__icon">&#9888;&#65039;</div>
              <div className="rejection-banner__content">
                <p className="rejection-banner__title">
                  {t('عذراً، لا نستقبل سيارات أقدم من موديل 2023', "Sorry, we don't accept cars older than 2023 model year")}
                </p>
                <p className="rejection-banner__subtitle">
                  {t('نقبل حالياً موديلات 2023 وأحدث فقط', 'We currently only accept 2023 and newer models')}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Trim Selection */}
      {selectedYear && (
        <div className="section section--animate">
          <label className="section-label">
            {t('الفئة', 'Trim')}
          </label>
          <div className="option-grid option-grid--compact">
            {availableTrims.map(trim => (
              <button
                key={trim.id}
                className={`option-btn ${selectedTrim?.id === trim.id ? 'option-btn--active' : ''}`}
                onClick={() => handleTrimSelect(trim)}
              >
                {trim.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      {isComplete && (
        <div className="selection-summary section--animate">
          <span className="summary-icon">&#10003;</span>
          <span>
            {lang === 'ar'
              ? `${selectedBrand!.name} ${selectedModel!.name} ${selectedYear!.year} - ${selectedTrim!.name}`
              : `${selectedBrand!.name_en} ${selectedModel!.name_en} ${selectedYear!.year} - ${selectedTrim!.name}`
            }
          </span>
        </div>
      )}

      {/* Continue */}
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
        {isYearRejected && (
          <a href="/" className="back-home-link">
            {t('العودة للرئيسية', 'Back to Home')}
          </a>
        )}
      </div>
    </div>
  );
}

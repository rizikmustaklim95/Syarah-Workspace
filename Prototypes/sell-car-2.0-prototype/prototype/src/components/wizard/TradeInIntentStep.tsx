import { useState, useEffect } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { MOCK_BRANDS } from '../../data/mockData';
import Button from '../shared/Button';
import './TradeInIntentStep.css';

type ConditionOption = 'new' | 'used' | 'both';

export default function TradeInIntentStep() {
  const { data, updateData, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const [wantsTradeIn, setWantsTradeIn] = useState<boolean | null>(
    data.tradeInIntent === true ? true : data.tradeInIntent === false ? false : null
  );
  const [condition, setCondition] = useState<ConditionOption>(
    (data.tradeInCondition as ConditionOption) || 'both'
  );
  const [budgetMin, setBudgetMin] = useState<number>(data.tradeInBudgetMin || 50000);
  const [budgetMax, setBudgetMax] = useState<number>(data.tradeInBudgetMax || 150000);
  const [preferredMake, setPreferredMake] = useState<string>(data.tradeInPreferredMake || '');

  // Pre-select "Yes" if user came from a trade-in flow
  useEffect(() => {
    if (data.intent === 'trade-in' && wantsTradeIn === null) {
      setWantsTradeIn(true);
    }
  }, [data.intent, wantsTradeIn]);

  const canContinue = wantsTradeIn !== null;

  function handleContinue() {
    if (!canContinue) return;
    updateData({
      tradeInIntent: wantsTradeIn,
      ...(wantsTradeIn
        ? {
            tradeInCondition: condition,
            tradeInBudgetMin: budgetMin,
            tradeInBudgetMax: budgetMax,
            tradeInPreferredMake: preferredMake,
          }
        : {
            tradeInCondition: null,
            tradeInBudgetMin: null,
            tradeInBudgetMax: null,
            tradeInPreferredMake: null,
          }),
    });
    nextStep();
  }

  const conditionOptions: { value: ConditionOption; ar: string; en: string }[] = [
    { value: 'new', ar: 'جديدة', en: 'New' },
    { value: 'used', ar: 'مستعملة', en: 'Used' },
    { value: 'both', ar: 'الاثنين', en: 'Both' },
  ];

  return (
    <div className="trade-intent-step">
      {/* Estimated Price Reminder */}
      <div className="trade-intent-step__price-reminder">
        <div className="price-reminder__label">
          {t('القيمة التقديرية لسيارتك', "Your car's estimated value")}
        </div>
        <div className="price-reminder__value">
          <span className="price-reminder__currency">{t('ر.س', 'SAR')}</span>
          <span className="price-reminder__amount">
            {(data.estimatedMin || 0).toLocaleString()} - {(data.estimatedMax || 0).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="trade-intent-step__divider" />

      {/* Question */}
      <h2 className="step-title">
        {t('هل تخطط للشراء من سيارة؟', 'Planning to buy from Syarah?')}
      </h2>
      <p className="step-subtitle">
        {t(
          'استخدم قيمة سيارتك كدفعة مقدمة لسيارة جديدة',
          'Use your car value as a down payment for a new car'
        )}
      </p>

      {/* Toggle Cards */}
      <div className="trade-intent-step__toggle-cards">
        <button
          className={`toggle-card ${wantsTradeIn === true ? 'toggle-card--active' : ''}`}
          onClick={() => setWantsTradeIn(true)}
        >
          <span className="toggle-card__icon">&#128260;</span>
          <span className="toggle-card__label">{t('نعم', 'Yes')}</span>
          <span className="toggle-card__desc">
            {t('أريد استبدال سيارتي', 'I want to trade in')}
          </span>
          {wantsTradeIn === true && (
            <span className="toggle-card__check">&#10003;</span>
          )}
        </button>

        <button
          className={`toggle-card ${wantsTradeIn === false ? 'toggle-card--active toggle-card--no' : ''}`}
          onClick={() => setWantsTradeIn(false)}
        >
          <span className="toggle-card__icon">&#128176;</span>
          <span className="toggle-card__label">{t('لا', 'No')}</span>
          <span className="toggle-card__desc">
            {t('أريد البيع فقط', 'Just sell my car')}
          </span>
          {wantsTradeIn === false && (
            <span className="toggle-card__check">&#10003;</span>
          )}
        </button>
      </div>

      {/* Trade-In Preferences Panel (slides down) */}
      <div
        className={`trade-intent-step__preferences ${
          wantsTradeIn === true ? 'trade-intent-step__preferences--open' : ''
        }`}
      >
        <div className="preferences-inner">
          {/* Condition */}
          <div className="preferences-section">
            <label className="section-label">
              {t('حالة السيارة المطلوبة', 'Preferred car condition')}
            </label>
            <div className="condition-options">
              {conditionOptions.map((opt) => (
                <button
                  key={opt.value}
                  className={`condition-btn ${condition === opt.value ? 'condition-btn--active' : ''}`}
                  onClick={() => setCondition(opt.value)}
                >
                  {t(opt.ar, opt.en)}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="preferences-section">
            <label className="section-label">
              {t('الميزانية', 'Budget Range')} ({t('ر.س', 'SAR')})
            </label>
            <div className="budget-inputs">
              <div className="budget-input-group">
                <span className="budget-input-label">{t('من', 'Min')}</span>
                <input
                  type="number"
                  className="budget-input"
                  value={budgetMin}
                  onChange={(e) => setBudgetMin(Number(e.target.value))}
                  step={5000}
                  min={0}
                />
              </div>
              <span className="budget-separator">-</span>
              <div className="budget-input-group">
                <span className="budget-input-label">{t('إلى', 'Max')}</span>
                <input
                  type="number"
                  className="budget-input"
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(Number(e.target.value))}
                  step={5000}
                  min={0}
                />
              </div>
            </div>
          </div>

          {/* Preferred Make */}
          <div className="preferences-section">
            <label className="section-label">
              {t('الماركة المفضلة', 'Preferred Make')}
            </label>
            <select
              className="make-select"
              value={preferredMake}
              onChange={(e) => setPreferredMake(e.target.value)}
            >
              <option value="">
                {t('اختر الماركة (اختياري)', 'Select make (optional)')}
              </option>
              {MOCK_BRANDS.map((brand) => (
                <option key={brand.id} value={brand.name_en}>
                  {lang === 'ar' ? brand.name : brand.name_en}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="step-actions">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!canContinue}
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

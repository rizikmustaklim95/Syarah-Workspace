import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { MOCK_TARGET_CAR } from '../../data/mockData';
import Button from '../shared/Button';
import './EstimatedPriceStep.css';

export default function EstimatedPriceStep() {
  const { data, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const brandName = lang === 'ar' ? data.brand?.name : data.brand?.name_en;
  const modelName = lang === 'ar' ? data.model?.name : data.model?.name_en;
  const yearValue = data.year?.year;
  const trimName = data.trim?.name;

  const carSummary = `${brandName} ${modelName} ${yearValue} - ${trimName}`;

  const estimatedMin = data.estimatedMin;
  const estimatedMax = data.estimatedMax;

  const hasTargetCar = data.targetCarId !== null;
  const targetCar = hasTargetCar ? MOCK_TARGET_CAR : null;

  // Out of pocket = target car price - midpoint of estimated range
  const estimatedMid = Math.round((estimatedMin + estimatedMax) / 2);
  const outOfPocket = targetCar ? Math.max(0, targetCar.price - estimatedMid) : 0;

  return (
    <div className="price-step">
      <div className="price-step__celebration">
        <span className="celebration-emoji">&#127881;</span>
        <h2 className="step-title">{t('السعر التقديري', 'Estimated Price')}</h2>
        <p className="step-subtitle">
          {t(
            'بناءً على معلومات سيارتك، إليك التقييم المبدئي',
            'Based on your car details, here is the initial estimate'
          )}
        </p>
      </div>

      {/* Car Summary */}
      <div className="car-summary-card">
        <span className="car-summary-card__icon">&#128663;</span>
        <span className="car-summary-card__text">{carSummary}</span>
      </div>

      {/* Price Card */}
      <div className="price-card">
        <div className="price-card__label">
          {t('القيمة التقديرية لسيارتك', 'Your car\'s estimated value')}
        </div>
        <div className="price-card__range">
          <span className="price-card__currency">{t('ر.س', 'SAR')}</span>
          <span className="price-card__amount">
            {estimatedMin.toLocaleString()} - {estimatedMax.toLocaleString()}
          </span>
        </div>
        <div className="price-card__note">
          {t(
            'السعر النهائي يتحدد بعد الفحص',
            'Final price is determined after inspection'
          )}
        </div>
      </div>

      {/* Target Car Section */}
      {hasTargetCar && targetCar && (
        <div className="trade-in-card">
          <div className="trade-in-card__header">
            <span className="trade-in-card__icon">&#128260;</span>
            <span className="trade-in-card__title">
              {t('حساب الاستبدال', 'Trade-In Calculation')}
            </span>
          </div>

          <div className="trade-in-card__target">
            <div className="trade-in-card__car-name">
              {lang === 'ar' ? targetCar.name : targetCar.name_en}
            </div>
            <div className="trade-in-card__car-price">
              {t('ر.س', 'SAR')} {targetCar.price.toLocaleString()}
            </div>
          </div>

          <div className="trade-in-card__divider" />

          <div className="trade-in-card__breakdown">
            <div className="breakdown-row">
              <span>{t('سعر السيارة المطلوبة', 'Target car price')}</span>
              <span>{t('ر.س', 'SAR')} {targetCar.price.toLocaleString()}</span>
            </div>
            <div className="breakdown-row breakdown-row--subtract">
              <span>{t('قيمة سيارتك (تقديري)', 'Your car value (est.)')}</span>
              <span>- {t('ر.س', 'SAR')} {estimatedMid.toLocaleString()}</span>
            </div>
            <div className="breakdown-row breakdown-row--total">
              <span>{t('المبلغ المتبقي', 'Out of pocket')}</span>
              <span>{t('ر.س', 'SAR')} {outOfPocket.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="step-actions">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={nextStep}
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

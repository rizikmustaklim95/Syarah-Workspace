import { useEffect, useRef } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { useAccount } from '../../contexts/AccountContext';
import { INSPECTION_LOCATIONS, AVAILABLE_TIMES } from '../../data/mockData';
import Button from '../shared/Button';
import './SuccessStep.css';

function formatDateDisplay(dateStr: string, lang: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const daysAr = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const daysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  if (lang === 'ar') {
    return `${daysAr[date.getDay()]}، ${date.getDate()} ${monthsAr[date.getMonth()]} ${year}`;
  }
  return `${daysEn[date.getDay()]}, ${monthsEn[date.getMonth()]} ${date.getDate()}, ${year}`;
}

export default function SuccessStep() {
  const { data } = useWizard();
  const { t, lang } = useLang();
  const { createOrder } = useAccount();
  const orderCreated = useRef(false);

  useEffect(() => {
    if (!orderCreated.current) {
      orderCreated.current = true;
      createOrder(data);
    }
  }, []);

  const brandName = lang === 'ar' ? data.brand?.name : data.brand?.name_en;
  const modelName = lang === 'ar' ? data.model?.name : data.model?.name_en;
  const yearValue = data.year?.year;
  const trimName = data.trim?.name;
  const carSummary = `${brandName} ${modelName} ${yearValue} - ${trimName}`;

  const location = INSPECTION_LOCATIONS.find((loc) => loc.id === data.inspectionLocationId);
  const locationName = location ? (lang === 'ar' ? location.name : location.name_en) : '';
  const locationAddress = location ? (lang === 'ar' ? location.address : location.address_en) : '';

  const timeSlot = AVAILABLE_TIMES.find((t) => t.id === data.inspectionTime);
  const timeDisplay = timeSlot ? (lang === 'ar' ? timeSlot.name : timeSlot.name_en) : '';
  const dateDisplay = formatDateDisplay(data.inspectionDate || '', lang);

  const conditionLabels: Record<string, { ar: string; en: string }> = {
    new: { ar: 'جديدة', en: 'New' },
    used: { ar: 'مستعملة', en: 'Used' },
    both: { ar: 'جديدة ومستعملة', en: 'New & Used' },
  };

  return (
    <div className="success-step">
      {/* Checkmark Animation */}
      <div className="success-step__header">
        <div className="success-checkmark">
          <div className="success-checkmark__circle">
            <svg className="success-checkmark__svg" viewBox="0 0 52 52">
              <circle
                className="success-checkmark__circle-bg"
                cx="26"
                cy="26"
                r="24"
                fill="none"
              />
              <path
                className="success-checkmark__path"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>
        </div>

        <h2 className="success-step__title">
          {t('تم تقديم طلبك بنجاح!', 'Your request has been submitted!')}
        </h2>
        <p className="success-step__subtitle">
          {t(
            'سنتواصل معك قريباً لتأكيد الموعد',
            "We'll contact you shortly to confirm your appointment"
          )}
        </p>
      </div>

      {/* Summary Card */}
      <div className="success-step__summary-card">
        <div className="summary-card__header">
          <span className="summary-card__icon">&#128196;</span>
          <span className="summary-card__title">
            {t('ملخص الطلب', 'Request Summary')}
          </span>
        </div>

        <div className="summary-card__rows">
          <div className="summary-row">
            <span className="summary-row__label">
              {t('السيارة', 'Car')}
            </span>
            <span className="summary-row__value">{carSummary}</span>
          </div>

          <div className="summary-row">
            <span className="summary-row__label">
              {t('القيمة التقديرية', 'Estimated Value')}
            </span>
            <span className="summary-row__value summary-row__value--highlight">
              {t('ر.س', 'SAR')} {(data.estimatedMin || 0).toLocaleString()} - {(data.estimatedMax || 0).toLocaleString()}
            </span>
          </div>

          {locationName && (
            <div className="summary-row">
              <span className="summary-row__label">
                {t('موقع الفحص', 'Inspection Location')}
              </span>
              <span className="summary-row__value">{locationName}</span>
            </div>
          )}

          {dateDisplay && timeDisplay && (
            <div className="summary-row">
              <span className="summary-row__label">
                {t('الموعد', 'Appointment')}
              </span>
              <span className="summary-row__value">
                {dateDisplay} - {timeDisplay}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Trade-In Card */}
      {data.tradeInIntent && (
        <div className="success-step__tradein-card">
          <div className="tradein-card__icon-row">
            <span className="tradein-card__icon">&#128260;</span>
          </div>
          <p className="tradein-card__message">
            {t(
              'سنتواصل معك بخصوص استبدال سيارتك',
              "We'll contact you about trading in for your next car"
            )}
          </p>
          <div className="tradein-card__prefs">
            {data.tradeInCondition && (
              <div className="tradein-pref">
                <span className="tradein-pref__label">
                  {t('الحالة', 'Condition')}:
                </span>
                <span className="tradein-pref__value">
                  {t(
                    conditionLabels[data.tradeInCondition]?.ar || '',
                    conditionLabels[data.tradeInCondition]?.en || ''
                  )}
                </span>
              </div>
            )}
            {data.tradeInBudgetMin != null && data.tradeInBudgetMax != null && (
              <div className="tradein-pref">
                <span className="tradein-pref__label">
                  {t('الميزانية', 'Budget')}:
                </span>
                <span className="tradein-pref__value">
                  {t('ر.س', 'SAR')} {data.tradeInBudgetMin.toLocaleString()} - {data.tradeInBudgetMax.toLocaleString()}
                </span>
              </div>
            )}
            {data.tradeInPreferredMake && (
              <div className="tradein-pref">
                <span className="tradein-pref__label">
                  {t('الماركة المفضلة', 'Preferred Make')}:
                </span>
                <span className="tradein-pref__value">
                  {data.tradeInPreferredMake}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="success-step__actions">
        <Button
          variant="accent"
          size="lg"
          fullWidth
          onClick={() => (window.location.href = '/account')}
        >
          {t('تتبع طلبك', 'Track Your Order')}
        </Button>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => (window.location.href = '/')}
        >
          {t('العودة للرئيسية', 'Back to Home')}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          onClick={() => (window.location.href = '/car/123')}
        >
          {t('تصفح السيارات', 'Browse Cars')}
        </Button>
      </div>
    </div>
  );
}

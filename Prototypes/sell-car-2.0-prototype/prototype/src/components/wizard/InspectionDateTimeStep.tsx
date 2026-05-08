import { useState, useMemo } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { AVAILABLE_TIMES } from '../../data/mockData';
import Button from '../shared/Button';
import './InspectionDateTimeStep.css';

function generateAvailableDates(count: number): Date[] {
  const dates: Date[] = [];
  const current = new Date();
  current.setDate(current.getDate() + 1); // Start from tomorrow

  while (dates.length < count) {
    // Skip Fridays (day 5)
    if (current.getDay() !== 5) {
      dates.push(new Date(current));
    }
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

function formatDateAr(date: Date): string {
  const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return `${days[date.getDay()]}، ${date.getDate()} ${months[date.getMonth()]}`;
}

function formatDateEn(date: Date): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export default function InspectionDateTimeStep() {
  const { data, updateData, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const availableDates = useMemo(() => generateAvailableDates(7), []);

  const [selectedDate, setSelectedDate] = useState<string>(data.inspectionDate || '');
  const [selectedTimeId, setSelectedTimeId] = useState<number | null>(
    data.inspectionTime || null
  );

  const canContinue = selectedDate !== '' && selectedTimeId !== null;

  function handleContinue() {
    if (!canContinue) return;
    updateData({
      inspectionDate: selectedDate,
      inspectionTime: selectedTimeId,
    });
    nextStep();
  }

  return (
    <div className="inspection-datetime-step">
      <h2 className="step-title">
        {t('موعد الفحص', 'Inspection Date & Time')}
      </h2>
      <p className="step-subtitle">
        {t('اختر التاريخ والوقت المناسب لك', 'Choose a convenient date and time')}
      </p>

      {/* Date Selection - Horizontal Scroll */}
      <div className="section">
        <label className="section-label">
          {t('التاريخ', 'Date')}
        </label>
        <div className="date-scroll">
          <div className="date-scroll__track">
            {availableDates.map((date) => {
              const key = toDateKey(date);
              const isSelected = selectedDate === key;
              const dayNum = date.getDate();
              const dayName = lang === 'ar'
                ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][date.getDay()]
                : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
              const monthName = lang === 'ar'
                ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][date.getMonth()]
                : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()];

              return (
                <button
                  key={key}
                  className={`date-chip ${isSelected ? 'date-chip--active' : ''}`}
                  onClick={() => {
                    setSelectedDate(key);
                  }}
                >
                  <span className="date-chip__day">{dayName}</span>
                  <span className="date-chip__num">{dayNum}</span>
                  <span className="date-chip__month">{monthName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Time Slots Grid */}
      {selectedDate && (
        <div className="section section--animate">
          <label className="section-label">
            {t('الوقت', 'Time')}
          </label>
          <div className="time-grid">
            {AVAILABLE_TIMES.map((time) => (
              <button
                key={time.id}
                className={`time-slot ${selectedTimeId === time.id ? 'time-slot--active' : ''}`}
                onClick={() => setSelectedTimeId(time.id)}
              >
                {lang === 'ar' ? time.name : time.name_en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selection Summary */}
      {canContinue && (
        <div className="datetime-summary section--animate">
          <span className="datetime-summary__icon">&#128197;</span>
          <span className="datetime-summary__text">
            {(() => {
              const dateObj = availableDates.find((d) => toDateKey(d) === selectedDate);
              const timeObj = AVAILABLE_TIMES.find((t) => t.id === selectedTimeId);
              if (!dateObj || !timeObj) return '';
              const dateStr = lang === 'ar' ? formatDateAr(dateObj) : formatDateEn(dateObj);
              const timeStr = lang === 'ar' ? timeObj.name : timeObj.name_en;
              return `${dateStr} - ${timeStr}`;
            })()}
          </span>
        </div>
      )}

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

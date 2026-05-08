import { useLang } from '../../contexts/LanguageContext';
import './ProgressBar.css';

interface ProgressBarProps {
  current: number;
  total: number;
  onBack?: () => void;
  showBack?: boolean;
}

export default function ProgressBar({ current, total, onBack, showBack = true }: ProgressBarProps) {
  const { t } = useLang();
  const progress = (current / total) * 100;

  return (
    <div className="progress-bar-wrapper">
      <div className="progress-bar-header">
        {showBack && current > 1 && (
          <button className="back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {t('رجوع', 'Back')}
          </button>
        )}
        <span className="step-label">
          {t(`الخطوة ${current} من ${total}`, `Step ${current} of ${total}`)}
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

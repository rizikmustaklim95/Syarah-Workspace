import { Link } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext';
import { MOCK_TARGET_CAR } from '../../data/mockData';
import './Hero.css';

interface HeroProps {
  intent?: string;
  targetCarId?: string;
}

export default function Hero({ intent, targetCarId }: HeroProps) {
  const { t } = useLang();

  const isTradeIn = intent === 'trade-in';
  const hasTarget = isTradeIn && !!targetCarId;

  const formattedPrice = MOCK_TARGET_CAR.price.toLocaleString();

  const title = hasTarget
    ? t(
        `استبدل سيارتك بـ\n${MOCK_TARGET_CAR.name}`,
        `Trade in for the\n${MOCK_TARGET_CAR.name_en}`
      )
    : isTradeIn
    ? t(
        'طوّر سيارتك.\nاستبدل سيارتك الحالية.',
        'Upgrade your ride.\nTrade in your current car.'
      )
    : t(
        'سيارتك لها قيمة.\nبعها أو استبدلها.',
        'Your car has value.\nSell it or trade it in.'
      );

  const subtitle = hasTarget
    ? t(
        'سنقيّم سيارتك ونحسب الفرق لتحصل على سيارتك الجديدة.',
        "We'll value your car and calculate the difference toward your new car."
      )
    : isTradeIn
    ? t(
        'سنقيّم سيارتك ونطبق قيمتها على السيارة التي تريدها.',
        "We'll value your car and apply it toward the car you want."
      )
    : t(
        'نشتري سيارتك مباشرة — أو نطبق قيمتها على سيارتك الجديدة.',
        'We buy your car directly — or apply its value toward your next one.'
      );

  const visual = hasTarget ? null : isTradeIn ? (
    <div className="hero-visual">
      <span className="hero-emoji">🚗</span>
      <span className="hero-arrow">➜</span>
      <span className="hero-emoji">✨🚗</span>
    </div>
  ) : (
    <div className="hero-visual">
      <span className="hero-emoji">🚗</span>
      <span className="hero-arrow">→</span>
      <span className="hero-emoji">🚗✨</span>
    </div>
  );

  return (
    <section className="hero">
      <div className="hero-content container">
        {visual}

        {hasTarget && (
          <div className="hero-target-card">
            <div className="hero-target-card-icon">🚗</div>
            <div className="hero-target-card-info">
              <span className="hero-target-card-name">
                {t(MOCK_TARGET_CAR.name, MOCK_TARGET_CAR.name_en)}
              </span>
              <span className="hero-target-card-price">
                {t(`${formattedPrice} ر.س`, `SAR ${formattedPrice}`)}
              </span>
            </div>
          </div>
        )}

        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>

        <div className="hero-ctas">
          {!isTradeIn && (
            <Link to="/wizard" className="hero-btn hero-btn-accent">
              {t('ابدأ الآن', 'Get Started')}
            </Link>
          )}

          {isTradeIn && !hasTarget && (
            <Link to="/wizard?intent=trade-in" className="hero-btn hero-btn-accent">
              {t('ابدأ الاستبدال', 'Start Trade-In')}
            </Link>
          )}

          {hasTarget && (
            <Link
              to={`/wizard?intent=trade-in&target_car_id=${MOCK_TARGET_CAR.id}`}
              className="hero-btn hero-btn-accent"
            >
              {t('ابدأ الاستبدال', 'Start Trade-In')}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

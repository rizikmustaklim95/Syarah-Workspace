import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { useAccount } from '../contexts/AccountContext';
import { MOCK_CARS_CATALOG } from '../data/mockData';
import Button from '../components/shared/Button';
import './CarDetailPage.css';

export default function CarDetailPage() {
  const { id } = useParams();
  const { t, lang } = useLang();
  const { activeOrder, wallet, selectNewCarForTrade } = useAccount();
  const navigate = useNavigate();
  const car = MOCK_CARS_CATALOG.find(c => c.id === Number(id)) || MOCK_CARS_CATALOG[0];

  // User has an accepted offer — show trade-in button
  const canTradeIn = activeOrder && activeOrder.status === 'offer_accepted' && activeOrder.finalOffer;
  const walletBalance = wallet.balance;
  const outOfPocket = canTradeIn ? Math.max(0, car.price - walletBalance) : car.price;

  const handleTradeInSelect = () => {
    if (activeOrder) {
      selectNewCarForTrade(activeOrder.id, car.id);
      navigate('/account');
    }
  };

  return (
    <div className="car-detail-page">
      <div className="car-detail-container container">
        <div className="car-detail-image">
          <div className="car-placeholder-img">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <rect width="120" height="120" rx="16" fill="var(--primary-light)"/>
              <text x="60" y="65" textAnchor="middle" fontSize="48">🚗</text>
            </svg>
            <span className="car-badge">{t('متاح', 'Available')}</span>
          </div>
        </div>

        <div className="car-detail-info">
          <div className="car-brand-tag">{t(car.brand, car.brand_en)}</div>
          <h1 className="car-title">{t(car.name, car.name_en)}</h1>
          <p className="car-year">{car.year}</p>

          <div className="car-price-section">
            <span className="price-label">{t('السعر', 'Price')}</span>
            <span className="price-value">
              {t('ر.س', 'SAR')} {car.price.toLocaleString()}
            </span>
          </div>

          {/* Trade-in banner for users with accepted offers */}
          {canTradeIn && (
            <div className="trade-in-active-banner">
              <div className="trade-in-active-banner__icon">🔄</div>
              <div className="trade-in-active-banner__content">
                <h3>{t('لديك رصيد من بيع سيارتك!', 'You have credit from selling your car!')}</h3>
                <div className="trade-in-active-banner__calc">
                  <div className="calc-row">
                    <span>{t('سعر السيارة', 'Car Price')}</span>
                    <span>{t('ر.س', 'SAR')} {car.price.toLocaleString()}</span>
                  </div>
                  <div className="calc-row calc-row--credit">
                    <span>{t('رصيد محفظتك', 'Your Wallet Balance')}</span>
                    <span>- {t('ر.س', 'SAR')} {walletBalance.toLocaleString()}</span>
                  </div>
                  <div className="calc-row calc-row--total">
                    <span>{outOfPocket > 0 ? t('ستدفع فقط', 'You only pay') : t('ستسترد', 'You get back')}</span>
                    <span>{t('ر.س', 'SAR')} {outOfPocket > 0 ? outOfPocket.toLocaleString() : (walletBalance - car.price).toLocaleString()}</span>
                  </div>
                </div>
                <Button variant="accent" size="lg" fullWidth onClick={handleTradeInSelect}>
                  {t('بدلها بهذه السيارة', 'Trade In for This Car')}
                </Button>
              </div>
            </div>
          )}

          <div className="car-specs">
            <div className="spec-item">
              <span className="spec-icon">⛽</span>
              <span>{t('بنزين', 'Petrol')}</span>
            </div>
            <div className="spec-item">
              <span className="spec-icon">⚙️</span>
              <span>{t('أوتوماتيك', 'Automatic')}</span>
            </div>
            <div className="spec-item">
              <span className="spec-icon">📅</span>
              <span>{car.year}</span>
            </div>
          </div>

          {!canTradeIn && (
            <div className="trade-in-cta-card">
              <div className="trade-in-cta-icon">🔄</div>
              <div className="trade-in-cta-content">
                <h3>{t('عندك سيارة تبي تستبدلها؟', 'Have a car to trade in?')}</h3>
                <p>{t('احصل على تقييم لسيارتك واستخدم قيمتها لشراء هذه السيارة', 'Get your car valued and apply it toward this car')}</p>
                <Link to={`/wizard?intent=trade-in&target_car_id=${car.id}`}>
                  <Button variant="accent" size="md">
                    {t('ابدأ الاستبدال', 'Start Trade-In')}
                  </Button>
                </Link>
              </div>
            </div>
          )}

          <div className="car-actions">
            {canTradeIn ? (
              <Button variant="accent" fullWidth size="lg" onClick={handleTradeInSelect}>
                {t('بدلها', 'Trade In')}
              </Button>
            ) : (
              <Link to={`/wizard?intent=trade-in&target_car_id=${car.id}`} style={{ flex: 1 }}>
                <Button variant="accent" fullWidth size="lg">
                  {t('استبدال بسيارتي', 'Trade-In My Car')}
                </Button>
              </Link>
            )}
            <Button variant="primary" size="lg">
              {t('شراء الآن', 'Buy Now')}
            </Button>
          </div>
        </div>

        <div className="other-cars">
          <h2>{t('سيارات أخرى قد تعجبك', 'Other cars you might like')}</h2>
          <div className="other-cars-grid">
            {MOCK_CARS_CATALOG.filter(c => c.id !== car.id).map(otherCar => (
              <Link to={`/car/${otherCar.id}`} key={otherCar.id} className="other-car-card">
                <div className="other-car-img">🚗</div>
                <div className="other-car-info">
                  <h3>{t(otherCar.name, otherCar.name_en)}</h3>
                  <span className="other-car-price">
                    {t('ر.س', 'SAR')} {otherCar.price.toLocaleString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

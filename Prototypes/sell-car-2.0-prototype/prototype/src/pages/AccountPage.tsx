import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { useAccount, type TradeInOrder } from '../contexts/AccountContext';
import { MOCK_CARS_CATALOG } from '../data/mockData';
import Button from '../components/shared/Button';
import './AccountPage.css';

// ─── Status helpers ─────────────────────────────────────────────────────────

const STATUS_ORDER = [
  'pending_inspection',
  'inspection_scheduled',
  'inspected',
  'offer_made',
  'offer_accepted',
  'completed',
] as const;

function statusIndex(status: TradeInOrder['status']): number {
  const idx = STATUS_ORDER.indexOf(status as (typeof STATUS_ORDER)[number]);
  return idx === -1 ? -1 : idx;
}

// ─── Sub-components ─────────────────────────────────────────────────────────

function WalletCard() {
  const { t } = useLang();
  const { wallet, requestPayout, payDifference } = useAccount();
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);

  const isPositive = wallet.balance > 0;
  const isNegative = wallet.balance < 0;

  const balanceClass = isPositive ? 'positive' : isNegative ? 'negative' : 'neutral';

  return (
    <div className={`wallet-card wallet-card--${balanceClass}`}>
      <div className="wallet-card__header">
        <span className="wallet-card__icon">
          {isPositive ? '\uD83D\uDCB0' : isNegative ? '\uD83D\uDCB3' : '\uD83D\uDCBC'}
        </span>
        <span className="wallet-card__label">
          {isPositive
            ? t('رصيد متاح', 'Available Balance')
            : isNegative
              ? t('مبلغ مستحق', 'Amount Due')
              : t('لا يوجد رصيد', 'No Balance')}
        </span>
      </div>

      <div className="wallet-card__amount">
        {t('ر.س', 'SAR')} {Math.abs(wallet.balance).toLocaleString()}
      </div>

      {isPositive && (
        <Button variant="primary" size="md" onClick={requestPayout}>
          {t('سحب الرصيد', 'Withdraw')}
        </Button>
      )}

      {isNegative && !showPaymentMethods && (
        <Button variant="accent" size="md" onClick={() => setShowPaymentMethods(true)}>
          {t('ادفع الآن', 'Pay Now')}
        </Button>
      )}

      {isNegative && showPaymentMethods && (
        <div className="payment-methods">
          <PaymentMethodCard
            icon="\uD83D\uDED2"
            title={t('تمارا', 'Tamara')}
            subtitle={t('قسّط على 4 دفعات', 'Split into 4 payments')}
            onClick={() => payDifference('tamara')}
          />
          <PaymentMethodCard
            icon="\uD83C\uDFE6"
            title={t('سداد', 'SADDAD')}
            subtitle={t('دفع فوري', 'Instant payment')}
            onClick={() => payDifference('saddad')}
          />
          <PaymentMethodCard
            icon="\uD83D\uDCB3"
            title={t('بطاقة', 'Card')}
            subtitle={t('فيزا / ماستركارد', 'Visa / Mastercard')}
            onClick={() => payDifference('card')}
          />
        </div>
      )}
    </div>
  );
}

function PaymentMethodCard({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button className="payment-method-card" onClick={onClick}>
      <span className="payment-method-card__icon">{icon}</span>
      <div className="payment-method-card__info">
        <span className="payment-method-card__title">{title}</span>
        <span className="payment-method-card__subtitle">{subtitle}</span>
      </div>
    </button>
  );
}

function StatusBadge({ status }: { status: TradeInOrder['status'] }) {
  const { t } = useLang();

  const config: Record<TradeInOrder['status'], { label: string; color: string }> = {
    pending_inspection: { label: t('بانتظار الفحص', 'Pending Inspection'), color: 'yellow' },
    inspection_scheduled: { label: t('تم جدولة الفحص', 'Inspection Scheduled'), color: 'blue' },
    inspected: { label: t('تم الفحص', 'Inspected'), color: 'purple' },
    offer_made: { label: t('تم تقديم عرض', 'Offer Made'), color: 'orange' },
    offer_accepted: { label: t('تم قبول العرض', 'Offer Accepted'), color: 'green' },
    completed: { label: t('مكتمل', 'Completed'), color: 'green' },
    rejected: { label: t('مرفوض', 'Rejected'), color: 'red' },
  };

  const { label, color } = config[status];

  return <span className={`status-badge status-badge--${color}`}>{label}</span>;
}

function StatusTimeline({ status }: { status: TradeInOrder['status'] }) {
  const { t } = useLang();

  const steps = [
    { key: 'submitted', label: t('تقديم الطلب', 'Request Submitted'), minStatus: 0 },
    { key: 'scheduled', label: t('جدولة الفحص', 'Inspection Scheduled'), minStatus: 1 },
    { key: 'inspected', label: t('الفحص', 'Inspection'), minStatus: 2 },
    { key: 'offer', label: t('العرض', 'Offer'), minStatus: 3 },
    { key: 'accepted', label: t('القبول', 'Acceptance'), minStatus: 4 },
    { key: 'complete', label: t('إتمام الصفقة', 'Deal Complete'), minStatus: 5 },
  ];

  const currentIdx = statusIndex(status);

  return (
    <div className="status-timeline">
      {steps.map((step, i) => {
        const isCompleted = currentIdx >= step.minStatus;
        const isCurrent = currentIdx === step.minStatus;
        const stateClass = isCurrent ? 'current' : isCompleted ? 'completed' : 'future';

        return (
          <div key={step.key} className={`timeline-step timeline-step--${stateClass}`}>
            <div className="timeline-step__indicator">
              <div className="timeline-step__dot">
                {isCompleted && !isCurrent ? '\u2713' : ''}
              </div>
              {i < steps.length - 1 && <div className="timeline-step__line" />}
            </div>
            <span className="timeline-step__label">{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function RecommendedCars({ walletBalance }: { walletBalance: number }) {
  const { t } = useLang();

  const cars = MOCK_CARS_CATALOG.slice(0, 3);

  return (
    <div className="recommended-cars">
      <h3 className="recommended-cars__title">
        {t('سيارات مقترحة لك', 'Recommended Cars for You')}
      </h3>
      <div className="recommended-cars__grid">
        {cars.map(car => {
          const diff = car.price - walletBalance;
          const coversPartial = walletBalance > 0 && diff > 0;

          return (
            <div key={car.id} className="rec-car-card">
              <div className="rec-car-card__img">
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                  <rect width="60" height="60" rx="8" fill="var(--primary-light)" />
                  <text x="30" y="35" textAnchor="middle" fontSize="24">{'\uD83D\uDE97'}</text>
                </svg>
              </div>
              <div className="rec-car-card__info">
                <h4>{t(car.name, car.name_en)}</h4>
                <span className="rec-car-card__price">
                  {t('ر.س', 'SAR')} {car.price.toLocaleString()}
                </span>
                {coversPartial && (
                  <span className="rec-car-card__diff">
                    {t(
                      `ستدفع فقط ${diff.toLocaleString()} ر.س`,
                      `You only pay SAR ${diff.toLocaleString()}`
                    )}
                  </span>
                )}
              </div>
              <Link to={`/car/${car.id}`}>
                <Button variant="accent" size="sm">
                  {t('بدلها', 'Trade In')}
                </Button>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CompletedDealCard({ order }: { order: TradeInOrder }) {
  const { t } = useLang();
  const { wallet, requestPayout, payDifference } = useAccount();
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);

  const newCar = order.selectedNewCarId
    ? MOCK_CARS_CATALOG.find(c => c.id === order.selectedNewCarId)
    : null;

  if (!newCar) return null;

  const creditAmount = order.finalOffer ?? 0;
  const debitAmount = newCar.price;

  return (
    <div className="completed-deal">
      <div className="deal-comparison">
        <div className="deal-car-card deal-car-card--old">
          <span className="deal-car-card__label">{t('سيارتك القديمة', 'Your Old Car')}</span>
          <div className="deal-car-card__icon">{'\uD83D\uDE97'}</div>
          <h4>
            {t(order.carBrand, order.carBrandEn)} {t(order.carModel, order.carModelEn)}{' '}
            {order.carYear}
          </h4>
          <span className="deal-car-card__value deal-car-card__value--credit">
            +{t('ر.س', 'SAR')} {creditAmount.toLocaleString()}
          </span>
        </div>

        <div className="deal-swap-icon">{'\uD83D\uDD01'}</div>

        <div className="deal-car-card deal-car-card--new">
          <span className="deal-car-card__label">{t('سيارتك الجديدة', 'Your New Car')}</span>
          <div className="deal-car-card__icon">{'\uD83D\uDE97'}</div>
          <h4>{t(newCar.name, newCar.name_en)}</h4>
          <span className="deal-car-card__value deal-car-card__value--debit">
            -{t('ر.س', 'SAR')} {debitAmount.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="wallet-summary">
        <div className="wallet-summary__row">
          <span>{t('قيمة سيارتك', 'Your Car Value')}</span>
          <span className="wallet-summary__credit">
            +{t('ر.س', 'SAR')} {creditAmount.toLocaleString()}
          </span>
        </div>
        <div className="wallet-summary__row">
          <span>{t('سعر السيارة الجديدة', 'New Car Price')}</span>
          <span className="wallet-summary__debit">
            -{t('ر.س', 'SAR')} {debitAmount.toLocaleString()}
          </span>
        </div>
        <div className="wallet-summary__divider" />
        <div className="wallet-summary__row wallet-summary__row--total">
          <span>{t('الرصيد النهائي', 'Final Balance')}</span>
          <span className={wallet.balance >= 0 ? 'wallet-summary__credit' : 'wallet-summary__debit'}>
            {t('ر.س', 'SAR')} {wallet.balance.toLocaleString()}
          </span>
        </div>
      </div>

      {wallet.balance > 0 && (
        <Button variant="primary" size="md" onClick={requestPayout}>
          {t('سحب الرصيد', 'Withdraw')}
        </Button>
      )}

      {wallet.balance < 0 && !showPaymentMethods && (
        <Button variant="accent" size="md" onClick={() => setShowPaymentMethods(true)}>
          {t('ادفع الآن', 'Pay Now')}
        </Button>
      )}

      {wallet.balance < 0 && showPaymentMethods && (
        <div className="payment-methods">
          <PaymentMethodCard
            icon="\uD83D\uDED2"
            title={t('تمارا', 'Tamara')}
            subtitle={t('قسّط على 4 دفعات', 'Split into 4 payments')}
            onClick={() => payDifference('tamara')}
          />
          <PaymentMethodCard
            icon="\uD83C\uDFE6"
            title={t('سداد', 'SADDAD')}
            subtitle={t('دفع فوري', 'Instant payment')}
            onClick={() => payDifference('saddad')}
          />
          <PaymentMethodCard
            icon="\uD83D\uDCB3"
            title={t('بطاقة', 'Card')}
            subtitle={t('فيزا / ماستركارد', 'Visa / Mastercard')}
            onClick={() => payDifference('card')}
          />
        </div>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: TradeInOrder }) {
  const { t } = useLang();
  const { wallet, acceptOffer, rejectOffer } = useAccount();

  const si = statusIndex(order.status);

  return (
    <div className="order-card">
      {/* Header */}
      <div className="order-card__header">
        <span className="order-card__id">{order.id}</span>
        <StatusBadge status={order.status} />
      </div>

      {/* Body */}
      <div className="order-card__body">
        <div className="order-card__car-info">
          <span className="order-card__car-icon">{'\uD83D\uDE97'}</span>
          <div>
            <h3 className="order-card__car-name">
              {t(order.carBrand, order.carBrandEn)} {t(order.carModel, order.carModelEn)}{' '}
              {order.carYear} {order.carTrim}
            </h3>
            <p className="order-card__estimated">
              {t('القيمة التقديرية', 'Estimated Value')}:{' '}
              {t('ر.س', 'SAR')} {order.estimatedMin.toLocaleString()} -{' '}
              {order.estimatedMax.toLocaleString()}
            </p>
            {order.finalOffer && (
              <p className="order-card__final-offer">
                {t('العرض النهائي', 'Final Offer')}:{' '}
                {t('ر.س', 'SAR')} {order.finalOffer.toLocaleString()}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      {order.status !== 'rejected' && <StatusTimeline status={order.status} />}

      {/* Offer Made Actions */}
      {order.status === 'offer_made' && order.finalOffer && (
        <div className="offer-actions">
          <div className="offer-actions__amount">
            <span className="offer-actions__label">{t('العرض النهائي', 'Final Offer')}</span>
            <span className="offer-actions__value">
              {t('ر.س', 'SAR')} {order.finalOffer.toLocaleString()}
            </span>
          </div>
          <div className="offer-actions__buttons">
            <Button variant="primary" size="lg" onClick={() => acceptOffer(order.id)}>
              {t('قبول العرض', 'Accept Offer')}
            </Button>
            <Button variant="ghost" size="lg" onClick={() => rejectOffer(order.id)}>
              {t('رفض العرض', 'Reject Offer')}
            </Button>
          </div>
        </div>
      )}

      {/* Offer Accepted - Congrats + Recommended Cars */}
      {order.status === 'offer_accepted' && (
        <div className="offer-accepted-section">
          <div className="congrats-card">
            <span className="congrats-card__icon">{'\uD83C\uDF89'}</span>
            <h3 className="congrats-card__title">
              {t('مبروك! تم قبول عرضك', 'Congratulations! Your offer was accepted')}
            </h3>
            <p className="congrats-card__message">
              {t(
                `تم إضافة ${order.finalOffer?.toLocaleString()} ر.س لمحفظتك. تصفح السيارات واختر سيارتك الجديدة!`,
                `${order.finalOffer?.toLocaleString()} SAR has been added to your wallet. Browse cars and choose your new one!`
              )}
            </p>
          </div>
          <RecommendedCars walletBalance={wallet.balance} />
        </div>
      )}

      {/* Completed - Deal Comparison */}
      {order.status === 'completed' && order.selectedNewCarId && (
        <CompletedDealCard order={order} />
      )}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function AccountPage() {
  const { t } = useLang();
  const { orders } = useAccount();

  return (
    <div className="account-page">
      <div className="account-container container">
        {/* Page Header */}
        <h1 className="account-page__title">{t('حسابي', 'My Account')}</h1>

        {/* Wallet */}
        <WalletCard />

        {/* Orders */}
        {orders.length > 0 ? (
          <div className="orders-section">
            {orders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__illustration">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <rect width="120" height="120" rx="60" fill="var(--primary-light)" />
                <text x="60" y="68" textAnchor="middle" fontSize="48">{'\uD83D\uDCE6'}</text>
              </svg>
            </div>
            <h2 className="empty-state__title">
              {t('لا توجد طلبات حالياً', 'No orders yet')}
            </h2>
            <p className="empty-state__description">
              {t(
                'ابدأ ببيع سيارتك الآن واحصل على أفضل سعر',
                'Start selling your car now and get the best price'
              )}
            </p>
            <Link to="/wizard">
              <Button variant="primary" size="lg">
                {t('ابدأ البيع', 'Start Selling')}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

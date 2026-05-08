import { useState, useRef } from 'react';
import './AuctionPage.css';

// --- Figma asset URLs (valid ~7 days) ---
const CAR_IMG_SUV = 'https://www.figma.com/api/mcp/asset/7c16a99a-83d1-4217-a616-07d45d9ef36e';
const CAR_IMG_SEDAN = 'https://www.figma.com/api/mcp/asset/96a68fa0-f621-47fe-9e0a-4a2a384fb5dc';
const SYARAH_LOGO = 'https://www.figma.com/api/mcp/asset/8d290d40-0f5d-4682-8814-87680f872860';
const HERO_CAR_SEDAN = 'https://www.figma.com/api/mcp/asset/722cb136-db34-4a12-924f-917f7cbaf5ce';
const HERO_CAR_SUV = 'https://www.figma.com/api/mcp/asset/9244a89d-ac09-4c73-a02c-7c329474639a';
const WHATSAPP_BG = 'https://www.figma.com/api/mcp/asset/563a91df-932c-4a34-b4e7-f5697d587565';
const WHATSAPP_ICON = 'https://www.figma.com/api/mcp/asset/72066d3b-1ba6-4e2e-b46c-eb8b621bb471';

// --- Icons ---
function IconAccount() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}
function IconChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#838383">
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}
function IconFire() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#d40000">
      <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z" />
    </svg>
  );
}
function IconClock({ color = '#333' }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={color}>
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
    </svg>
  );
}
function IconOdometer() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#484848">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-13h-2v5.72l4.53 2.61.97-1.68-3.5-2.01V7z" />
    </svg>
  );
}
function IconLocation() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#484848">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}
function IconHeart() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.5">
      <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z" />
    </svg>
  );
}
function IconVerified() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#00b362">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}
function IconCarCrash() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#484848">
      <path d="M20 8h-3L15 4H9L7 8H4c-1.1 0-2 .9-2 2v6h2c0 1.66 1.34 3 3 3s3-1.34 3-3h4c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-6c0-1.1-.9-2-2-2zM7 17c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm3-9H9l1.5-4h3L15 8h-5zm7 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#6d7a8d">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}
function IconArrowLeft() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  );
}
function IconHome({ active }: { active?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#fe561c' : '#6c7a8d'}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  );
}
function IconGavel() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#6c7a8d">
      <path d="M1 21h12v2H1zM5.245 8.07l2.83-2.827 14.14 14.142-2.828 2.828zM12.317 1l5.657 5.656-2.83 2.83-5.654-5.66zM3.825 9.485l5.657 5.657-2.828 2.828-5.657-5.657z" />
    </svg>
  );
}
function IconFavoriteNav() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6c7a8d" strokeWidth="1.5">
      <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z" />
    </svg>
  );
}
function IconHeadset() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#6c7a8d">
      <path d="M12 1C7.03 1 3 5.03 3 10v3c0 1.1.9 2 2 2h1v-5H5v-1c0-3.87 3.13-7 7-7s7 3.13 7 7v1h-1v5h1c1.1 0 2-.9 2-2v-3c0-4.97-4.03-9-9-9z" />
      <path d="M8 15c0 2.76 2.24 5 5 5h1v-2h-1c-1.66 0-3-1.34-3-3v-1H8v1z" />
    </svg>
  );
}

// --- Data Types ---
interface AuctionCar {
  id: number;
  name: string;
  mileage: string;
  location: string;
  currentPrice: number;
  minBid: number;
  timeLeft: string;
  status: 'ending_soon' | 'upcoming' | 'active';
  image: string;
}

const ACTIVE_CARS: AuctionCar[] = [
  { id: 1, name: 'تيوتا كامري 2015', mileage: '141,156 كم', location: 'الرياض', currentPrice: 27500, minBid: 500, timeLeft: '01:23:40:03', status: 'ending_soon', image: CAR_IMG_SUV },
  { id: 2, name: 'هيونداي سوناتا 2018', mileage: '98,000 كم', location: 'جدة', currentPrice: 35000, minBid: 500, timeLeft: '02:15:10:45', status: 'active', image: CAR_IMG_SUV },
  { id: 3, name: 'كيا سبورتاج 2020', mileage: '55,200 كم', location: 'الدمام', currentPrice: 52000, minBid: 500, timeLeft: '03:05:22:18', status: 'active', image: CAR_IMG_SEDAN },
  { id: 4, name: 'نيسان التيما 2019', mileage: '72,400 كم', location: 'الرياض', currentPrice: 42000, minBid: 500, timeLeft: '00:45:12:33', status: 'ending_soon', image: CAR_IMG_SEDAN },
  { id: 5, name: 'تيوتا راف 4 2021', mileage: '38,600 كم', location: 'مكة', currentPrice: 68000, minBid: 500, timeLeft: '04:10:05:50', status: 'active', image: CAR_IMG_SUV },
  { id: 6, name: 'هوندا أكورد 2017', mileage: '110,000 كم', location: 'الرياض', currentPrice: 29500, minBid: 500, timeLeft: '01:55:30:12', status: 'ending_soon', image: CAR_IMG_SEDAN },
  { id: 7, name: 'مازدا سيكس 2019', mileage: '63,000 كم', location: 'الرياض', currentPrice: 38000, minBid: 500, timeLeft: '02:40:08:22', status: 'active', image: CAR_IMG_SUV },
  { id: 8, name: 'شيفروليه كابريس 2016', mileage: '135,000 كم', location: 'جدة', currentPrice: 31000, minBid: 500, timeLeft: '01:10:55:40', status: 'ending_soon', image: CAR_IMG_SEDAN },
];

const UPCOMING_CARS: AuctionCar[] = [
  { id: 9, name: 'تيوتا كامري 2015', mileage: '141,156 كم', location: 'الرياض', currentPrice: 27500, minBid: 500, timeLeft: '04:33:12:01', status: 'upcoming', image: CAR_IMG_SEDAN },
  { id: 10, name: 'هيونداي توسان 2022', mileage: '22,000 كم', location: 'جدة', currentPrice: 75000, minBid: 500, timeLeft: '04:33:12:01', status: 'upcoming', image: CAR_IMG_SEDAN },
];

// --- Sub-components ---
function AuctionCard({ car }: { car: AuctionCar }) {
  const isEndingSoon = car.status === 'ending_soon';
  const isUpcoming = car.status === 'upcoming';

  return (
    <div className="auction-card">
      <div className="auction-card__image-wrap">
        <img src={car.image} alt={car.name} className="auction-card__image" />

        {/* Status badge — physical LEFT (visual end in RTL) */}
        {isEndingSoon && (
          <div className="auction-card__badge auction-card__badge--ending">
            <IconFire />
            <span>قارب ينتهي</span>
          </div>
        )}
        {isUpcoming && (
          <div className="auction-card__badge auction-card__badge--upcoming">
            <IconClock color="#3c56d4" />
            <span>قريبًا سيتم طرحه</span>
          </div>
        )}

        {/* Timer — physical RIGHT (visual start in RTL) */}
        {!isUpcoming && (
          <div className="auction-card__timer">
            <span>{car.timeLeft}</span>
            <IconClock />
          </div>
        )}

        {/* Favorite — physical LEFT */}
        <button className="auction-card__favorite" aria-label="أضف للمفضلة">
          <IconHeart />
        </button>
      </div>

      <div className="auction-card__body">
        <h3 className="auction-card__name">{car.name}</h3>

        {/* In RTL flex, first item → visual RIGHT, second → visual LEFT */}
        <div className="auction-card__row">
          <div className="auction-card__cell-label">
            <IconOdometer />
            <span>الممشى</span>
          </div>
          <span className="auction-card__cell-value">{car.mileage}</span>
        </div>
        <div className="auction-card__row">
          <div className="auction-card__cell-label">
            <IconLocation />
            <span>الموقع</span>
          </div>
          <span className="auction-card__cell-value">{car.location}</span>
        </div>

        <hr className="auction-card__divider" />

        {/* In RTL flex: first → visual RIGHT (current price), second → visual LEFT (min bid) */}
        <div className="auction-card__prices">
          <div className="auction-card__price-block auction-card__price-block--right">
            <p className="auction-card__price-label">السعر الحالي</p>
            <div className="auction-card__price-row">
              <span className="riyal-sign riyal-sign--green">﷼</span>
              <span className="auction-card__price-amount auction-card__price-amount--green">{car.currentPrice.toLocaleString('en-US')}</span>
            </div>
          </div>
          <div className="auction-card__price-block">
            <p className="auction-card__price-label">الحد الأدنى للمزايدة</p>
            <div className="auction-card__price-row">
              <span className="riyal-sign">﷼</span>
              <span className="auction-card__price-amount">{car.minBid.toLocaleString('en-US')}</span>
            </div>
          </div>
        </div>

        <div className="auction-card__tax">
          <IconCheck />
          <span>السعر يشمل الضريبة المضافة</span>
        </div>

        <div className="auction-card__tags-row">
          <div className="auction-card__tag">
            <span>معطلة</span>
            <IconCarCrash />
          </div>
          <div className="auction-card__tag">
            <span>مفحوصة</span>
            <IconVerified />
          </div>
        </div>

        <hr className="auction-card__divider" />

        <button className="auction-card__cta">تفاصيل السيارة</button>
      </div>
    </div>
  );
}

function InspectionBanner({ text, icon }: { text: string; icon: 'verified' | 'wrench' }) {
  return (
    <div className="inspection-banner">
      <div className="inspection-banner__icon">
        {icon === 'verified' ? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#00b362">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#484848">
            <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
          </svg>
        )}
      </div>
      <span className="inspection-banner__text">{text}</span>
    </div>
  );
}

// --- Main Page ---
export default function AuctionPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
    if (carouselRef.current) {
      const slideWidth = 349; // card width + gap
      carouselRef.current.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
    }
  };

  const firstGroup = ACTIVE_CARS.slice(0, 2);
  const secondGroup = ACTIVE_CARS.slice(2, 4);
  const thirdGroup = ACTIVE_CARS.slice(4, 6);
  const fourthGroup = ACTIVE_CARS.slice(6, 8);

  return (
    <div className="auction-page" dir="rtl">
      {/* ── Header ── */}
      <header className="auction-header">
        <button className="auction-header__account" aria-label="الحساب">
          <IconAccount />
        </button>
        <div className="auction-header__logo">
          <img src={SYARAH_LOGO} alt="" className="auction-header__logo-img" />
          <span className="auction-header__logo-text">مزاد</span>
        </div>
      </header>

      <main className="auction-main">
        {/* ── Hero Carousel ── */}
        <section className="hero-section">
          <div
            className="hero-carousel"
            ref={carouselRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              const idx = Math.round(el.scrollLeft / 349);
              setActiveSlide(idx);
            }}
          >
            {/* Slide 1: Join the auction */}
            <div className="hero-slide hero-slide--light">
              <div className="hero-slide__content">
                <p className="hero-slide__title">
                  شارك في <strong>المزاد</strong>.اشتري سيارتك الجاية <strong>بالسعر اللي يناسبك</strong>.
                </p>
                <div className="hero-slide__cars">
                  <img src={HERO_CAR_SEDAN} alt="" className="hero-slide__car hero-slide__car--front" />
                  <img src={HERO_CAR_SUV} alt="" className="hero-slide__car hero-slide__car--back" />
                </div>
              </div>
            </div>

            {/* Slide 2: Simple deposit */}
            <div className="hero-slide hero-slide--purple">
              <div className="hero-slide__content">
                <p className="hero-slide__title-bold">العربون بسيط، وتقدر تسترجعه.</p>
                <p className="hero-slide__subtitle">ادفع مرة واحدة وابدأ المزايدة، واسترجع العربون وقت ما تحب.</p>
              </div>
              <div className="hero-slide__check-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="#00b362">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>
            </div>

            {/* Slide 3: Below market price */}
            <div className="hero-slide hero-slide--dark">
              <div className="hero-slide__content hero-slide__content--white">
                <p className="hero-slide__title-bold">اشترِ سيارتك بسعر أقل من السوق.</p>
                <p className="hero-slide__subtitle">بعض السيارات تنباع بأسعار ما تتفوت.</p>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="hero-dots">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                className={`hero-dot${activeSlide === i ? ' hero-dot--active' : ''}`}
                onClick={() => goToSlide(i)}
                aria-label={`الشريحة ${i + 1}`}
              />
            ))}
          </div>

          <button className="hero-cta">ابدأ المزايدة</button>
        </section>

        {/* ── Browse Section ── */}
        <section className="browse-section">
          <h2 className="browse-section__title">ابدأ التصفّح</h2>

          <div className="filter-bar">
            <button className="filter-bar__go" aria-label="بحث">
              <IconArrowLeft />
            </button>
            <div className="filter-bar__fields">
              <div className="filter-bar__field">
                <IconChevronDown />
                <span>السنة</span>
              </div>
              <div className="filter-bar__sep" />
              <div className="filter-bar__field">
                <IconChevronDown />
                <span>الموديل</span>
              </div>
              <div className="filter-bar__sep" />
              <div className="filter-bar__field">
                <IconChevronDown />
                <span>الماركة</span>
              </div>
            </div>
          </div>

          <div className="filter-tags">
            <button className="filter-tags__reset">إعادة تعيين</button>
            <div className="filter-tag">لم تتعرض لحوادث</div>
            <div className="filter-tag">مصدومة</div>
          </div>
        </section>

        {/* ── Listings ── */}
        <section className="listings-section">
          {firstGroup.map((car) => <AuctionCard key={car.id} car={car} />)}

          <InspectionBanner text="كل السيارات مفحوصة قبل عرضها" icon="verified" />

          {secondGroup.map((car) => <AuctionCard key={car.id} car={car} />)}

          <InspectionBanner text="تبغى تتأكد؟ عاينها بنفسك عندنا بالموقع" icon="wrench" />

          {thirdGroup.map((car) => <AuctionCard key={car.id} car={car} />)}
        </section>

        {/* ── Community Section ── */}
        <section className="community-section">
          <div className="community-section__text">
            <h2 className="community-section__title">
              كن جزءًا من<br />مجتمع مزاد
            </h2>
            <p className="community-section__subtitle">
              كن أول من يعرف عن السيارات الجديدة والمزايدات والعروض الحصرية.
            </p>
            <button className="community-section__btn">انضم للمجموعة</button>
          </div>
          <div className="community-section__visual">
            <img src={WHATSAPP_BG} alt="" className="community-section__bg-wave" />
            <img src={WHATSAPP_ICON} alt="WhatsApp" className="community-section__whatsapp" />
            <img src={CAR_IMG_SEDAN} alt="" className="community-section__car" />
          </div>
        </section>

        {/* ── More Listings ── */}
        <section className="listings-section">
          {fourthGroup.map((car) => <AuctionCard key={car.id} car={car} />)}
        </section>

        {/* ── Upcoming Auctions ── */}
        <section className="upcoming-section">
          <div className="upcoming-section__header">
            <h2 className="upcoming-section__title">المزادات القادمة</h2>
            <p className="upcoming-section__countdown">
              يبدأ خلال: <strong>04:33:12:01</strong>
            </p>
          </div>

          <div className="upcoming-section__carousel">
            {UPCOMING_CARS.map((car) => <AuctionCard key={car.id} car={car} />)}
          </div>

          <button className="upcoming-section__btn">عرض الكل</button>
        </section>
      </main>

      {/* ── Bottom Nav ── */}
      <nav className="bottom-nav" dir="rtl">
        <div className="bottom-nav__item bottom-nav__item--active">
          <IconHome active />
          <span>الرئيسية</span>
        </div>
        <div className="bottom-nav__item">
          <IconGavel />
          <span>مزايداتي</span>
        </div>
        <div className="bottom-nav__item">
          <IconFavoriteNav />
          <span>المفضلة</span>
        </div>
        <div className="bottom-nav__item">
          <IconHeadset />
          <span>الدعم</span>
        </div>
      </nav>
    </div>
  );
}

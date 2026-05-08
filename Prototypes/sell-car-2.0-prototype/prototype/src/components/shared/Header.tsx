import { Link } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext';
import { useAccount } from '../../contexts/AccountContext';
import './Header.css';

export default function Header() {
  const { t, toggleLang, lang } = useLang();
  const { hasActiveOrder } = useAccount();

  return (
    <header className="header">
      <div className="header-inner container">
        <Link to="/" className="header-logo">
          <div className="logo-icon">S</div>
          <span className="logo-text">{t('سيارة', 'Syarah')}</span>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            {t('بيع سيارتك', 'Sell Your Car')}
          </Link>
          <Link to="/car/123" className="nav-link">
            {t('تصفح السيارات', 'Browse Cars')}
          </Link>
          <Link to="/account" className="nav-link nav-link--account">
            {t('حسابي', 'My Account')}
            {hasActiveOrder && <span className="nav-badge" />}
          </Link>
        </nav>
        <div className="header-actions">
          <Link to="/account" className="account-btn" title={t('حسابي', 'My Account')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {hasActiveOrder && <span className="nav-badge" />}
          </Link>
          <button className="lang-toggle" onClick={toggleLang}>
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
        </div>
      </div>
    </header>
  );
}

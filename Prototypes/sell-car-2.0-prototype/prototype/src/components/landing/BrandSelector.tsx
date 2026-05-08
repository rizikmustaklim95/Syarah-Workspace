import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext';
import { MOCK_BRANDS } from '../../data/mockData';
import './BrandSelector.css';

export default function BrandSelector() {
  const { t } = useLang();
  const navigate = useNavigate();

  const handleBrandClick = (brandId: number) => {
    navigate(`/wizard?brand=${brandId}`);
  };

  return (
    <section className="brand-selector">
      <div className="container">
        <h2 className="brand-selector-title">
          {t('ابدأ الآن — اختر ماركة سيارتك', 'Start Now — Select Your Car Brand')}
        </h2>
        <div className="brand-selector-grid">
          {MOCK_BRANDS.map(brand => (
            <button
              key={brand.id}
              className="brand-card"
              onClick={() => handleBrandClick(brand.id)}
            >
              <img
                className="brand-card-logo"
                src={brand.logo}
                alt={brand.name_en}
                loading="lazy"
              />
              <span className="brand-card-name">
                {t(brand.name, brand.name_en)}
              </span>
            </button>
          ))}
        </div>
        <div className="brand-selector-manual">
          <Link to="/wizard" className="brand-selector-manual-link">
            {t('أو أدخل تفاصيل سيارتك يدوياً', 'Or enter your car details manually')}
          </Link>
        </div>
      </div>
    </section>
  );
}

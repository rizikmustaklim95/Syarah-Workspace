import { useState } from 'react';
import { useWizard } from '../../contexts/WizardContext';
import { useLang } from '../../contexts/LanguageContext';
import { INSPECTION_LOCATIONS, CITIES } from '../../data/mockData';
import Button from '../shared/Button';
import './InspectionLocationStep.css';

export default function InspectionLocationStep() {
  const { data, updateData, nextStep, prevStep } = useWizard();
  const { t, lang } = useLang();

  const [selectedCity, setSelectedCity] = useState<string>(
    data.city
      ? (lang === 'ar' ? data.city.name : data.city.name_en)
      : ''
  );
  const [selectedLocationId, setSelectedLocationId] = useState<number | null>(
    data.inspectionLocationId || null
  );
  const [inspectionAtHome, setInspectionAtHome] = useState<boolean>(data.inspectionAtHome || false);
  const [homeAddress, setHomeAddress] = useState<string>(data.homeAddress || '');

  const filteredLocations = INSPECTION_LOCATIONS.filter((loc) =>
    lang === 'ar' ? loc.city === selectedCity : loc.city_en === selectedCity
  );

  const canContinue = inspectionAtHome ? homeAddress.trim().length > 0 : selectedLocationId !== null;

  function handleCitySelect(cityName: string) {
    setSelectedCity(cityName);
    setSelectedLocationId(null);
  }

  function handleLocationSelect(locationId: number) {
    setSelectedLocationId(locationId);
    setInspectionAtHome(false);
  }

  function handleHomeInspectionSelect() {
    setInspectionAtHome(true);
    setSelectedLocationId(null);
  }

  function handleContinue() {
    if (!canContinue) return;
    updateData({
      inspectionLocationId: selectedLocationId,
      inspectionAtHome,
      homeAddress: inspectionAtHome ? homeAddress.trim() : '',
    });
    nextStep();
  }

  return (
    <div className="inspection-location-step">
      <h2 className="step-title">
        {t('موقع الفحص', 'Inspection Location')}
      </h2>
      <p className="step-subtitle">
        {t('اختر أقرب فرع لك لفحص سيارتك', 'Select the nearest branch for your car inspection')}
      </p>

      {/* City Selection */}
      <div className="section">
        <label className="section-label">
          {t('المدينة', 'City')}
        </label>
        <div className="city-grid">
          {CITIES.map((city) => {
            const cityLabel = lang === 'ar' ? city.name : city.name_en;
            return (
              <button
                key={city.id}
                className={`city-btn ${selectedCity === cityLabel ? 'city-btn--active' : ''}`}
                onClick={() => handleCitySelect(cityLabel)}
              >
                {cityLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location Cards */}
      {selectedCity && (
        <div className="section section--animate">
          <label className="section-label">
            {t('الفروع المتاحة', 'Available Branches')}
          </label>

          {filteredLocations.length === 0 ? (
            <div className="location-empty">
              <span className="location-empty__icon">&#128204;</span>
              <p className="location-empty__text">
                {t('لا توجد فروع متاحة في هذه المدينة', 'No branches available in this city')}
              </p>
            </div>
          ) : (
            <div className="location-list">
              {filteredLocations.map((loc) => (
                <button
                  key={loc.id}
                  className={`location-card ${selectedLocationId === loc.id ? 'location-card--active' : ''}`}
                  onClick={() => handleLocationSelect(loc.id)}
                >
                  <div className="location-card__icon-wrapper">
                    <span className="location-card__icon">&#127970;</span>
                  </div>
                  <div className="location-card__info">
                    <span className="location-card__name">
                      {lang === 'ar' ? loc.name : loc.name_en}
                    </span>
                    <span className="location-card__address">
                      {lang === 'ar' ? loc.address : loc.address_en}
                    </span>
                  </div>
                  {selectedLocationId === loc.id && (
                    <span className="location-card__check">&#10003;</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Home Inspection Option */}
          <button
            className={`home-inspection-card ${inspectionAtHome ? 'home-inspection-card--active' : ''}`}
            onClick={handleHomeInspectionSelect}
          >
            <div className="home-inspection-card__icon-wrapper">
              <span className="home-inspection-card__icon">&#127968;</span>
            </div>
            <div className="home-inspection-card__info">
              <span className="home-inspection-card__name">
                {t('الفحص في موقعك', 'Inspection at Your Location')}
              </span>
              <span className="home-inspection-card__subtitle">
                {t('سيأتي فريقنا لفحص سيارتك في المكان الذي تختاره', 'Our team will come to inspect your car at your preferred location')}
              </span>
            </div>
            {inspectionAtHome && (
              <span className="location-card__check">&#10003;</span>
            )}
          </button>

          {inspectionAtHome && (
            <div className="home-inspection-form section--animate">
              <input
                type="text"
                className="home-inspection-input"
                placeholder={t('أدخل العنوان بالتفصيل', 'Enter detailed address')}
                value={homeAddress}
                onChange={(e) => setHomeAddress(e.target.value)}
              />
              <p className="home-inspection-fee">
                {t('رسوم إضافية 100 ر.س للفحص المنزلي', 'Additional SAR 100 fee for home inspection')}
              </p>
            </div>
          )}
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

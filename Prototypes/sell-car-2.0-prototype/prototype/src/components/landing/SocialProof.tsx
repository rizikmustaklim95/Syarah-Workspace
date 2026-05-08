import { useLang } from '../../contexts/LanguageContext';
import './SocialProof.css';

export default function SocialProof() {
  const { t } = useLang();

  const stats = [
    {
      icon: '🚗',
      value: t('+800', '800+'),
      label: t('سيارة تم شراؤها', 'Cars Purchased'),
      color: '#0D0DB5',
    },
    {
      icon: '⭐',
      value: '4.8 ★',
      label: t('تقييم العملاء', 'Customer Rating'),
      color: '#FF6B00',
    },
    {
      icon: '⏱️',
      value: t('48', '48'),
      label: t('ساعة متوسط الدفع', 'hr Average Payment'),
      color: '#10B981',
    },
  ];

  return (
    <section className="social-proof">
      <div className="container">
        <div className="social-proof-grid">
          {stats.map((stat, index) => (
            <div className="social-proof-card" key={index}>
              <div
                className="social-proof-accent-bar"
                style={{ background: stat.color }}
              />
              <span className="social-proof-icon">{stat.icon}</span>
              <span className="social-proof-value">{stat.value}</span>
              <span className="social-proof-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

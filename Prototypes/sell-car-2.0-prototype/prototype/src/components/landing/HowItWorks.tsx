import { useLang } from '../../contexts/LanguageContext';
import './HowItWorks.css';

interface HowItWorksProps {
  intent?: string;
}

export default function HowItWorks({ intent }: HowItWorksProps) {
  const { t } = useLang();

  const isTradeIn = intent === 'trade-in';

  const steps = [
    {
      icon: '📝',
      title: t('أدخل تفاصيل سيارتك', 'Enter your car details'),
      description: t('أدخل الماركة والموديل والسنة', 'Enter make, model, and year'),
    },
    {
      icon: '💰',
      title: t('احصل على تقييم فوري', 'Get instant estimate'),
      description: t('تقييم مبدئي لقيمة سيارتك', 'Initial estimate of your car value'),
    },
    {
      icon: '🔍',
      title: t('حدد موعد الفحص', 'Schedule inspection'),
      description: t('في أقرب فرع لك', 'At your nearest branch'),
    },
    isTradeIn
      ? {
          icon: '🚗',
          title: t('قُد سيارتك الجديدة', 'Drive your new car'),
          description: t('استخدم قيمة سيارتك كدفعة', 'Use your car value as payment'),
        }
      : {
          icon: '🏦',
          title: t('احصل على المبلغ', 'Get paid'),
          description: t('تحويل خلال 48 ساعة', 'Transfer within 48 hours'),
        },
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="how-it-works-title">
          {t('كيف تعمل الخدمة', 'How It Works')}
        </h2>
        <div className="how-it-works-steps">
          {steps.map((step, index) => (
            <div className="how-step-card" key={index}>
              <div className="how-step-connector" aria-hidden="true" />
              <span className="how-step-badge">{index + 1}</span>
              <span className="how-step-icon">{step.icon}</span>
              <h3 className="how-step-title">{step.title}</h3>
              <p className="how-step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

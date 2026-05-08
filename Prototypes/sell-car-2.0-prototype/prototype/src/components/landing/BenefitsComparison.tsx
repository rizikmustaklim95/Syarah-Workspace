import { useLang } from '../../contexts/LanguageContext';
import './BenefitsComparison.css';

export default function BenefitsComparison() {
  const { t } = useLang();

  const rows = [
    {
      category: t('السعر', 'Price'),
      syarah: t('سعر سوقي عادل', 'Fair market price'),
      traditional: t('تفاوض مرهق', 'Exhausting negotiation'),
    },
    {
      category: t('السرعة', 'Speed'),
      syarah: t('48 ساعة', '48 hours'),
      traditional: t('أسابيع أو أشهر', 'Weeks or months'),
    },
    {
      category: t('الأمان', 'Safety'),
      syarah: t('معاملة آمنة', 'Secure transaction'),
      traditional: t('مخاطر الاحتيال', 'Fraud risks'),
    },
    {
      category: t('الراحة', 'Convenience'),
      syarah: t('نأتي إليك', 'We come to you'),
      traditional: t('تبحث بنفسك', 'You search yourself'),
    },
    {
      category: t('الاستبدال', 'Trade-In'),
      syarah: t('طبّق القيمة على سيارتك الجديدة', 'Apply value toward your next car'),
      traditional: t('غير متاح', 'Not available'),
    },
  ];

  return (
    <section className="benefits-comparison">
      <div className="container">
        <h2 className="benefits-title">
          {t('لماذا سيارة؟', 'Why Syarah?')}
        </h2>
        <div className="benefits-table-wrapper">
          <table className="benefits-table">
            <thead>
              <tr>
                <th className="benefits-th-category" />
                <th className="benefits-th-syarah">
                  {t('سيارة', 'Syarah')}
                </th>
                <th className="benefits-th-traditional">
                  {t('الطريقة التقليدية', 'Traditional')}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'benefits-row-even' : ''}>
                  <td className="benefits-td-category">{row.category}</td>
                  <td className="benefits-td-syarah">
                    <span className="benefits-check">✅</span> {row.syarah}
                  </td>
                  <td className="benefits-td-traditional">
                    <span className="benefits-cross">❌</span> {row.traditional}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

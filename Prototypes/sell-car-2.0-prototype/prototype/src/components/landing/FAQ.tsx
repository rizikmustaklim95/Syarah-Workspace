import { useState } from 'react';
import { useLang } from '../../contexts/LanguageContext';
import { FAQ_ITEMS } from '../../data/mockData';
import './FAQ.css';

export default function FAQ() {
  const { lang, t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = FAQ_ITEMS[lang];

  const handleToggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="faq">
      <div className="container">
        <h2 className="faq-title">
          {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
        </h2>
        <div className="faq-list">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
                key={index}
              >
                <button
                  className="faq-question"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{item.q}</span>
                  <span className="faq-chevron">{isOpen ? '−' : '+'}</span>
                </button>
                <div className="faq-answer-wrapper">
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

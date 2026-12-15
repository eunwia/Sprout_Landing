import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/sproutData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">FAQ</div>
          <h2 className="section-title">Questions Inty gets asked a lot.</h2>
        </div>

        <div className="faq-layout">
          <div className="keynote-card faq-mascot-card">
            <img
              src="/assets/inty_thinking.webp"
              alt="Inty thinking"
              className="anim-float"
              style={{
                width: 128,
                height: 128,
                margin: '0 auto 14px',
                objectFit: 'contain',
              }}
            />
            <h3 style={{ margin: '0 0 8px', fontSize: 19, fontWeight: 700 }}>
              Still wondering if Sprout fits your OJT?
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 14.5,
                lineHeight: 1.55,
                color: 'var(--text-muted)',
              }}
            >
              No accounts, no subscriptions, no internet required — just you,
              Inty, and your internship goals.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="keynote-card faq-item">
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        color: 'var(--text-muted)',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

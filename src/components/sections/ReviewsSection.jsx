import React, { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Google Reviewer",
      text: "We visited many branded cake shops... but all of them said the cake would contain food Colour. Finally, we searched for a better option... The cake was absolutely delicious, had no added colours, and the presentation was a complete wow surprise for us.",
      rating: 5
    },
    {
      name: "Custom Order Client",
      text: "I ordered a customized cake from Ipsita and was thoroughly impressed! The detailing and packaging were beautifully done, the cake tasted incredibly fresh and delicious, and the pricing was reasonable.",
      rating: 5
    },
    {
      name: "Artisanal Cake Lover",
      text: "Incredible attention to detail. The delivery was flawless and the taste matched the premium look exactly. Best home baker in Bangalore!",
      rating: 5
    }
  ];

  return (
    <section id="reviews" style={{ backgroundColor: '#050505' }}>
      <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>Client Experiences</h2>
      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <div className="review-stars">
              {[...Array(r.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
            </div>
            <p className="review-text">"{r.text}"</p>
            <p className="review-author">— {r.name}</p>
          </div>
        ))}
      </div>

      <style>{`
        .review-card {
          padding: 2.5rem;
          background-color: #0a0a0a;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .review-stars {
          display: flex;
          gap: 4px;
          color: var(--accent-color);
        }
        .review-text {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-primary);
          font-style: italic;
        }
        .review-author {
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* ── Mobile: center everything ── */
        @media (max-width: 768px) {
          .review-card {
            align-items: center;
            text-align: center;
          }
          .review-stars {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export const FAQSection = () => {
  const faqs = [
    { q: "How far in advance should I order?", a: "For signature designs, we recommend at least 48 hours. For custom tier cakes, please provide 2 weeks notice." },
    { q: "Do you offer vegan or eggless options?", a: "Cake by Ipsita specializes in 100% Eggless cakes that taste exactly like traditional ones. We also cater to other dietary needs." },
    { q: "How is the cake delivered?", a: "We use careful delivery to ensure your cake arrives in pristine exhibition condition throughout Bengaluru." },
    { q: "What is your philosophy on ingredients?", a: "We use only fresh, high-quality ingredients with zero added artificial colors and reduced sweetness." }
  ];

  const [open, setOpen] = useState(0);

  return (
    <section id="faq" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="section-title" style={{ textAlign: 'center' }}>Frequent Inquiries</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '3rem' }}>
        {faqs.map((faq, i) => (
          <div key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.5rem 0',
                color: 'var(--text-primary)',
                fontSize: '1.125rem',
                fontWeight: 400,
                textAlign: 'left',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                gap: '1rem',
              }}
            >
              <span>{faq.q}</span>
              <ChevronDown size={20} style={{ 
                transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
                flexShrink: 0,
              }} />
            </button>
            <div style={{
              maxHeight: open === i ? '200px' : '0',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              opacity: open === i ? 1 : 0
            }}>
              <p style={{ paddingBottom: '1.5rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;

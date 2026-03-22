import React from 'react';
import { Leaf, Droplet, Star } from 'lucide-react';

const IngredientsSection = () => {
  const benefits = [
    {
      icon: <Leaf size={24} />,
      title: 'Ethically Sourced Cocoa',
      desc: 'Selected from the finest plantations to ensure robust flavor and environmental responsibility.'
    },
    {
      icon: <Droplet size={24} />,
      title: 'French Butter Base',
      desc: 'High-fat cultured butter provides the velvety smooth texture that defines our signature layers.'
    },
    {
      icon: <Star size={24} />,
      title: 'No Artificial Additives',
      desc: 'Zero artificial colors, flavors, or preservatives. Just pure, unadulterated ingredients.'
    }
  ];

  return (
    <section id="ingredients" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="ingredients-header">
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>Pure Ingredients</h2>
        <p className="ingredients-subtitle">
          We hide nothing. Our transparency starts from the soil and ends at your table.
        </p>
      </div>

      <div className="ingredients-grid" style={{ marginTop: '3rem' }}>
        {benefits.map((b, i) => (
          <div key={i} className="ingredient-card"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
            }}
          >
            <div className="ingredient-icon">{b.icon}</div>
            <h3 className="ingredient-title">{b.title}</h3>
            <p className="ingredient-desc">{b.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        .ingredients-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .ingredients-subtitle {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.125rem;
          line-height: 1.6;
        }
        .ingredient-card {
          padding: 3rem 2rem;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          background-color: rgba(255,255,255,0.02);
          transition: transform 0.3s ease, background 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
        }
        .ingredient-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.1);
          color: var(--accent-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ingredient-title {
          font-size: 1.25rem;
          font-weight: 600;
        }
        .ingredient-desc {
          color: var(--text-secondary);
          line-height: 1.6;
          font-weight: 300;
        }

        /* ── Mobile: center everything ── */
        @media (max-width: 768px) {
          .ingredient-card {
            align-items: center;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default IngredientsSection;

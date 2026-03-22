import React from 'react';

const AboutSection = () => {
  return (
    <section id="product" className="about-grid" style={{ alignItems: 'center' }}>

      {/* Left: Text Content */}
      <div className="about-text-col">
        <div className="award-badge">India Bake Show 2025 Winner</div>
        <h2 className="section-title">Dreams Baked<br />To Reality!</h2>
        <p className="about-para">
          Founded by <strong>Ipsita Rout</strong>, winner of the India Bake Show 2025 Bangalore (Customised Cake Artist), 
          our studio specializes in <strong>100% Eggless</strong> custom cakes and artistic theme designs.
          We believe a cake should be a multisensory experience, balancing architectural aesthetics with 
          profound natural flavor and reduced sweetness.
        </p>
        <div className="about-stats">
          <div className="stat-item">
            <h4>100%</h4>
            <p>Eggless Focus</p>
          </div>
          <div className="stat-item">
            <h4>Zero</h4>
            <p>Added Colors</p>
          </div>
          <div className="stat-item">
            <h4>Hand</h4>
            <p>Crafted Detail</p>
          </div>
        </div>
      </div>

      {/* Right: Studio Image */}
      <div style={{
        position: 'relative',
        height: '600px',
        backgroundColor: '#111',
        borderRadius: '24px',
        overflow: 'hidden',
      }}>
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=90&auto=format&fit=crop"
          alt="Cake by Ipsita — Studio Photography"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.35) 100%)',
        }} />
      </div>

      <style>{`
        .award-badge {
          display: inline-block;
          padding: 0.5rem 1.25rem;
          background: var(--accent-color);
          color: #000;
          font-weight: 700;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-radius: 4px;
          margin-bottom: 1.5rem;
        }
        .about-text-col {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .about-para {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--text-secondary);
          font-weight: 300;
        }
        .about-stats {
          display: flex;
          gap: 2rem;
          margin-top: 1rem;
        }
        .stat-item h4 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        .stat-item p {
          color: var(--text-muted);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* ── Mobile: center everything ── */
        @media (max-width: 768px) {
          .about-text-col {
            align-items: center;
            text-align: center;
          }
          .about-stats {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;

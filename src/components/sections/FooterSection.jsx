import React from 'react';

export const FinalCTASection = () => {
  return (
    <section style={{
      textAlign: 'center',
      padding: '10rem 5%',
      backgroundColor: '#050505',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h2 style={{
        fontSize: 'clamp(2.5rem, 8vw, 4rem)',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        marginBottom: '1.5rem',
        textTransform: 'uppercase',
        maxWidth: '800px',
        lineHeight: 1.1
      }}>
        Dreams Baked To Reality!
      </h2>
      <p style={{
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
        marginBottom: '3rem',
        fontWeight: 300,
        maxWidth: '500px'
      }}>
        Experience the India Bake Show 2025 winner's 100% eggless creations.
      </p>
      
      <div className="cta-buttons" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a 
          href="https://wa.me/918217034658" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            padding: '1.25rem 3rem',
            border: '1px solid var(--accent-color)',
            borderRadius: '999px',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '0.875rem',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'var(--text-primary)';
            e.target.style.color = '#000';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'var(--text-primary)';
          }}
        >
          Order on WhatsApp
        </a>
        <button style={{
          padding: '1.25rem 3rem',
          backgroundColor: 'var(--accent-color)',
          border: '1px solid var(--accent-color)',
          borderRadius: '999px',
          color: '#000',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          fontSize: '0.875rem',
          fontWeight: 600,
          transition: 'transform 0.3s ease',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          View Menu
        </button>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer id="contact" className="footer-container" style={{
      padding: '5rem 5%',
      borderTop: '1px solid var(--border-color)',
      backgroundColor: '#0a0a0a'
    }}>
      <div className="footer-grid">
        {/* Brand & Hours */}
        <div className="footer-col">
          <div className="footer-logo">
            Cake by Ipsita
          </div>
          <p className="footer-desc">
            100% Eggless baking studio in Bengaluru. <br/>
            Winner of India Bake Show 2025.
          </p>
          <div className="footer-hours">
            <strong>Operating Hours:</strong><br/>
            6:00 AM – 11:00 PM (Daily)<br/>
            <em>Delivery & Takeout Only</em>
          </div>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Explore</h4>
          <nav className="footer-nav">
            {['Product', 'Ingredients', 'Nutrition', 'Reviews', 'FAQ'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="footer-link">{item}</a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <div className="footer-contact-info">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Cake+by+Ipsita+(Home+Baker)+%2333+19th+Cross+Rd+Begur+Bengaluru" 
              target="_blank" rel="noopener noreferrer"
              className="footer-address-link"
            >
              Ground floor, Sri Sai Krupa, #33, 19th Cross Rd,<br/>
              1st Block, Vishwapriya Nagar, Begur,<br/>
              Bengaluru, Karnataka 560068
            </a>
            <div style={{ marginTop: '1.5rem' }}>
              <a href="tel:+918217034658" className="footer-phone-link">+91 82170 34658</a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div>&copy; {new Date().getFullYear()} Cake by Ipsita (Cakkyz). All rights reserved.</div>
        <div className="footer-social-links">
          <a href="https://www.instagram.com/cake_by_ipsita" target="_blank" rel="noopener noreferrer">Instagram (@cake_by_ipsita)</a>
          <a href="https://www.facebook.com/Cakkyz" target="_blank" rel="noopener noreferrer">Facebook (Cakkyz)</a>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 4rem;
          marginBottom: 4rem;
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .footer-logo {
          fontSize: 1.25rem; 
          fontWeight: 700; 
          letter-spacing: 0.1em; 
          text-transform: uppercase;
        }
        .footer-desc {
          color: var(--text-secondary); 
          fontSize: 0.9rem; 
          line-height: 1.6;
        }
        .footer-hours {
          fontSize: 0.85rem; 
          color: var(--text-muted);
        }
        .footer-heading {
          fontSize: 1rem; 
          fontWeight: 700; 
          text-transform: uppercase; 
          letter-spacing: 0.05em;
        }
        .footer-nav {
          display: flex; 
          flex-direction: column; 
          gap: 1rem;
        }
        .footer-link {
          color: var(--text-secondary); 
          fontSize: 0.875rem; 
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--text-primary); }
        
        .footer-contact-info {
          color: var(--text-secondary); 
          fontSize: 0.875rem; 
          line-height: 1.6;
        }
        .footer-address-link { color: inherit; text-decoration: none; }
        .footer-address-link:hover { color: var(--text-primary); }
        
        .footer-phone-link {
          color: var(--accent-color); 
          text-decoration: none; 
          fontWeight: 600;
        }

        .footer-bottom {
          padding-top: 2rem;
          margin-top: 4rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          color: var(--text-muted);
          fontSize: 0.875rem;
        }
        .footer-social-links {
          display: flex;
          gap: 1.5rem;
        }
        .footer-social-links a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-social-links a:hover { color: var(--text-primary); }

        /* ── Mobile: center everything ── */
        @media (max-width: 768px) {
          .footer-grid {
            text-align: center;
            justify-items: center;
          }
          .footer-col {
            align-items: center;
          }
          .footer-bottom {
            justify-content: center;
            text-align: center;
          }
          .footer-social-links {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

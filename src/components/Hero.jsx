import React from 'react';
import Navbar from './Navbar';
import { ChevronUp, ChevronDown, Instagram, Facebook, MessageCircle } from 'lucide-react';

const Hero = ({ 
  activeCake, 
  activeVariantIndex, 
  totalVariants, 
  onNextVariant, 
  onPrevVariant,
  isChangingVariant
}) => {
  
  const formattedIndex = String(activeVariantIndex + 1).padStart(2, '0');

  // Business Socials
  const socialLinks = [
    { icon: <Instagram size={20} />, href: "https://www.instagram.com/cake_by_ipsita" },
    { icon: <Facebook size={20} />, href: "https://www.facebook.com/Cakkyz" },
    { icon: <MessageCircle size={20} />, href: "https://wa.me/918217034658" },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Overlay Container */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 'var(--z-overlay)',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '88px',
        paddingLeft: '5%',
        paddingRight: '5%',
        paddingBottom: '2rem',
        boxSizing: 'border-box',
      }}>

        {/* Middle area */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>

          {/* LEFT: Text Content */}
          <div 
            className={isChangingVariant ? 'fade-out' : 'fade-in'}
            style={{
              pointerEvents: 'auto',
              maxWidth: '520px',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {/* Award Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--accent-color)',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              marginBottom: '0.5rem'
            }}>
              <span style={{ width: '20px', height: '1px', background: 'var(--accent-color)' }} />
              India Bake Show 2025 Winner
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              margin: 0,
            }}>
              {activeCake.name}
            </h1>

            <h3 style={{
              fontSize: 'clamp(0.8rem, 1.5vw, 1.1rem)',
              fontWeight: 300,
              letterSpacing: '0.25em',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              margin: 0,
            }}>
              {activeCake.subtitle}
            </h3>

            {/* CTA Buttons */}
            <div className="hero-buttons" style={{ marginTop: '1.5rem' }}>
              <a
                href="https://wa.me/918217034658"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                onMouseEnter={(e) => { e.target.style.background = 'var(--text-primary)'; e.target.style.color = '#000'; }}
                onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text-primary)'; }}
              >
                Order on WhatsApp
              </a>
              <button
                className="btn-filled"
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                View Menu
              </button>
            </div>
          </div>

          {/* RIGHT: Variant Number + PREV/NEXT controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            pointerEvents: 'auto',
            flexShrink: 0,
          }}>
            <span style={{
              fontSize: 'clamp(3.5rem, 9vw, 8rem)',
              fontWeight: 700,
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.18)',
              lineHeight: 1,
              fontFamily: 'var(--font-body)',
            }}>
              {formattedIndex}
            </span>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <button
                onClick={onPrevVariant}
                disabled={isChangingVariant}
                className="nav-control-btn"
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                <span>PREV</span>
                <ChevronUp size={18} />
              </button>

              <div style={{
                width: '1px',
                height: '50px',
                background: 'linear-gradient(to bottom, transparent, var(--border-color), transparent)',
              }} />

              <button
                onClick={onNextVariant}
                disabled={isChangingVariant}
                className="nav-control-btn"
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                <ChevronDown size={18} />
                <span>NEXT</span>
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM: Social Icons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1.5rem',
          pointerEvents: 'auto',
          flexShrink: 0,
          paddingTop: '1rem',
        }}>
          {socialLinks.map((social, idx) => (
            <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              {social.icon}
            </a>
          ))}
        </div>

      </div>

      <style>{`
        .fade-in { opacity: 1; transition: opacity 0.4s ease; }
        .fade-out { opacity: 0; transition: opacity 0.4s ease; }

        .nav-control-btn {
          display: flex; flex-direction: column; align-items: center;
          color: var(--text-secondary); transition: color 0.2s; gap: 0.3rem;
          pointer-events: auto; min-height: 44px; justify-content: center;
          background: none; border: none; cursor: pointer;
        }
        .nav-control-btn span { font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn-outline, .btn-filled {
          padding: 0.875rem 2rem; border-radius: 999px;
          text-transform: uppercase; letter-spacing: 0.1em;
          font-size: 0.875rem; font-weight: 600;
          transition: all 0.3s ease; pointer-events: auto;
          min-height: 44px; cursor: pointer;
        }
        .btn-outline { border: 1px solid var(--accent-color); color: var(--text-primary); background: transparent; }
        .btn-filled  { background: var(--accent-color); border: 1px solid var(--accent-color); color: #000; }

        @media (max-width: 768px) {
          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }
          .hero-buttons > * {
            width: 100% !important;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
};

export default Hero;

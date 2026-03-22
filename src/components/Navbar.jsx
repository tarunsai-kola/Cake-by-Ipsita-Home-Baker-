import React, { useState, useEffect } from 'react';
import { Moon, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Product',     href: '#product' },
    { name: 'Ingredients', href: '#ingredients' },
    { name: 'Nutrition',   href: '#nutrition' },
    { name: 'Reviews',     href: '#reviews' },
    { name: 'FAQ',         href: '#faq' },
    { name: 'Contact',     href: '#contact' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.25rem 5%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 'var(--z-nav)',
        background: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'all 0.3s ease',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        boxSizing: 'border-box',
      }}>

        {/* Logo — always visible */}
        <div style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          color: 'var(--text-primary)',
        }}>
          Cake by Ipsita
        </div>

        {/* Desktop nav links + dark mode — hidden via CSS below 1024px */}
        <div className="nav-desktop">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-secondary)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
            >
              {link.name}
            </a>
          ))}

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            paddingLeft: '1.5rem',
            borderLeft: '1px solid var(--border-color)',
          }}>
            <Moon size={13} />
            <span>Dark Mode</span>
          </div>
        </div>

        {/* Hamburger button — shown via CSS below 1024px */}
        <button
          className="nav-hamburger"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          style={{
            color: 'var(--text-primary)',
            background: 'none',
            border: 'none',
            padding: '0.25rem',
            cursor: 'pointer',
            lineHeight: 0,
          }}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </nav>

      {/* Mobile full-screen dropdown */}
      <div style={{
        position: 'fixed',
        top: '64px',   /* matches navbar height */
        left: 0,
        width: '100%',
        backgroundColor: 'rgba(5,5,5,0.97)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
        flexDirection: 'column',
        zIndex: 'calc(var(--z-nav) - 1)',
        maxHeight: isOpen ? '600px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.4s ease',
        /* Shown as flex only on mobile via CSS class */
        display: 'flex',
      }} className={isOpen ? 'mobile-dropdown-open' : 'mobile-dropdown-closed'}>
        <div style={{ padding: '2rem 0' }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{
                display: 'block',
                padding: '1.5rem 5%',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-secondary)',
                transition: 'color 0.2s, background 0.2s',
                textAlign: 'center',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => { e.target.style.color = 'var(--text-primary)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.background = 'transparent'; }}
            >
              {link.name}
            </a>
          ))}
          <div style={{
            padding: '2rem 5%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            fontSize: '0.8rem',
          }}>
            <Moon size={16} />
            <span>Dark Mode</span>
          </div>
        </div>
      </div>

      <style>{`
        /* ── Desktop: show links, hide hamburger ── */
        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-hamburger {
          display: none;
        }

        /* ── Below 1024px: hide links, show hamburger ── */
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;

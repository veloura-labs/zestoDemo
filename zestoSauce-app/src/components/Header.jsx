import { useState, useEffect } from 'react';

import { useRef } from 'react';
import gsap from 'gsap';

/* Renders a link with a GSAP text fill reveal on hover —
   base text with an overlay text that expands in width. */
function FillLink({ href, label, onClick }) {
  const fillRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(fillRef.current, {
      width: '100%',
      duration: 0.4,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(fillRef.current, {
      width: '0%',
      duration: 0.4,
      ease: 'power3.out'
    });
  };

  return (
    <a 
      href={href} 
      className="fill-link" 
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="fill-text-wrapper">
        <span className="fill-base">{label}</span>
        <span className="fill-overlay" ref={fillRef} aria-hidden="true">{label}</span>
      </span>
      <span className="fill-sr">{label}</span>
    </a>
  );
}

const NAV_LEFT = [
  { label: 'SHOP',      href: '#' },
  { label: 'WHOLESALE', href: '#' },
  { label: 'ABOUT',     href: '#story' },
];

const NAV_RIGHT = [
  { label: 'CONTACT',   href: '#' },
  { label: 'FAQ',       href: '#' },
  { label: 'CART (0)',  href: '#' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav">
          {/* Desktop links — left */}
          <ul className="site-nav-links left-links" role="list">
            {NAV_LEFT.map(({ label, href }) => (
              <li key={label}>
                <FillLink href={href} label={label} />
              </li>
            ))}
          </ul>

          {/* Logo — center */}
          <a href="#" className="site-logo">
            <img src="/zesto-sauce-logo.png" alt="Zesto Sauce" />
          </a>

          {/* Desktop links — right */}
          <ul className="site-nav-links right-links" role="list">
            {NAV_RIGHT.map(({ label, href }) => (
              <li key={label}>
                <FillLink href={href} label={label} />
              </li>
            ))}
          </ul>

          {/* Hamburger (mobile only) */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        {[...NAV_LEFT, ...NAV_RIGHT].map(({ label, href }) => (
          <a key={label} href={href} onClick={close} className="mobile-menu-link">
            {label}
          </a>
        ))}
      </div>
    </>
  );
}

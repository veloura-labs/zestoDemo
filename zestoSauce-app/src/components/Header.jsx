import { useState, useEffect, useRef } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

/* Desktop hover text fill reveal */
function FillLink({ href, label, onClick }) {
  const fillRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(fillRef.current, {
      width: '100%',
      duration: 0.35,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(fillRef.current, {
      width: '0%',
      duration: 0.35,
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
  { label: 'FLAVORS', href: '#products' },
  { label: 'STORY',   href: '#story' },
  { label: 'RECIPES', href: '#products' },
];

const NAV_RIGHT = [
  { label: 'WHOLESALE', href: '#contact' },
  { label: 'FAQ',       href: '#footer' },
];

const MOBILE_LINKS = [
  { label: 'ALL FLAVORS', href: '#products' },
  { label: 'THE INGREDIENTS', href: '#story' },
  { label: 'WHY ZESTO', href: '#story' },
  { label: 'WHOLESALE', href: '#contact' },
  { label: 'CONTACT US', href: '#footer' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Listen for global cart update events
  useEffect(() => {
    const handleCartAdd = () => {
      setCartCount((c) => c + 1);
    };

    window.addEventListener('zesto:add-to-cart', handleCartAdd);
    return () => {
      window.removeEventListener('zesto:add-to-cart', handleCartAdd);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav">
          {/* Desktop links — Left */}
          <ul className="site-nav-links left-links" role="list">
            {NAV_LEFT.map(({ label, href }) => (
              <li key={label}>
                <FillLink href={href} label={label} />
              </li>
            ))}
          </ul>

          {/* Logo */}
          <a href="#" className="site-logo" aria-label="Zesto Sauce Home" onClick={closeMenu}>
            <img src="/zesto-sauce-logo.png" alt="Zesto Sauce" />
          </a>

          {/* Desktop links — Right */}
          <ul className="site-nav-links right-links" role="list">
            {NAV_RIGHT.map(({ label, href }) => (
              <li key={label}>
                <FillLink href={href} label={label} />
              </li>
            ))}
            <li>
              <button 
                className="header-cart-btn"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('zesto:add-to-cart', { detail: { title: 'Order' } }));
                }}
                aria-label="View Cart"
              >
                <ShoppingBag size={15} />
                <span>CART</span>
                <span className="cart-badge">{cartCount}</span>
              </button>
            </li>
          </ul>

          {/* Mobile Header Controls (Cart + Hamburger) */}
          <div className="mobile-header-controls">
            <button 
              className="header-cart-btn"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('zesto:add-to-cart', { detail: { title: 'Order' } }));
              }}
              aria-label="View Cart"
            >
              <ShoppingBag size={15} />
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`mobile-menu${menuOpen ? ' open' : ''}`} 
        role="dialog" 
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div className="mobile-menu-links">
          {MOBILE_LINKS.map(({ label, href }) => (
            <a 
              key={label} 
              href={href} 
              onClick={closeMenu} 
              className="mobile-menu-link"
            >
              <span>{label}</span>
              <span className="arrow">→</span>
            </a>
          ))}
        </div>

        <div className="mobile-menu-footer">
          <a 
            href="#products" 
            onClick={closeMenu}
            className="btn btn-primary mobile-menu-cta"
          >
            <span>SHOP ALL SAUCES</span>
            <ArrowRight size={18} />
          </a>

          <div className="mobile-menu-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <span>•</span>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
            <span>•</span>
            <a href="#story" onClick={closeMenu}>Small Batch</a>
          </div>
        </div>
      </div>
    </>
  );
}

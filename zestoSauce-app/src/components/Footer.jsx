import { useState } from 'react';
import { Send, Check } from 'lucide-react';

const SHOP_LINKS = [
  { label: 'Pineapple Sriracha', href: '#products' },
  { label: 'Habanero Garlic', href: '#products' },
  { label: 'Mango Habanero', href: '#products' },
  { label: 'Trio Variety Pack', href: '#products' },
];

const BRAND_LINKS = [
  { label: 'The Ingredient Story', href: '#story' },
  { label: 'Small Batch Process', href: '#story' },
  { label: 'Wholesale Inquiries', href: '#contact' },
];

const SUPPORT_LINKS = [
  { label: 'Shipping & Returns', href: '#footer' },
  { label: 'FAQ', href: '#footer' },
  { label: 'Contact Us', href: '#footer' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand & Newsletter Section */}
          <div className="footer-brand">
            <div className="footer-headline">
              PUT SOME RESPECT ON YOUR PLATE.
            </div>
            <p className="footer-sub">
              Join the VIP Sauce Club for secret batch drops, recipes, and 15% off your first order.
            </p>

            <form onSubmit={handleSubmit} className="footer-newsletter-form">
              {subscribed ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#F15726', fontWeight: 700, fontSize: 14 }}>
                  <Check size={18} />
                  <span>You&apos;re on the VIP list! 🔥</span>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="footer-input"
                    aria-label="Email address for newsletter"
                  />
                  <button type="submit" className="footer-newsletter-btn" aria-label="Subscribe to newsletter">
                    <Send size={15} />
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Links Columns */}
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Flavors</h4>
              {SHOP_LINKS.map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </div>

            <div className="footer-col">
              <h4>About</h4>
              {BRAND_LINKS.map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </div>

            <div className="footer-col">
              <h4>Help</h4>
              {SUPPORT_LINKS.map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <span>© 2026 Zesto Sauce Co. All rights reserved.</span>
          <span>Made small batch. Talks big. Built without compromises.</span>
        </div>
      </div>
    </footer>
  );
}

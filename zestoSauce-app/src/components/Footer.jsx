const SHOP_LINKS = ['All flavors', 'Bundles', 'Gift sets'];
const BRAND_LINKS = [
  { label: 'Ingredients', href: '#story' },
  { label: 'Our story', href: '#' },
  { label: 'Reviews', href: '#' },
];
const SUPPORT_LINKS = ['Shipping', 'Contact', 'FAQ'];

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-headline">Put some respect on your ribs.</div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Shop</h4>
              {SHOP_LINKS.map((l) => (
                <a key={l} href={l === 'All flavors' ? '#flavors' : '#'}>{l}</a>
              ))}
            </div>
            <div className="footer-col">
              <h4>Brand</h4>
              {BRAND_LINKS.map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              {SUPPORT_LINKS.map((l) => (
                <a key={l} href="#">{l}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Zesto Sauce. All rights reserved.</span>
          <span>Made small batch. Talks big.</span>
        </div>
      </div>
    </footer>
  );
}

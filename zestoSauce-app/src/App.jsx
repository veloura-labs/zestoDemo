import { useState, useEffect } from 'react';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductCarousel from './components/ProductCarousel';
import IngredientStory from './components/IngredientStory';
import Footer from './components/Footer';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleAdd = (e) => {
      const title = e.detail?.product?.title || 'Bottle';
      setToastMessage(`Added ${title} to Cart 🔥`);
      setShowToast(true);

      const t = setTimeout(() => {
        setShowToast(false);
      }, 2600);

      return () => clearTimeout(t);
    };

    window.addEventListener('zesto:add-to-cart', handleAdd);
    return () => window.removeEventListener('zesto:add-to-cart', handleAdd);
  }, []);

  return (
    <>
      {/* Grain texture overlay */}
      <div className="grain" aria-hidden="true" />

      <Header />

      <main>
        <Hero />
        <Marquee />
        <ProductCarousel />
        <IngredientStory />
      </main>

      <Footer />

      {/* Cart Interactive Toast */}
      <div className={`toast-container${showToast ? ' show' : ''}`} role="status" aria-live="polite">
        <div className="toast-box">
          <span className="toast-icon">🌶️</span>
          <span>{toastMessage}</span>
        </div>
      </div>
    </>
  );
}

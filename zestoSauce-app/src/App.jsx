import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCarousel from './components/ProductCarousel';
import IngredientStory from './components/IngredientStory';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Grain texture overlay */}
      <div className="grain" aria-hidden="true" />

      <Header />

      <main>
        <Hero />
        <ProductCarousel />
        <IngredientStory />
      </main>

      <Footer />
    </>
  );
}

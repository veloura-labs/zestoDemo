import { ChevronDown, Flame, Sparkles, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero container">
      <div className="hero-content">
        {/* Highlight Badges */}
        <div className="hero-badges-row">
          <div className="hero-badge-pill">
            <Flame size={12} color="#F15726" />
            <span>100% Real Chiles</span>
          </div>
          <div className="hero-badge-pill">
            <Sparkles size={12} color="#BE8D3F" />
            <span>Small Batch Craft</span>
          </div>
          <div className="hero-badge-pill">
            <ShieldCheck size={12} color="#BE8D3F" />
            <span>Zero Seed Oils</span>
          </div>
        </div>

        {/* Main Punchy Heading */}
        <h1 className="hero-heading">
          <span className="hero-outline">THE SAUCE THAT</span><br />
          <span className="hero-solid">MAKES EVERY BOTTLE</span><br />
          <span className="hero-solid">LOOK BASIC</span>
        </h1>

        <p className="hero-subtitle">
          Small-batch fermented hot sauces crafted with real fruit, roasted garlic, and fiery chiles. No fillers, no high-fructose corn syrup, zero apologies.
        </p>

        {/* Scroll Prompt */}
        <button 
          onClick={scrollToProducts} 
          className="hero-scroll-prompt"
          aria-label="Scroll to sauce collection"
        >
          <span>EXPLORE FLAVORS</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </section>
  );
}

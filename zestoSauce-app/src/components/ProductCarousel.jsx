import { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Marquee from './Marquee';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: '01',
    shortName: 'Pineapple Sriracha',
    title: 'CRUSHED PINEAPPLE SRIRACHA',
    image: '/zesto-sauce-hero-image.png',
    color: '#c0893a',
    heat: 'Medium Heat',
    price: '$12.00',
    size: '12.5 oz bottle',
    headline: 'Sweet. Tangy. Fiery.',
    description: 'A tropical twist on classic sriracha. Juicy crushed pineapple delivers natural sweetness that perfectly balances the bold heat of red chilies, creating a smooth, vibrant sauce with a refreshing finish. Perfect for grilled chicken, seafood, burgers, tacos, pizza, and fried snacks.',
    tags: ['Sweet', 'Tangy', 'Medium Heat']
  },
  {
    id: '02',
    shortName: 'Habanero Garlic',
    title: 'CRUSHED HABANERO GARLIC',
    image: '/zesto-sauce-hero-image-2.png',
    color: '#f05728',
    heat: 'High Heat',
    price: '$12.00',
    size: '12.5 oz bottle',
    headline: 'Rich. Smoky. Savory.',
    description: "Slow-roasted garlic adds deep, caramelized flavor to our signature sriracha, creating a bold sauce that's rich, savory, and irresistibly smooth. The perfect everyday hot sauce for burgers, steaks, pasta, sandwiches, roasted vegetables, and fries.",
    tags: ['Savory', 'Smoky', 'High Heat']
  },
  {
    id: '03',
    shortName: 'Mango Habanero',
    title: 'CRUSHED MANGO HABANERO',
    image: '/zesto-sauce1-hero-image-3.png',
    color: '#d42127',
    heat: 'Extra Fiery',
    price: '$12.00',
    size: '12.5 oz bottle',
    headline: 'Fruity. Bold. Explosive.',
    description: "Ripe mango brings tropical sweetness before the habanero kicks in with an intense burst of heat. The result is a perfectly balanced sweet-heat experience that's addictive from the first bite to the last. Ideal for wings, grilled meats, tacos, shrimp, and barbecue.",
    tags: ['Sweet', 'Fruity', 'Extra Fiery']
  }
];

function LuxuryShopButton({ onClick }) {
  const btnRef = useRef(null);
  const arrowRef = useRef(null);
  const primaryTextRef = useRef(null);
  const secondaryTextRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(btnRef.current, { y: -3, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', duration: 0.35, ease: 'power3.out' });
    gsap.to(primaryTextRef.current, { y: -30, opacity: 0, duration: 0.3, ease: 'power3.out' });
    gsap.to(secondaryTextRef.current, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' });
    gsap.to(arrowRef.current, { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out', delay: 0.1 });
  };

  const handleMouseLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, scale: 1, boxShadow: 'none', duration: 0.6, ease: 'elastic.out(1,0.4)' });
    gsap.to(primaryTextRef.current, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' });
    gsap.to(secondaryTextRef.current, { y: 30, opacity: 0, duration: 0.3, ease: 'power3.out' });
    gsap.to(arrowRef.current, { x: -15, opacity: 0, duration: 0.3, ease: 'power3.out' });
  };

  return (
    <button
      ref={btnRef}
      className="btn carousel-shop-btn"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Order this sauce"
    >
      <div className="luxury-shop-inner">
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <span ref={primaryTextRef} className="shop-text-primary">SHOP NOW — $12</span>
          <span ref={secondaryTextRef} className="shop-text-secondary">ORDER NOW</span>
        </div>
        <div className="shop-arrow" ref={arrowRef}>
          <ArrowRight size={20} color="#100B06" strokeWidth={2.5} />
        </div>
      </div>
    </button>
  );
}

export default function ProductCarousel() {
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const circleRef = useRef(null);
  const bottleRefs = useRef([]);
  const headlineRefs = useRef([]);
  const eyebrowRefs = useRef([]);
  const descRefs = useRef([]);
  const tagRefs = useRef([]);
  const counterRefs = useRef([]);
  
  const mobileBottleRef = useRef(null);
  const mobileCardRef = useRef(null);

  // Trigger Add To Cart
  const handleAddToCart = (product) => {
    window.dispatchEvent(
      new CustomEvent('zesto:add-to-cart', {
        detail: { product: product || PRODUCTS[activeMobileIdx] }
      })
    );
  };

  // Mobile Navigation Helpers
  const goToMobileSlide = (index) => {
    const nextIdx = ((index % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;
    if (nextIdx === activeMobileIdx) return;

    // Animate mobile transition
    if (mobileBottleRef.current) {
      gsap.fromTo(
        mobileBottleRef.current,
        { scale: 0.9, opacity: 0.4, y: 15 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
    if (mobileCardRef.current) {
      gsap.fromTo(
        mobileCardRef.current,
        { opacity: 0.6, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
    setActiveMobileIdx(nextIdx);
  };

  // Touch Swipe Handlers for Mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 45; // min swipe distance in px

    if (diff > threshold) {
      // Swiped Left -> Next
      goToMobileSlide(activeMobileIdx + 1);
    } else if (diff < -threshold) {
      // Swiped Right -> Prev
      goToMobileSlide(activeMobileIdx - 1);
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // Setup GSAP Responsive Timeline
  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop Media Query (>= 1024px)
    mm.add('(min-width: 1024px)', () => {
      // Initial states
      gsap.set(bottleRefs.current, { transformPerspective: 800 });
      gsap.set(bottleRefs.current.slice(1), { autoAlpha: 0, scale: 0.92, rotationY: 0 });
      gsap.set(bottleRefs.current[0], { autoAlpha: 1, scale: 1, rotationY: 0 });
      
      const otherHeadlines = headlineRefs.current.slice(1);
      const otherWords = [];
      otherHeadlines.forEach(h => {
        if (h && h.children) {
          otherWords.push(...Array.from(h.children));
        }
      });
      gsap.set(otherWords, { y: 30, opacity: 0 });
      
      gsap.set(eyebrowRefs.current.slice(1), { opacity: 0, y: 15 });
      gsap.set(eyebrowRefs.current[0], { opacity: 1, y: 0 });
      
      gsap.set(descRefs.current.slice(1), { opacity: 0, y: 20 });
      gsap.set(tagRefs.current.slice(1), { opacity: 0, y: 10, scale: 0.8 });
      gsap.set(counterRefs.current.slice(1), { opacity: 0, y: 15 });
      gsap.set(circleRef.current, { backgroundColor: PRODUCTS[0].color });

      const totalDuration = (PRODUCTS.length - 1) * 1.5 + 1.0;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${PRODUCTS.length * 160}%`,
          pin: true,
          scrub: 1.2,
        }
      });

      // Parallax depth
      tl.to(sceneRef.current, { y: -25, ease: 'none', duration: totalDuration }, 0);
      
      for (let i = 0; i < PRODUCTS.length - 1; i++) {
        const currentIdx = i;
        const nextIdx = i + 1;
        const startTime = i * 1.5 + 0.4;

        const currentBottle = bottleRefs.current[currentIdx];
        const nextBottle = bottleRefs.current[nextIdx];
        const currentHeadline = headlineRefs.current[currentIdx];
        const nextHeadline = headlineRefs.current[nextIdx];
        const currentHeadlineWords = currentHeadline ? Array.from(currentHeadline.children) : [];
        const nextHeadlineWords = nextHeadline ? Array.from(nextHeadline.children) : [];
        const currentEyebrow = eyebrowRefs.current[currentIdx];
        const nextEyebrow = eyebrowRefs.current[nextIdx];
        const currentDesc = descRefs.current[currentIdx];
        const nextDesc = descRefs.current[nextIdx];
        const currentTags = tagRefs.current[currentIdx];
        const nextTags = tagRefs.current[nextIdx];
        const currentCounter = counterRefs.current[currentIdx];
        const nextCounter = counterRefs.current[nextIdx];

        // Counter transition
        tl.to(currentCounter, { y: -15, opacity: 0, duration: 0.35, ease: 'power1.inOut' }, startTime);
        tl.to(nextCounter, { opacity: 1, y: 0, duration: 0.45, ease: 'power1.out' }, startTime + 0.35);

        // Bottle Exit
        tl.to(currentBottle, { scale: 0.82, autoAlpha: 0, duration: 0.7, ease: 'power1.inOut' }, startTime);
        
        // Background Circle Morph
        tl.to(circleRef.current, { scale: 1.2, filter: 'blur(16px)', duration: 0.35, ease: 'power1.inOut' }, startTime)
          .to(circleRef.current, { backgroundColor: PRODUCTS[nextIdx].color, duration: 0.2, ease: 'none' }, startTime + 0.35)
          .to(circleRef.current, { scale: 1, filter: 'blur(10px)', duration: 0.35, ease: 'power1.inOut' }, startTime + 0.55);

        // Eyebrow, Headline & copy exit
        tl.to(currentEyebrow, { opacity: 0, y: -15, duration: 0.35, ease: 'power1.inOut' }, startTime);
        tl.to(currentHeadlineWords, { y: -25, opacity: 0, duration: 0.35, stagger: 0.03, ease: 'power1.inOut' }, startTime);
        tl.to(currentDesc, { opacity: 0, y: -15, duration: 0.35, ease: 'power1.inOut' }, startTime);
        tl.to(currentTags, { opacity: 0, y: -8, scale: 0.85, duration: 0.35, ease: 'power1.inOut' }, startTime);

        // Enter next bottle & copy
        tl.to(nextBottle, { autoAlpha: 1, duration: 0.35, ease: 'none' }, startTime + 0.2)
          .to(nextBottle, { scale: 1, duration: 0.55, ease: 'power1.out' }, startTime + 0.35);

        tl.to(nextEyebrow, { opacity: 1, y: 0, duration: 0.45, ease: 'power1.out' }, startTime + 0.35);
        tl.to(nextHeadlineWords, { y: 0, opacity: 1, duration: 0.45, stagger: 0.03, ease: 'power1.out' }, startTime + 0.35);
        tl.to(nextDesc, { opacity: 1, y: 0, duration: 0.45, ease: 'power1.out' }, startTime + 0.45);
        tl.to(nextTags, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power1.out' }, startTime + 0.55);
      }
    });

    return () => mm.revert();
  }, []);

  const activeProduct = PRODUCTS[activeMobileIdx];

  return (
    <section className="product-carousel-section" id="products" ref={sectionRef}>
      {/* =========================================================
          DESKTOP VIEW (>= 1024px)
          ========================================================= */}
      <div className="carousel-desktop-view">
        <div className="carousel-pinned-container" style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden' }}>
          <div className="carousel-dotted-line"></div>

          <div className="carousel-container-vertical" ref={sceneRef} style={{ height: '100%' }}>
            {/* Stage Left: Circle & Bottles */}
            <div className="carousel-bottle-stage" style={{ position: 'relative', height: '100%' }}>
              <div className="carousel-counter-header" style={{ position: 'absolute', top: '48px', left: '20px', zIndex: 10 }}>
                {PRODUCTS.map((product, i) => (
                  <div 
                    key={`counter-${product.id}`} 
                    ref={el => counterRefs.current[i] = el} 
                    style={{ position: 'absolute', top: 0, left: 0, width: '180px' }}
                  >
                    PRODUCT NO. {product.id} / 03
                  </div>
                ))}
              </div>

              <div className="carousel-viewport" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%', perspective: '1200px' }}>
                <div 
                  ref={circleRef} 
                  className="carousel-circle"
                ></div>
                
                {PRODUCTS.map((product, i) => (
                  <div
                    key={`bottle-${product.id}`}
                    ref={el => bottleRefs.current[i] = el}
                    className="carousel-bottle"
                    style={{ 
                      position: 'absolute', 
                      top: 0, 
                      left: 0, 
                      zIndex: 2,
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      const img = e.currentTarget.querySelector('img');
                      if (img) gsap.to(img, { y: -16, scale: 1.04, rotation: 3, duration: 0.35, ease: "power2.out" });
                    }}
                    onMouseLeave={(e) => {
                      const img = e.currentTarget.querySelector('img');
                      if (img) gsap.to(img, { y: 0, scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" });
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Info Right: Staggered text & Luxury Shop CTA */}
            <div className="carousel-info-block" style={{ position: 'relative' }}>
              {PRODUCTS.map((product, i) => (
                <div key={`info-${product.id}`} className="info-layer">
                  <span 
                    ref={el => eyebrowRefs.current[i] = el} 
                    className="eyebrow" 
                    style={{ marginBottom: 12 }}
                  >
                    {product.title}
                  </span>
                  <h3 className="info-headline" ref={el => headlineRefs.current[i] = el}>
                    {product.headline.split(' ').map((word, wIdx) => (
                      <span key={wIdx} className="headline-word" style={{ display: 'inline-block', marginRight: '8px' }}>
                        {word}
                      </span>
                    ))}
                  </h3>

                  <p className="info-description" ref={el => descRefs.current[i] = el}>
                    {product.description}
                  </p>

                  <div className="info-tags" ref={el => tagRefs.current[i] = el}>
                    {product.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="flavor-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="info-cta" style={{ position: 'absolute', bottom: '-72px', left: 0, width: '100%' }}>
                <LuxuryShopButton onClick={() => handleAddToCart()} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE & TABLET VIEW (< 1024px)
          ========================================================= */}
      <div className="carousel-mobile-view">
        <Marquee />

        {/* Single Active Flavor Badge */}
        <div className="mobile-single-flavor-badge">
          <span className="single-flavor-pill">
            <span className="pill-num">0{activeMobileIdx + 1}</span>
            <span className="pill-divider">•</span>
            <span className="pill-name">{activeProduct.title}</span>
          </span>

          <div className="mobile-dot-indicators" role="tablist" aria-label="Sauce flavor selector">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-label={`Select ${p.title}`}
                aria-selected={activeMobileIdx === i}
                className={`mobile-dot${activeMobileIdx === i ? ' active' : ''}`}
                onClick={() => goToMobileSlide(i)}
              />
            ))}
          </div>
        </div>

        {/* Interactive Touch Stage */}
        <div 
          className="mobile-stage-wrapper"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Bottle + Ambient Glow Stage */}
          <div className="mobile-bottle-stage">
            <div 
              className="mobile-glow-circle" 
              style={{ backgroundColor: activeProduct.color }}
            />

            <div className="mobile-bottle-img-wrap" ref={mobileBottleRef}>
              <img 
                src={activeProduct.image} 
                alt={activeProduct.title} 
                className="mobile-bottle-img"
              />
            </div>

            {/* Prev / Next Touch Arrows */}
            <div className="mobile-carousel-arrows">
              <button 
                className="mobile-arrow-btn"
                onClick={() => goToMobileSlide(activeMobileIdx - 1)}
                aria-label="Previous Flavor"
              >
                <ChevronLeft size={22} />
              </button>
              <button 
                className="mobile-arrow-btn"
                onClick={() => goToMobileSlide(activeMobileIdx + 1)}
                aria-label="Next Flavor"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Product Details Card */}
          <div className="mobile-card-content" ref={mobileCardRef}>
            <div className="mobile-product-id">
              PRODUCT NO. {activeProduct.id} OF 03 • {activeProduct.title}
            </div>

            <h3 className="mobile-headline">
              {activeProduct.headline}
            </h3>

            <p className="mobile-description">
              {activeProduct.description}
            </p>

            <div className="mobile-tags-row">
              {activeProduct.tags.map((tag, tIdx) => (
                <span key={tIdx} className="mobile-flavor-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mobile-price-row">
              <div>
                <span className="mobile-price">{activeProduct.price}</span>
              </div>
              <div className="mobile-price-sub">
                {activeProduct.size} • FREE SHIPPING $40+
              </div>
            </div>

            <button 
              className="btn btn-primary mobile-cta-btn"
              onClick={() => handleAddToCart(activeProduct)}
            >
              <ShoppingBag size={18} />
              <span>ORDER NOW — {activeProduct.price}</span>
            </button>

            <div className="mobile-swipe-hint">
              <span>← Swipe left/right to browse →</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

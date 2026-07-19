import React, { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: '01',
    title: 'CRUSHED PINEAPPLE SRIRACHA',
    image: '/zesto-sauce-hero-image.png',
    color: '#c0893a',
    headline: 'Sweet. Tangy. Fiery.',
    description: 'A tropical twist on classic sriracha. Juicy crushed pineapple delivers natural sweetness that perfectly balances the bold heat of red chilies, creating a smooth, vibrant sauce with a refreshing finish. Perfect for grilled chicken, seafood, burgers, tacos, pizza, and fried snacks.',
    tags: ['Sweet', 'Tangy', 'Medium Heat']
  },
  {
    id: '02',
    title: 'CRUSHED HABANERO GARLIC',
    image: '/zesto-sauce-hero-image-2.png',
    color: '#f05728',
    headline: 'Rich. Smoky. Savory.',
    description: "Slow-roasted garlic adds deep, caramelized flavor to our signature sriracha, creating a bold sauce that's rich, savory, and irresistibly smooth. The perfect everyday hot sauce for burgers, steaks, pasta, sandwiches, roasted vegetables, and fries.",
    tags: ['Savory', 'Smoky', 'Medium-High Heat']
  },
  {
    id: '03',
    title: 'CRUSHED MANGO HABANERO',
    image: '/zesto-sauce1-hero-image-3.png',
    color: '#d42127',
    headline: 'Fruity. Bold. Explosive.',
    description: "Ripe mango brings tropical sweetness before the habanero kicks in with an intense burst of heat. The result is a perfectly balanced sweet-heat experience that's addictive from the first bite to the last. Ideal for wings, grilled meats, tacos, shrimp, and barbecue.",
    tags: ['Sweet', 'Fruity', 'High Heat']
  }
];

function LuxuryShopButton({ onClick }) {
  const btnRef = useRef(null);
  const arrowRef = useRef(null);
  const primaryTextRef = useRef(null);
  const secondaryTextRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(btnRef.current, { y: -5, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.15)', duration: 0.35, ease: 'power3.out' });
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
      className="btn carousel-shop-btn luxury-shop"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="luxury-shop-inner">
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <span ref={primaryTextRef} className="shop-text-primary">SHOP NOW</span>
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
  const sectionRef = useRef(null);
  const sceneRef = useRef(null);
  const circleRef = useRef(null);
  const bottleRefs = useRef([]);
  const headlineRefs = useRef([]);
  const descRefs = useRef([]);
  const tagRefs = useRef([]);
  const counterRefs = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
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
      
      gsap.set(descRefs.current.slice(1), { opacity: 0, y: 20 });
      gsap.set(tagRefs.current.slice(1), { opacity: 0, y: 10, scale: 0.8 });
      gsap.set(counterRefs.current.slice(1), { opacity: 0, y: 15 });

      gsap.set(circleRef.current, { backgroundColor: PRODUCTS[0].color });

      const totalDuration = (PRODUCTS.length - 1) * 1.5 + 1.0;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${PRODUCTS.length * 200}%`, // Longer scroll distance to account for resting
          pin: true,
          scrub: 1.5,
        }
      });

      // Scene movement (Parallax depth)
      tl.to(sceneRef.current, { y: -30, ease: "none", duration: totalDuration }, 0);
      
      for (let i = 0; i < PRODUCTS.length - 1; i++) {
        const currentIdx = i;
        const nextIdx = i + 1;
        // Introduce resting phases: 0.5s rest, 1s transition
        const startTime = i * 1.5 + 0.5;

        const currentBottle = bottleRefs.current[currentIdx];
        const nextBottle = bottleRefs.current[nextIdx];
        const currentHeadline = headlineRefs.current[currentIdx];
        const nextHeadline = headlineRefs.current[nextIdx];
        const currentHeadlineWords = currentHeadline ? Array.from(currentHeadline.children) : [];
        const nextHeadlineWords = nextHeadline ? Array.from(nextHeadline.children) : [];
        const currentDesc = descRefs.current[currentIdx];
        const nextDesc = descRefs.current[nextIdx];
        const currentTags = tagRefs.current[currentIdx];
        const nextTags = tagRefs.current[nextIdx];
        const currentCounter = counterRefs.current[currentIdx];
        const nextCounter = counterRefs.current[nextIdx];

        // Counter animation
        tl.to(currentCounter, { y: -15, opacity: 0, duration: 0.4, ease: "power1.inOut" }, startTime);
        tl.to(nextCounter, { opacity: 1, y: 0, duration: 0.5, ease: "power1.out" }, startTime + 0.4);

        // Bottle Physics (Exit current - scale out, rotation is handled by continuous spin)
        tl.to(currentBottle, { scale: 0.8, autoAlpha: 0, duration: 0.8, ease: "power1.inOut" }, startTime);
        
        // Background Circle Morph
        tl.to(circleRef.current, { scale: 1.3, filter: 'blur(8px)', duration: 0.4, ease: "power1.inOut" }, startTime)
          .to(circleRef.current, { backgroundColor: PRODUCTS[nextIdx].color, duration: 0.2, ease: "none" }, startTime + 0.4)
          .to(circleRef.current, { scale: 1, filter: 'blur(0px)', duration: 0.4, ease: "power1.inOut" }, startTime + 0.6);

        // Text Split (Headline) Exit
        tl.to(currentHeadlineWords, { y: -30, opacity: 0, duration: 0.4, stagger: 0.04, ease: "power1.inOut" }, startTime);
        tl.to(currentDesc, { opacity: 0, y: -20, duration: 0.4, ease: "power1.inOut" }, startTime);
        tl.to(currentTags, { opacity: 0, y: -10, scale: 0.8, duration: 0.4, ease: "power1.inOut" }, startTime);

        // Enter next product
        // Bottle Physics (Enter next - scale in)
        tl.to(nextBottle, { autoAlpha: 1, duration: 0.4, ease: "none" }, startTime + 0.2)
          .to(nextBottle, { scale: 1, duration: 0.6, ease: "power1.out" }, startTime + 0.4);

        // Text Split (Headline) Enter
        tl.to(nextHeadlineWords, { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: "power1.out" }, startTime + 0.4);
        tl.to(nextDesc, { opacity: 1, y: 0, duration: 0.5, ease: "power1.out" }, startTime + 0.5);
        tl.to(nextTags, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power1.out" }, startTime + 0.6);
        
        // Move bottle opposite to scene for parallax depth
        tl.to(nextBottle, { y: 20, ease: "none", duration: 1 }, startTime);
        tl.to(currentBottle, { y: 20, ease: "none", duration: 1 }, startTime - 1);
      }
    }, sectionRef);
    
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="product-carousel-section" ref={sectionRef}>
      <div className="carousel-pinned-container" style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden' }}>
        <div className="carousel-dotted-line"></div>

        <div className="carousel-container-vertical" ref={sceneRef} style={{ height: '100%' }}>
          {/* Stage left side: Circle and Bottles */}
          <div className="carousel-bottle-stage" style={{ position: 'relative', height: '100%' }}>
            <div className="carousel-counter-header" style={{ position: 'absolute', top: '40px', left: '20px', zIndex: 10 }}>
              {PRODUCTS.map((product, i) => (
                <div 
                  key={`counter-${product.id}`} 
                  ref={el => counterRefs.current[i] = el} 
                  style={{ position: 'absolute', top: 0, left: 0, width: '150px' }}
                >
                  PRODUCT NO.{product.id}
                </div>
              ))}
            </div>

            <div className="carousel-viewport" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%', perspective: '1200px', transformStyle: 'preserve-3d' }}>
              <div 
                ref={circleRef} 
                className="carousel-circle" 
                style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}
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
                    if (img) gsap.to(img, { y: -20, scale: 1.05, rotation: 5, duration: 0.4, ease: "power2.out" });
                  }}
                  onMouseLeave={(e) => {
                    const img = e.currentTarget.querySelector('img');
                    if (img) gsap.to(img, { y: 0, scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" });
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info right side: Texts overlapping */}
          <div className="carousel-info-block" style={{ position: 'relative' }}>
            {PRODUCTS.map((product, i) => (
              <div key={`info-${product.id}`} className="info-layer" style={{ position: 'absolute', top: 0, left: 0, width: '100%' }}>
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

                <div className="info-tags" ref={el => tagRefs.current[i] = el} style={{ display: 'flex' }}>
                  {product.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="flavor-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}

            <div className="info-cta" style={{ position: 'absolute', bottom: '-80px', left: 0, width: '100%' }}>
              <LuxuryShopButton onClick={() => { }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

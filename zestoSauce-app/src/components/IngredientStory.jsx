function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  );
}

const CLAIMS = [
  'No high fructose corn syrup',
  'Zero seed oils',
  'No synthetic preservatives',
  'Naturally gluten-free',
];

const INGREDIENTS = [
  {
    name: 'Red Habanero',
    desc: 'Slow fermented for deep heat',
    color: '#F15726',
    svg: (
      <svg width="60" height="60" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r="32" fill="#F15726" fillOpacity="0.18"/>
        <path d="M35 6 C46 6 55 16 53 30 C51 44 42 54 35 62 C28 54 19 44 17 30 C15 16 24 6 35 6Z" fill="#F15726" fillOpacity="0.85"/>
      </svg>
    ),
    desktopPos: { width: 160, top: 0, left: '10%' }
  },
  {
    name: 'Charred Pineapple',
    desc: 'Juicy tropical caramelization',
    color: '#F2A93B',
    svg: (
      <svg width="60" height="60" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r="32" fill="#F2A93B" fillOpacity="0.18"/>
        <path d="M18 28 Q35 12 52 28 L46 56 Q35 66 24 56 Z" fill="#F2A93B" fillOpacity="0.9"/>
        <path d="M35 4 L28 22 M35 4 L35 24 M35 4 L42 22 M35 4 L22 18 M35 4 L48 18" stroke="#6E7B3B" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </svg>
    ),
    desktopPos: { width: 160, top: 70, right: '6%' }
  },
  {
    name: 'Black Cherry',
    desc: 'Rich sweetness & tart bite',
    color: '#8C1F2C',
    svg: (
      <svg width="60" height="60" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r="32" fill="#8C1F2C" fillOpacity="0.18"/>
        <circle cx="26" cy="36" r="18" fill="#8C1F2C" fillOpacity="0.8"/>
        <circle cx="48" cy="42" r="15" fill="#8C1F2C" fillOpacity="0.8"/>
        <path d="M28 12 Q34 2 42 10" stroke="#6E7B3B" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </svg>
    ),
    desktopPos: { width: 160, bottom: 50, left: '4%' }
  },
  {
    name: 'Roasted Garlic',
    desc: 'Savory caramelized backbone',
    color: '#BE8D3F',
    svg: (
      <svg width="60" height="60" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r="32" fill="#BE8D3F" fillOpacity="0.18"/>
        <path d="M35 6 C46 6 54 16 51 30 C48 44 40 54 35 62 C30 54 22 44 19 30 C16 16 24 6 35 6Z" fill="#F5E4C7" fillOpacity="0.9"/>
        <path d="M35 6 L35 22 M25 12 L30 24 M45 12 L40 24" stroke="#BE8D3F" strokeWidth="2.4"/>
      </svg>
    ),
    desktopPos: { width: 160, bottom: -10, right: '10%' }
  }
];

export default function IngredientStory() {
  return (
    <section className="story" id="story">
      <div className="container story-grid">
        {/* Left Column: Story & Claims */}
        <div>
          <span className="eyebrow">The Label, Actually Explained</span>
          <h2 style={{ marginTop: 12 }}>
            We read the ingredients so you{' '}
            <span className="accent-word">don&apos;t have to.</span>
          </h2>
          <p className="story-copy">
            Most commercial sauces hide behind a wall of preservatives and stabilizers you can&apos;t pronounce and definitely can&apos;t picture. Zesto doesn&apos;t need the wall. It&apos;s real chiles, ripe fruit, slow-roasted garlic, pure cider vinegar, and sea salt cooked low and slow.
          </p>

          <div className="claims">
            {CLAIMS.map((c) => (
              <div className="claim" key={c}>
                <CheckIcon />
                <span>{c}</span>
              </div>
            ))}
          </div>

          <a href="#products" className="btn btn-primary" style={{ display: 'inline-flex' }}>
            <span>EXPLORE ALL 3 RECIPES</span>
          </a>
        </div>

        {/* Right Column: Visual Ingredient Showcase Cards */}
        <div className="story-art">
          {INGREDIENTS.map((item) => (
            <div 
              key={item.name}
              className="ingredient-card" 
              style={item.desktopPos}
            >
              {item.svg}
              <span className="ic-label">{item.name}</span>
              <span style={{ fontSize: '11px', color: 'rgba(245, 228, 199, 0.65)', textAlign: 'center' }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

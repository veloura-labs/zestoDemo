function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  );
}

const CLAIMS = [
  'No high fructose corn syrup',
  'No seed oils',
  'No additives, ever',
  'Gluten free',
];

export default function IngredientStory() {
  return (
    <section className="story" id="story">
      <div className="container story-grid">
        {/* Left column */}
        <div>
          <span className="eyebrow">The label, actually explained</span>
          <h2 style={{ marginTop: 14 }}>
            We read the ingredients so you{' '}
            <span className="accent-word">don&apos;t have to.</span>
          </h2>
          <p className="story-copy">
            Most sauces hide behind a wall of stuff you can&apos;t pronounce
            and definitely can&apos;t picture. Ours doesn&apos;t need the wall.
            It&apos;s chiles, fruit, garlic, vinegar, and salt, cooked down low
            and slow until it stopped needing help. If you can&apos;t explain an
            ingredient to a five-year-old, it&apos;s not going in the pot.
          </p>

          <div className="claims">
            {CLAIMS.map((c) => (
              <div className="claim" key={c}>
                <CheckIcon />
                {c}
              </div>
            ))}
          </div>

          <button className="btn btn-primary">See the full ingredient list</button>
        </div>

        {/* Right column — floating ingredient cards */}
        <div className="story-art">
          {/* Habanero */}
          <div className="ingredient-card" style={{ width: 150, top: 0, left: '10%' }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <circle cx="35" cy="35" r="32" fill="#F15726" fillOpacity="0.18"/>
              <path d="M35 6 C46 6 55 16 53 30 C51 44 42 54 35 62 C28 54 19 44 17 30 C15 16 24 6 35 6Z" fill="#F15726" fillOpacity="0.7"/>
            </svg>
            <span className="ic-label">Habanero</span>
          </div>

          {/* Pineapple */}
          <div className="ingredient-card" style={{ width: 150, top: 70, right: '6%' }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <path d="M18 28 Q35 12 52 28 L46 56 Q35 66 24 56 Z" fill="#F2A93B" fillOpacity="0.8"/>
              <path d="M35 4 L28 22 M35 4 L35 24 M35 4 L42 22 M35 4 L22 18 M35 4 L48 18" stroke="#6E7B3B" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
            <span className="ic-label">Pineapple</span>
          </div>

          {/* Cherry */}
          <div className="ingredient-card" style={{ width: 150, bottom: 60, left: '2%' }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <circle cx="26" cy="36" r="20" fill="#8C1F2C" fillOpacity="0.55"/>
              <circle cx="48" cy="42" r="16" fill="#8C1F2C" fillOpacity="0.55"/>
              <path d="M28 12 Q34 2 42 10" stroke="#6E7B3B" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
            <span className="ic-label">Cherry</span>
          </div>

          {/* Garlic */}
          <div className="ingredient-card" style={{ width: 150, bottom: -10, right: '12%' }}>
            <svg width="70" height="70" viewBox="0 0 70 70">
              <path d="M35 6 C46 6 54 16 51 30 C48 44 40 54 35 62 C30 54 22 44 19 30 C16 16 24 6 35 6Z" fill="#F5E4C7" fillOpacity="0.85"/>
              <path d="M35 6 L35 22 M25 12 L30 24 M45 12 L40 24" stroke="#BE8D3F" strokeWidth="2.4"/>
            </svg>
            <span className="ic-label">Garlic</span>
          </div>
        </div>
      </div>
    </section>
  );
}

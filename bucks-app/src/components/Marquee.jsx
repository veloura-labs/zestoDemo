export default function Marquee() {
  const items = [
    'Small Batch', 'No HFCS', 'No Seed Oils',
    'Gluten Free', 'Handcrafted', 'Zero Apologies',
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {/* duplicated for seamless loop */}
        {[...items, ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}

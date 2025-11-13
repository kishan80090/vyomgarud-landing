import './Highlights.css';

const highlights = [
  { title: "High Precision", desc: "Engineered for accurate and stable flight control." },
  { title: "Autonomous Systems", desc: "AI-driven autonomy for mission reliability." },
  { title: "Defense Ready", desc: "Built for rugged terrains and military applications." },
];

export default function Highlights() {
  return (
    <section id="highlights" className="highlights-section">
      <h2 className="highlights-title">Why VyomGarud</h2>
      <div className="highlights-grid">
        {highlights.map((item, index) => (
          <div key={index} className="highlight-card">
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

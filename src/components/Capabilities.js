import './Capabilities.css';

const products = [
  {
    title: "Tactical UAVs",
    desc: "Lightweight, long-range drones designed for reconnaissance and field operations.",
  },
  {
    title: "AI Navigation Systems",
    desc: "Autonomous flight powered by deep learning and real-time obstacle detection.",
  },
  {
    title: "Defense Solutions",
    desc: "Rugged, military-grade drone platforms with encrypted communications.",
  },
  {
    title: "Custom Engineering",
    desc: "Tailor-made UAV systems for enterprise, defense, and research sectors.",
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="capabilities-section">
      <h2 className="capabilities-title">Capabilities</h2>
      <div className="capabilities-grid">
        {products.map((item, index) => (
          <div key={index} className="capability-card">
            <h3 className="capability-title">{item.title}</h3>
            <p className="capability-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

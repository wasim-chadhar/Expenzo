import "./Features.css";

const features = [
  {
    title: "Inventory Management",
    desc: "Track stock levels, manage products, and receive low stock alerts in real time.",
  },
  {
    title: "Order Processing",
    desc: "Create, manage, and track orders with a powerful workflow system.",
  },
  {
    title: "Courier Integration",
    desc: "Connect shipping providers and manage deliveries directly from the dashboard.",
  },
  {
    title: "Customer Management",
    desc: "Maintain detailed customer profiles and order history.",
  },
  {
    title: "Business Analytics",
    desc: "Understand sales performance and inventory movement through detailed reports.",
  },
  {
    title: "Secure Platform",
    desc: "Enterprise-level authentication and role-based access control.",
  },
];

export default function Features() {
  return (
    <section className="features">

      <h2>Everything you need to run your business</h2>

      <div className="feature-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
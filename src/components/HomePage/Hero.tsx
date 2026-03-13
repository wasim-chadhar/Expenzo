import Button from "../Buttons/Button";
import "./Hero.css";

export default function Hero() {
  return (
   <section className="hero">
  <div className="container hero-content">
    <h1>Run Your Entire Commerce Business From One Platform</h1>
    <p>
      Manage inventory, orders, shipments, customers, and marketing
      from a single powerful dashboard.
    </p>
    <div className="hero-buttons">
      <Button label="Start Free Trial" variant="primary" />
      <Button label="Book Demo" variant="secondary" />
    </div>
  </div>
</section>
  );
}
import Button from "../Buttons/Button";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <h2>Take Control of Your Business & Finances</h2>
        <p>
          Join thousands of businesses using our platform to manage expenses, 
          budgets, inventory, orders, and analytics effortlessly.
        </p>
        <Button label="Start Free Trial" variant="primary" />
      </div>
    
    </section>
  );
}
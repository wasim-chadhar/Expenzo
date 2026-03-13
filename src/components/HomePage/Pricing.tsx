import Button from "../Buttons/Button";
import "./Pricing.css";

export default function Pricing() {
  return (
    <section className="pricing">

      <h2>Simple Pricing</h2>

      <div className="pricing-grid">

        <div className="price-card">
          <h3>Starter</h3>
          <p>$19 / month</p>
          <ul>
            <li>Inventory Management</li>
            <li>Order Processing</li>
            <li>Basic Reports</li>
          </ul>
          <Button label="Choose Plan" variant="primary" />
        </div>

        <div className="price-card popular">
          <h3>Business</h3>
          <p>$49 / month</p>
          <ul>
            <li>Everything in Starter</li>
            <li>Courier Integrations</li>
            <li>Advanced Analytics</li>
          </ul>
          <Button label="Choose Plan" variant="primary" />
        </div>

        <div className="price-card">
          <h3>Enterprise</h3>
          <p>Custom</p>
          <ul>
            <li>Unlimited Users</li>
            <li>Priority Support</li>
            <li>Custom Integrations</li>
          </ul>
          <Button label="Contact Sales" variant="secondary" />
        </div>

      </div>

    </section>
  );
}
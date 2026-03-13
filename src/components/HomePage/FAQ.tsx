import "./FAQ.css";
export default function FAQ() {
  return (
    <section className="faq">

      <h2>Frequently Asked Questions</h2>

      <div className="faq-item">
        <h4>Can I try the platform before paying?</h4>
        <p>Yes, we offer a free trial so you can explore all features.</p>
      </div>

      <div className="faq-item">
        <h4>Does it support courier integrations?</h4>
        <p>Yes, you can connect courier providers and manage shipments directly.</p>
      </div>

      <div className="faq-item">
        <h4>Is my data secure?</h4>
        <p>We use enterprise-grade security with role-based access controls.</p>
      </div>

    </section>
  );
}
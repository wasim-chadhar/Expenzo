import React from "react";
import "./Pricing.css";

const pricingPlans = [
  {
    name: "Starter",
    price: "$19/month",
    features: [
      "Expense Tracking",
      "Budget Planning",
      "Single Account",
      "Basic Reports"
    ],
    cta: "/signup"
  },
  {
    name: "Professional",
    price: "$49/month",
    features: [
      "Everything in Starter",
      "Multi-Account Support",
      "Profit & Loss Insights",
      "Advanced Reports",
      "Cash Flow Management"
    ],
    cta: "/signup"
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Everything in Professional",
      "Dedicated Account Manager",
      "Custom Integrations",
      "Priority Support"
    ],
    cta: "/contact"
  }
];

export default function Pricing() {
  return (
    <div className="pricing-container">
      <h1 className="pricing-title">Choose Your Plan</h1>
      <p className="pricing-intro">
        Flexible pricing plans designed to help you manage expenses, budgets, and cash flow effectively.
      </p>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <div className="pricing-card" key={index}>
            <h2 className="plan-name">{plan.name}</h2>
            <p className="plan-price">{plan.price}</p>
            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <a href={plan.cta} className="plan-cta">
              {plan.name === "Enterprise" ? "Contact Us" : "Sign Up"}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
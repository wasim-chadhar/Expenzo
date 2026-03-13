import React from "react";
import "./Features.css";
import Button from "../../components/Buttons/Button";
import { useNavigate } from "react-router-dom";

const featuresData = [
  {
    category: "Core Platform",
    items: [
      { title: "User Management", description: "Easily manage users, roles, and permissions.", icon: "👥" },
      { title: "Inventory Control", description: "Track stock, manage products, and get alerts.", icon: "📦" },
      { title: "Order Management", description: "View orders, track status, and manage customers.", icon: "🛒" },
      { title: "Logistics & Shipping", description: "Handle shipments, couriers, and delivery confirmations.", icon: "🚚" },
      { title: "Marketing Campaigns", description: "Run campaigns, track ROAS, and optimize conversions.", icon: "📈" },
      { title: "Reports & Analytics", description: "Generate sales, inventory, and order reports.", icon: "📊" },
    ]
  },
  {
    category: "Financial Control",
    items: [
      { title: "Expense Tracking", description: "Track every expense in real-time automatically.", icon: "💰" },
      { title: "Budget Planning", description: "Set budgets and get alerts before overspending.", icon: "📊" },
      { title: "Profit & Loss Insights", description: "Analyze income vs expenses to avoid losses.", icon: "📉" },
      { title: "Cash Flow Management", description: "Visualize your cash flow and make smart decisions.", icon: "💵" },
      { title: "Multi-Account Support", description: "Manage multiple accounts in one dashboard.", icon: "🏦" },
    ]
  }
];

export default function Features() {
     const navigate = useNavigate();
  return (
    <div className="features-container">
      <h1 className="features-title">Why Choose Our Platform?</h1>
      <p className="features-intro">
        Most users fail to manage their expenses effectively, leading to losses. 
        Our platform gives you full control over your operations and finances, so 
        you can save money, plan better, and grow sustainably.
      </p>

      {featuresData.map((section, idx) => (
        <div key={idx} className="feature-section">
          <h2 className="feature-category">{section.category}</h2>
          <div className="features-grid">
            {section.items.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="features-cta">
        <h2>Ready to take control of your business and expenses?</h2>
         <Button
                  label="Get Started Now"
                  variant="secondary"
                  onClick={() => navigate("/signup")}
                />
      </div>
    </div>
  );
}
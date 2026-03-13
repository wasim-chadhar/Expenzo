import React from "react";
import "./About.css";
import Button from "../../components/Buttons/Button";

export default function About() {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Expenzo</h1>
        <p>
          Helping businesses track expenses, optimize budgets, and make smarter financial decisions.
        </p>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          At Expenzo, our mission is to empower businesses to manage their expenditures effectively,
          avoid losses, and achieve sustainable growth. We believe that smart financial management
          leads to better decision-making and stronger businesses.
        </p>
      </section>

      {/* Why Choose Us Section */}
      <section className="about-why">
        <h2>Why Choose Expenzo?</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <span className="icon">💰</span>
            <h3>Expense Tracking</h3>
            <p>Monitor every transaction in real-time and categorize automatically.</p>
          </div>
          <div className="feature-card">
            <span className="icon">📊</span>
            <h3>Insights & Analytics</h3>
            <p>Analyze profit, loss, and cash flow to avoid surprises.</p>
          </div>
          <div className="feature-card">
            <span className="icon">🏦</span>
            <h3>Multi-Account Management</h3>
            <p>Track multiple accounts seamlessly in one platform.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <h2>Start managing your business smarter today</h2>
        <Button label="Start Free Trial" variant="primary" />
      </section>
    </div>
  );
}
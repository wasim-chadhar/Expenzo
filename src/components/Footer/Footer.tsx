import React, {useState} from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import Button from "../Buttons/Button";

export default function Footer() {
    const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Add your newsletter subscription logic here
    console.log("Subscribed with:", email);
  };
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo & About */}
        <div className="footer-section">
          <h2 className="footer-logo">Expenzo</h2>
          <p className="footer-about">
            Expenzo helps you manage your expenses, budgets, and finances efficiently to grow your business without losses.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        {/* Newsletter / CTA */}
        <div className="footer-section">
        <h3>Get Updates</h3>
        <p>Subscribe to our newsletter for tips on managing expenses and boosting profits.</p>
        <form className="footer-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button
            label="Subscribe"
            variant="primary" // or "secondary" depending on style preference
            type="submit"
          />
        </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Expenzo. All rights reserved.</p>
      </div>
    </footer>
  );
}
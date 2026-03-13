import React, { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What is Expenzo and how can it help my business?",
    answer:
      "Expenzo is a SaaS platform designed to help businesses manage expenses, budgets, inventory, orders, and cash flow effectively, helping avoid losses and make smarter decisions.",
  },
  {
    question: "Do I need to install anything?",
    answer: "No installation is required. Expenzo is fully web-based and works on any modern browser.",
  },
  {
    question: "Can I track multiple accounts?",
    answer: "Yes! Our Professional and Enterprise plans allow multi-account tracking for better financial control.",
  },
  {
    question: "How secure is my data?",
    answer:
      "Your data is encrypted in transit and at rest. We follow best security practices to ensure your information is safe.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! You can start a free trial and explore all core features without providing payment information.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <p className="faq-intro">
        Find answers to the most common questions about Expenzo.
      </p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{faq.question}</span>
              <span className="faq-toggle">{activeIndex === index ? "−" : "+"}</span>
            </div>
            {activeIndex === index && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
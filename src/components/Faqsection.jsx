import React, { useState } from "react";
import "../assets/css/Faqsection.css";

function Faqsection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "How can I use this website?",
      a: "You can browse job listings, internships, admit cards, and results easily using the homepage. Use filters to find exactly what you need and click on any listing to see full details."
    },
    {
      q: "Is creating an account necessary to apply?",
      a: "No, creating an account is not required. You can directly visit the official job or exam website through the links provided in each listing."
    },
    {
      q: "Are all job and internship postings verified?",
      a: "Yes! All listings are cross-verified from official sources before being published on our website to ensure accuracy and authenticity."
    },
    {
      q: "How often is the website updated?",
      a: "The website is updated daily with the latest job alerts, exams, results, and internships."
    },
    {
      q: "Can I join WhatsApp or Telegram groups for updates?",
      a: "Yes! You can join our WhatsApp and Telegram groups using the buttons provided on the homepage."
    }
  ];

  return (
    <section className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      {faqs.map((item, index) => (
        <div
          key={index}
          className={`faq-item ${activeIndex === index ? "active" : ""}`}
          onClick={() => toggleFaq(index)}
        >
          <div className="faq-question">
            {item.q}
            <span className="faq-icon">
              {activeIndex === index ? "−" : "+"}
            </span>
          </div>

          <div className="faq-answer">
            {item.a}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Faqsection;

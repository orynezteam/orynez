"use client";

import React, { useEffect, useRef, useState } from 'react';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';

export default function ContactPage() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const toggleFaq = (idx: number) => {
    setFaqOpen(faqOpen === idx ? null : idx);
  };

  const faqs = [
    {
      q: "What is your typical project engagement model?",
      a: "We offer both dedicated team models for long-term engagements and fixed-price contracts for well-defined projects."
    },
    {
      q: "Do you provide ongoing support after deployment?",
      a: "Yes, we offer comprehensive SLA-based support and maintenance packages."
    },
    {
      q: "Can I try your SaaS products before buying?",
      a: "Absolutely. All our products offer a 14-day free trial on the Pro tier."
    }
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">Contact Us</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>Let's build something together.</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              Whether you have a project in mind or just want to explore what's possible — we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="section hero-next">
        <div className="container">
          <div className="grid-2">
            <div className="fade-up">
              <form className="card" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-control" placeholder="Jane Doe" />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" placeholder="jane@example.com" />
                </div>

                <div className="grid-2" style={{ gap: "24px", gridTemplateColumns: "1fr 1fr" }}>
                  <div className="form-group">
                    <label className="form-label">Project Type</label>
                    <select className="form-control">
                      <option>Custom Software</option>
                      <option>Product Inquiry</option>
                      <option>Consulting</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Budget Range</label>
                    <select className="form-control">
                      <option>$25k - $50k</option>
                      <option>$50k - $100k</option>
                      <option>$100k+</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-control" placeholder="Tell us about your project goals..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                  Send Message &rarr;
                </button>
              </form>
            </div>

            <div className="fade-up" style={{ transitionDelay: "100ms" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div className="card">
                  <span className="eyebrow">Email</span>
                  <h3 style={{ margin: '8px 0' }}>orynez.team@gmail.com</h3>
                  <p className="caption" style={{ textTransform: 'none' }}>We respond within 24 hours.</p>
                </div>

                <div className="card">
                  <span className="eyebrow">Office</span>
                  <h3 style={{ margin: '8px 0' }}>Chennai, India</h3>
                  <p className="caption" style={{ textTransform: 'none' }}>Remote-first, working globally.</p>
                </div>

                <div className="artwork-placeholder" style={{ height: "240px" }}>
                  <span style={{ fontSize: '24px', opacity: 0.1 }}>MAP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-offwhite">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <span className="eyebrow fade-up">FAQ</span>
            <h2 className="fade-up">Common Questions</h2>
          </div>

          <div className="faq-list fade-up" style={{ transitionDelay: "100ms" }}>
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  marginBottom: "16px",
                  padding: "24px",
                  cursor: "pointer",
                  borderColor: faqOpen === idx ? "#FECACA" : "#F3F4F6"
                }}
                onClick={() => toggleFaq(idx)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>{faq.q}</h4>
                  <span style={{ fontSize: "20px", color: "#DC2626" }}>
                    {faqOpen === idx ? '−' : '+'}
                  </span>
                </div>
                {faqOpen === idx && (
                  <p style={{ marginTop: "16px", fontSize: '15px' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

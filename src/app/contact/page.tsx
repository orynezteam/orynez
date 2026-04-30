"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [inquiryType, setInquiryType] = useState<string>('Custom Software');
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    detail: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const jobParam = searchParams.get('job');
    if (jobParam) {
      setInquiryType('Job Application');
      setSelectedJob(jobParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // [ACTION REQUIRED]: Replace this with your Google Apps Script Web App URL
    const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbykJmM6qBKLJG5CeAgROh48pbLj_Gl2-UQZ8jp3NDB7Dn9KSnIl1KTwif7f2oKSWIF_/exec';

    // Prepare detail based on inquiry type
    let detailValue = '';
    if (inquiryType === 'Product Inquiry') {
      const prodSelect = (e.target as any).elements.productSelect?.value;
      detailValue = prodSelect || 'Unifloq';
    } else if (inquiryType === 'Job Application') {
      detailValue = selectedJob || 'General Application';
    } else {
      const budgetSelect = (e.target as any).elements.budgetSelect?.value;
      detailValue = budgetSelect || '₹50,000 - ₹1,00,000';
    }

    const newLead = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      type: inquiryType,
      detail: detailValue,
      message: formData.message,
      date: new Date().toLocaleString()
    };

    // Send to Google Sheets (Main Storage)
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors', // Essential for Google Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead)
      });
      
      // Success response
      setFormData({ name: '', email: '', message: '', detail: '' });
      alert('Thank you! Your message has been sent successfully.');
      setIsSubmitting(false);
    } catch (error) {
      console.error('Google Sheets Error:', error);
      alert('There was an error sending your message. Please try again.');
      setIsSubmitting(false);
    }
  };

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
              <form className="card" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Jane Doe" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="jane@example.com" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="grid-2" style={{ gap: "24px", gridTemplateColumns: "1fr 1fr" }}>
                  <div className="form-group">
                    <label className="form-label">Inquiry Type</label>
                    <select 
                      className="form-control" 
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                    >
                      <option>Custom Software</option>
                      <option>Product Inquiry</option>
                      <option>Consulting</option>
                      <option>Job Application</option>
                    </select>
                  </div>
                  <div className="form-group">
                    {inquiryType === 'Product Inquiry' ? (
                      <>
                        <label className="form-label">Select Product</label>
                        <select className="form-control" name="productSelect">
                          <option>Unifloq</option>
                          <option>Trivon</option>
                        </select>
                      </>
                    ) : inquiryType === 'Job Application' ? (
                      <>
                        <label className="form-label">Select Position</label>
                        <select 
                          className="form-control" 
                          value={selectedJob}
                          name="jobSelect"
                          onChange={(e) => setSelectedJob(e.target.value)}
                        >
                          <option value="">Choose a position...</option>
                          <option>Senior Full Stack Engineer</option>
                          <option>UI/UX Product Designer</option>
                          <option>Backend Specialist (Node/Go)</option>
                          <option>Full Stack Developer Intern</option>
                          <option>Project Manager</option>
                        </select>
                      </>
                    ) : inquiryType === 'Consulting' ? (
                      <div style={{ visibility: 'hidden' }}>
                        <label className="form-label">Hidden</label>
                        <select className="form-control"><option>Hidden</option></select>
                      </div>
                    ) : (
                      <>
                        <label className="form-label">Budget Range</label>
                        <select className="form-control" name="budgetSelect">
                          <option>₹50,000 - ₹1,00,000</option>
                          <option>₹1,00,000 - ₹5,00,000</option>
                          <option>₹5,00,000+</option>
                        </select>
                      </>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-control" 
                    placeholder="Tell us about your project goals or application details..."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: "100%" }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message →'}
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

                <div className="card" style={{ padding: 0, overflow: 'hidden', height: "300px", border: '1px solid var(--primary-border)' }}>
                  <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    style={{ border: 0 }} 
                    src="https://maps.google.com/maps?q=W6X5%2B628%2C%20200%20Feet%20Radial%20Rd%2C%20Ganesh%20Avenue%2C%20Rose%20Avenue%2C%20Pallikaranai%2C%20Chennai%2C%20Tamil%20Nadu%20600100&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                    allowFullScreen
                  ></iframe>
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
                  borderColor: faqOpen === idx ? "#DDD6FE" : "#E5E7EB"
                }}
                onClick={() => toggleFaq(idx)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>{faq.q}</h4>
                  <span style={{ fontSize: "20px", color: "#7C3AED" }}>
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

export default function ContactPage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <ContactFormContent />
    </React.Suspense>
  );
}

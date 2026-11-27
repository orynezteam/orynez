'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';
import '../services/Services.css';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [inquiryType, setInquiryType] = useState<string>('Custom Software');
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<string>('Rivaa');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    detail: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const jobParam = searchParams.get('job');
    const typeParam = searchParams.get('type') || searchParams.get('service');
    const productParam = searchParams.get('product');
    const industryParam = searchParams.get('industry');
    const subjectParam = searchParams.get('subject');

    if (jobParam) {
      setInquiryType('Job Application');
      setSelectedJob(jobParam);
    } else if (productParam) {
      setInquiryType('Product Inquiry');
      setSelectedProduct(productParam);
    } else if (typeParam) {
      const raw = typeParam.trim();
      const match = inquiryOptions.find(
        (opt) => opt.toLowerCase() === raw.toLowerCase(),
      );
      if (match) {
        setInquiryType(match);
      } else {
        const lower = raw.toLowerCase();
        if (lower.includes('website') || lower.includes('web dev')) {
          setInquiryType('Website Development');
        } else if (
          lower.includes('custom') ||
          lower.includes('software') ||
          lower.includes('app')
        ) {
          setInquiryType('Custom Software');
        } else if (lower.includes('product') || lower.includes('saas')) {
          setInquiryType('Product Inquiry');
        } else if (lower.includes('marketing') || lower.includes('growth')) {
          setInquiryType('Digital Marketing');
        } else if (lower.includes('consult')) {
          setInquiryType('Consulting');
        } else if (lower.includes('job') || lower.includes('career')) {
          setInquiryType('Job Application');
        }
      }
    }

    if (industryParam && !formData.message) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Inquiring about custom solutions for ${industryParam}.`,
      }));
    } else if (subjectParam && !formData.message) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Inquiring regarding: ${subjectParam.replace(/\+/g, ' ')}.`,
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const GOOGLE_SHEET_URL =
      'https://script.google.com/macros/s/AKfycbykJmM6qBKLJG5CeAgROh48pbLj_Gl2-UQZ8jp3NDB7Dn9KSnIl1KTwif7f2oKSWIF_/exec';

    let detailValue = '';
    if (inquiryType === 'Product Inquiry') {
      detailValue = selectedProduct || 'Rivaa';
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
      date: new Date().toLocaleString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead),
      });

      // Also persist to local storage for Admin Portal display
      try {
        const existingLeads = JSON.parse(
          localStorage.getItem('orynez_leads') || '[]',
        );
        localStorage.setItem(
          'orynez_leads',
          JSON.stringify([newLead, ...existingLeads]),
        );
      } catch (e) {
        console.error('Local Storage Lead Save Error:', e);
      }

      setFormData({ name: '', email: '', message: '', detail: '' });
      setIsSubmitting(false);
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Google Sheets Error:', error);
      alert('There was an error sending your message. Please try again.');
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText('contact@orynez.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const toggleFaq = (idx: number) => {
    setFaqOpen(faqOpen === idx ? null : idx);
  };

  const inquiryOptions = [
    'Custom Software',
    'Website Development',
    'Product Inquiry',
    'Digital Marketing',
    'Consulting',
    'Job Application',
  ];

  const faqs = [
    {
      q: 'What is your typical project timeline & engagement model?',
      a: 'Depending on scope, custom web apps and corporate platforms take between 2 to 6 weeks. We offer flexible fixed-price projects as well as dedicated ongoing engineering teams.',
    },
    {
      q: 'How fast do you respond to project inquiries?',
      a: 'Our core strategy team responds to all incoming client inquiries within 2 hours during standard business operating hours, and within 12 hours globally.',
    },
    {
      q: 'Do you provide post-launch support and maintenance?',
      a: 'Yes! We provide full 24/7 post-deployment monitoring, security upgrades, feature extensions, and SLA-backed maintenance packages.',
    },
    {
      q: 'Can I request a custom demo or free technical consultation?',
      a: "Absolutely. Select 'Consulting' or 'Custom Software' in the form, and our tech team will prepare a tailor-made roadmap session for your product idea.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <HeroBackground />
        <div
          className="container"
          style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <span className="eyebrow reveal-up">GET IN TOUCH • LET'S TALK</span>
            <h1 className="reveal-up stagger-1">
              Let's Build Something Extraordinary Together.
            </h1>
            <p
              className="page-hero-subtext reveal-up stagger-2"
              style={{ margin: '0 auto' }}>
              Have a high-impact project in mind? Whether you need custom web
              applications, SaaS tools, digital marketing, or technical
              consulting-our team is ready to deliver.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section
        className="section hero-next"
        style={{ backgroundColor: '#F8FAFC', padding: '90px 24px' }}>
        <div className="container">
          <div className="contact-grid">
            {/* FORM SIDE */}
            <div className="reveal-left">
              <div className="card contact-form-card">
                <div style={{ marginBottom: '32px' }}>
                  <h3
                    style={{
                      fontSize: '24px',
                      fontWeight: 800,
                      color: '#0F172A',
                      marginBottom: '8px',
                    }}>
                    Send Us a Message
                  </h3>
                  <p style={{ color: '#64748B', fontSize: '15px' }}>
                    Fill out the form below and we'll get back to you with a
                    detailed proposal.
                  </p>
                </div>

                {submitSuccess && (
                  <div
                    style={{
                      padding: '16px 20px',
                      borderRadius: '12px',
                      background: '#ECFDF5',
                      border: '1px solid #A7F3D0',
                      color: '#065F46',
                      fontSize: '14px',
                      fontWeight: 600,
                      marginBottom: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}>
                    <span>✅</span>
                    <span>
                      Thank you! Your message has been sent successfully. We
                      will contact you shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* INQUIRY TYPE SELECT DROPDOWN */}
                  <div className="form-group" style={{ marginBottom: '24px' }}>
                    <label
                      className="form-label"
                      style={{ fontWeight: 700, color: '#1E293B' }}>
                      What can we help you with?
                    </label>
                    <select
                      className="form-control"
                      name="inquirySelect"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      style={{
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid #CBD5E1',
                        fontSize: '15px',
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                        color: '#0F172A',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}>
                      {inquiryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label
                      className="form-label"
                      style={{ fontWeight: 700, color: '#1E293B' }}>
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Sarah Jenkins"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      style={{
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid #CBD5E1',
                        fontSize: '15px',
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                      }}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label
                      className="form-label"
                      style={{ fontWeight: 700, color: '#1E293B' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="sarah@company.com"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      style={{
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid #CBD5E1',
                        fontSize: '15px',
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                      }}
                    />
                  </div>

                  {/* DYNAMIC FIELD BASED ON INQUIRY TYPE */}
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    {inquiryType === 'Product Inquiry' ? (
                      <>
                        <label
                          className="form-label"
                          style={{ fontWeight: 700, color: '#1E293B' }}>
                          Select Product
                        </label>
                        <select
                          className="form-control"
                          name="productSelect"
                          value={selectedProduct}
                          onChange={(e) => setSelectedProduct(e.target.value)}
                          style={{
                            padding: '14px 18px',
                            borderRadius: '12px',
                            border: '1px solid #CBD5E1',
                            fontSize: '15px',
                            width: '100%',
                            backgroundColor: '#F8FAFC',
                          }}>
                          <option value="Rivaa">
                            Rivaa (Digital Platform)
                          </option>
                          <option value="Orynez Daily">
                            Orynez Daily (Productivity Platform)
                          </option>
                          <option value="Unifloq">
                            Unifloq (Business Operations)
                          </option>
                          <option value="Trivon">
                            Trivon (Smart Living & Accommodation)
                          </option>
                        </select>
                      </>
                    ) : inquiryType === 'Job Application' ? (
                      <>
                        <label
                          className="form-label"
                          style={{ fontWeight: 700, color: '#1E293B' }}>
                          Select Position
                        </label>
                        <select
                          className="form-control"
                          value={selectedJob}
                          name="jobSelect"
                          onChange={(e) => setSelectedJob(e.target.value)}
                          style={{
                            padding: '14px 18px',
                            borderRadius: '12px',
                            border: '1px solid #CBD5E1',
                            fontSize: '15px',
                            width: '100%',
                            backgroundColor: '#F8FAFC',
                          }}>
                          <option value="">Choose a position...</option>
                          <option>Senior Full Stack Engineer</option>
                          <option>UI/UX Product Designer</option>
                          <option>Backend Specialist (Node/Go)</option>
                          <option>Full Stack Developer Intern</option>
                          <option>Digital Marketing Specialist</option>
                        </select>
                      </>
                    ) : (
                      <>
                        <label
                          className="form-label"
                          style={{ fontWeight: 700, color: '#1E293B' }}>
                          Estimated Budget Range
                        </label>
                        <select
                          className="form-control"
                          name="budgetSelect"
                          style={{
                            padding: '14px 18px',
                            borderRadius: '12px',
                            border: '1px solid #CBD5E1',
                            fontSize: '15px',
                            width: '100%',
                            backgroundColor: '#F8FAFC',
                          }}>
                          <option>₹50,000 - ₹1,00,000</option>
                          <option>₹1,00,000 - ₹5,00,000</option>
                          <option>₹5,00,000+</option>
                        </select>
                      </>
                    )}
                  </div>

                  <div className="form-group" style={{ marginBottom: '28px' }}>
                    <label
                      className="form-label"
                      style={{ fontWeight: 700, color: '#1E293B' }}>
                      Project Details & Goals
                    </label>
                    <textarea
                      className="form-control"
                      placeholder="Tell us about your project requirements, target goals, or key questions..."
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      style={{
                        padding: '14px 18px',
                        borderRadius: '12px',
                        border: '1px solid #CBD5E1',
                        fontSize: '15px',
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                        resize: 'vertical',
                      }}></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: 700,
                      background:
                        'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                      boxShadow: '0 8px 24px rgba(124, 58, 237, 0.35)',
                      cursor: 'pointer',
                    }}
                    disabled={isSubmitting}>
                    {isSubmitting
                      ? 'Sending Proposal Request...'
                      : 'Send Message →'}
                  </button>
                </form>
              </div>
            </div>

            {/* SIDE INFO CARDS */}
            <div className="reveal-right stagger-1">
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}>
                {/* DIRECT EMAIL CARD */}
                <div className="card contact-side-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '12px',
                    }}>
                    <span className="eyebrow" style={{ margin: 0 }}>
                      DIRECT EMAIL
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        color: '#059669',
                        background: '#D1FAE5',
                        padding: '4px 10px',
                        borderRadius: '100px',
                      }}>
                      ⚡ Avg Response &lt; 2 hrs
                    </span>
                  </div>
                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 800,
                      color: '#0F172A',
                      marginBottom: '8px',
                    }}>
                    contact@orynez.com
                  </h3>
                  <p
                    style={{
                      color: '#64748B',
                      fontSize: '14px',
                      marginBottom: '16px',
                    }}>
                    Reach our technical leads directly for urgent RFPs or
                    strategic partnerships.
                  </p>
                  <button
                    onClick={copyToClipboard}
                    style={{
                      padding: '10px 18px',
                      borderRadius: '100px',
                      fontSize: '13px',
                      fontWeight: 700,
                      background: copiedEmail ? '#10B981' : '#F1F5F9',
                      color: copiedEmail ? '#FFFFFF' : '#475569',
                      border: '1px solid #CBD5E1',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      maxWidth: '100%',
                    }}>
                    {copiedEmail
                      ? 'Copied to Clipboard! ✓'
                      : 'Copy Email Address 📋'}
                  </button>
                </div>

                {/* OFFICE LOCATION */}
                <div className="card contact-side-card">
                  <span
                    className="eyebrow"
                    style={{ display: 'inline-block', marginBottom: '12px' }}>
                    HEADQUARTERS
                  </span>

                  <h3
                    style={{
                      fontSize: '20px',
                      fontWeight: 800,
                      color: '#0F172A',
                      marginBottom: '4px',
                    }}>
                    Chennai, India
                  </h3>

                  <p style={{ color: '#64748B', fontSize: '14px', margin: 0 }}>
                    Pine 1203, Krishnaveni Nagar, Vengavasal, Tamil Nadu 600126.
                    (Remote-first team operating globally).
                  </p>
                </div>

                {/* MAP EMBED */}
                <div
                  className="card"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    height: '260px',
                    borderRadius: '20px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)',
                  }}>
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src="https://maps.google.com/maps?q=Pine%201203%2C%20Krishnaveni%20Nagar%2C%20Vengavasal%2C%20Tamil%20Nadu%20600126&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="faq-section-clean">
        <div className="container">
          <div
            className="services-section-header reveal-up"
            style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span className="services-eyebrow">COMMON QUESTIONS</span>
            <h2
              className="services-section-title"
              style={{
                fontSize: '36px',
                fontWeight: 800,
                color: '#0F172A',
                marginTop: '12px',
              }}>
              Everything You Need to Know
            </h2>
          </div>

          <div className="faq-accordion-container reveal-up stagger-1">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`faq-card ${faqOpen === idx ? 'open' : ''}`}>
                <button
                  className="faq-question-button"
                  onClick={() => toggleFaq(idx)}>
                  <span>{faq.q}</span>
                  <span className="faq-toggle-plus">
                    {faqOpen === idx ? '−' : '+'}
                  </span>
                </button>
                {faqOpen === idx && (
                  <div className="faq-answer-body">
                    <p>{faq.a}</p>
                  </div>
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
    <React.Suspense
      fallback={
        <div style={{ padding: '160px 24px', textAlign: 'center' }}>
          Loading Contact Page...
        </div>
      }>
      <ContactFormContent />
    </React.Suspense>
  );
}

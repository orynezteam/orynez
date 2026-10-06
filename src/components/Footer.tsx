'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || isSubmitting) return;

    setIsSubmitting(true);

    const GOOGLE_SHEET_URL =
      'https://script.google.com/macros/s/AKfycbykJmM6qBKLJG5CeAgROh48pbLj_Gl2-UQZ8jp3NDB7Dn9KSnIl1KTwif7f2oKSWIF_/exec';

    const newLead = {
      id: Date.now().toString(),
      name: 'Newsletter Subscriber',
      email: email.trim(),
      type: 'Newsletter Subscription',
      detail: 'Stay Connected Footer Form',
      message:
        'Subscribed to Orynez insights on technology, product growth, and design innovation.',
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

      setIsSubmitting(false);
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    } catch (err) {
      console.error('Failed to submit subscription:', err);
      // Still save locally so lead is not lost
      try {
        const existingLeads = JSON.parse(
          localStorage.getItem('orynez_leads') || '[]',
        );
        localStorage.setItem(
          'orynez_leads',
          JSON.stringify([newLead, ...existingLeads]),
        );
      } catch (e) {}

      setIsSubmitting(false);
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="footer-container-wrapper">
      {/* Background Grid & Glow FX */}
      <div className="footer-bg-grid" />
      <div className="footer-glow-top" />
      <div className="footer-glow-bottom" />

      {/* TOP CTA BANNER SECTION */}
      <section className="footer-cta">
        <div className="cta-ambient-glow" />
        <div className="cta-watermark reveal-scale">ORYNEZ</div>

        <div className="container cta-content">
          <div className="cta-badge-wrapper reveal-up stagger-1">
            <span className="cta-badge">
              LET'S BUILD SOMETHING EXTRAORDINARY
            </span>
          </div>

          <h2 className="cta-title reveal-up stagger-2">
            Have a bold idea?
            <br />
            <span className="gradient-text-purple">
              Let's bring it to life.
            </span>
          </h2>

          <p className="cta-subtitle reveal-up stagger-3">
            From web applications and digital products to technology learning,
            Orynez helps transform visions into high-impact digital experiences.
          </p>

          <div className="cta-button-group reveal-up stagger-4">
            <Link
              href="/contact?type=Custom Software"
              className="btn-cta-primary">
              <span>Start a Project</span>
              <svg
                className="btn-arrow-svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>

            <Link href="/services" className="btn-cta-secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN DARK FOOTER SECTION */}
      <footer className="footer-dark-modern">
        <div className="container">
          {/* Top Big Statement & CTA Row */}
          <div className="footer-cta-main reveal-up stagger-1">
            <div className="footer-headline-group">
              <h2 className="footer-title-white">We build what moves</h2>
              <h2 className="footer-title-gradient">businesses forward.</h2>
            </div>

            <Link
              href="/contact?type=Custom Software"
              className="footer-contact-pill">
              <span>Let's Talk</span>
              <div className="pill-arrow-circle">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </Link>
          </div>

          <div className="footer-divider-glow" />

          {/* Main Grid Columns */}
          <div className="footer-grid-layout reveal-up stagger-2">
            {/* Column 1: Brand & Status */}
            <div className="footer-col brand-col">
              <Link href="/" className="footer-logo-link">
                <img
                  src="/logo-header.png"
                  alt="Orynez Logo"
                  className="footer-logomark"
                />
                <span className="footer-wordmark">Orynez</span>
              </Link>

              <p className="footer-brand-desc">
                Architecting modern web solutions, scalable digital products,
                and high-impact technology experiences for forward-thinking
                brands.
              </p>

              <div className="footer-status-indicator">
                <span className="status-ping">
                  <span className="ping-dot"></span>
                  <span className="ping-wave"></span>
                </span>
                <span className="status-text">Available for new projects</span>
              </div>

              <div className="footer-contact-quick">
                <a
                  href="mailto:contact@orynez.com"
                  className="quick-contact-item">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>contact@orynez.com</span>
                </a>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div className="footer-col links-col">
              <h4 className="footer-col-heading">Navigation</h4>
              <ul className="footer-links-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/industries">Industries</Link>
                </li>
                <li>
                  <Link href="/contact?type=Custom Software">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="footer-col links-col">
              <h4 className="footer-col-heading">Services</h4>
              <ul className="footer-links-list">
                <li>
                  <Link href="/services/website-development">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/web-applications">
                    Web & Software Applications
                  </Link>
                </li>
                <li>
                  <Link href="/services/digital-marketing">
                    Digital Marketing
                  </Link>
                </li>
                {/* <li>
                  <Link href="/learn">Orynez Learn</Link>
                </li> */}
              </ul>
            </div>

            {/* Column 4: Newsletter & Socials */}
            <div className="footer-col newsletter-col">
              <h4 className="footer-col-heading">Stay Connected</h4>
              <p className="newsletter-desc">
                Subscribe to receive insights on modern technology, product
                growth, and design innovation.
              </p>

              <form onSubmit={handleSubscribe} className="newsletter-form">
                <div
                  className={`newsletter-input-wrapper ${subscribed ? 'success' : ''}`}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    disabled={isSubmitting || subscribed}
                    className="newsletter-input"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting || subscribed}
                    className={`newsletter-submit-btn ${subscribed ? 'subscribed' : ''}`}
                    aria-label="Subscribe">
                    {isSubmitting ? (
                      <span className="newsletter-spinner"></span>
                    ) : subscribed ? (
                      <span className="subscribed-check">✓</span>
                    ) : (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    )}
                  </button>
                </div>
                {subscribed && (
                  <p className="newsletter-success-msg">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ marginRight: '6px' }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Thank you! You're subscribed to Orynez insights.
                  </p>
                )}
              </form>

              <div className="footer-social-wrapper">
                <span className="social-label">Connect with us:</span>
                <div className="footer-social-icons">
                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="social-icon-btn">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>

                  {/* Twitter / X */}
                  <a
                    href="https://www.twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter"
                    className="social-icon-btn">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="social-icon-btn">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="social-icon-btn">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Row */}
          <div className="footer-bottom-row reveal-up stagger-3">
            <div className="footer-bottom-left">
              <p className="copyright-text">
                © {new Date().getFullYear()} Orynez. All rights reserved.
                Crafted with precision & passion.
              </p>
            </div>

            <div className="footer-bottom-right">
              <div className="footer-legal-links">
                <Link href="/privacy">Privacy Policy</Link>
                <span className="dot-separator">•</span>
                <Link href="/terms">Terms & Conditions</Link>
                <span className="dot-separator">•</span>
                <Link href="/security">Security</Link>
              </div>

              <button
                onClick={scrollToTop}
                className="footer-back-to-top"
                aria-label="Scroll back to top">
                <span>Back to top</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5 12 12 5 19 12"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '@/components/HeroBackground';
import '../pages.css';

export default function PrivacyPage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">Legal</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>Privacy & Legal Terms</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              We are committed to protecting your privacy and ensuring transparency in how we operate.
            </p>
          </div>
        </div>
      </section>

      <section className="section hero-next">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="fade-up">
            <h2 style={{ fontSize: '28px', marginBottom: '24px' }}>Privacy Policy</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '32px' }}>
              Your privacy is important to us. It is Orynez's policy to respect your privacy regarding any information we may collect from you across our website. We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.
            </p>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>1. Data Collection</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
              We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our site, register on the site, place an order, subscribe to the newsletter, fill out a form, and in connection with other activities, services, features or resources we make available on our Site.
            </p>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>2. Use of Information</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
              Any of the information we collect from you may be used in one of the following ways:
            </p>
            <ul style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '32px', paddingLeft: '20px' }}>
              <li>To personalize your experience (your information helps us to better respond to your individual needs)</li>
              <li>To improve our website (we continually strive to improve our website offerings based on the information and feedback we receive from you)</li>
              <li>To improve customer service (your information helps us to more effectively respond to your customer service requests and support needs)</li>
              <li>To process transactions</li>
              <li>To send periodic emails</li>
            </ul>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>3. Data Protection</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '48px' }}>
              We adopt appropriate data collection, storage and processing practices and security measures to protect against unauthorized access, alteration, disclosure or destruction of your personal information, username, password, transaction information and data stored on our Site.
            </p>

            <hr style={{ border: 'none', borderTop: '1px solid var(--primary-border)', marginBottom: '48px' }} />

            <h2 style={{ fontSize: '28px', marginBottom: '24px' }}>Terms of Service</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '32px' }}>
              By accessing the website at https://orynez.com, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>1. Use License</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
              Permission is granted to temporarily download one copy of the materials (information or software) on Orynez's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '32px', paddingLeft: '20px' }}>
              <li>Modify or copy the materials;</li>
              <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
              <li>Attempt to decompile or reverse engineer any software contained on Orynez's website;</li>
              <li>Remove any copyright or other proprietary notations from the materials; or</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>

            <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>2. Disclaimer</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '48px' }}>
              The materials on Orynez's website are provided on an 'as is' basis. Orynez makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>

            <div className="card" style={{ padding: '40px', backgroundColor: 'var(--primary-surface)', border: 'none', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '16px' }}>Contact our Legal Team</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>If you have any questions about these terms, please contact us.</p>
              <Link href="/contact?type=Custom Software" className="btn btn-primary">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

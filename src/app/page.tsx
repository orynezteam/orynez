"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import "./Home.css";
import HeroBackground from "../components/HeroBackground";

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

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

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const services = [
    { title: "Custom Software Development", desc: "End-to-end development of robust, scalable custom applications tailored to your business needs.", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
    { title: "SaaS & Product Engineering", desc: "Build, launch, and scale multi-tenant SaaS architectures designed for growth and reliability.", icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
    { title: "Consulting & Strategy", desc: "Strategic guidance to align your technical architecture with your long-term business vision.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }
  ];

  const products = [
    {
      name: "Unifloq",
      tag: "All-in-One Platform",
      image: "/proj-01.png",
      desc: "An internal company application that consolidates all core business operations into a single, unified platform.",
      features: ["Employee Management - HR records, onboarding, attendance, leave", "RPayslip Management - Salary processing, payslips, tax, reports", "Project Management - Tasks, timelines, boards, deadlines", " Team Chat - Channels, DMs, file sharing (Slack-like experience)"]
    },
    {
      name: "Trivon",
      tag: "Smart PG Management",
      image: "/proj-02.png",
      desc: "Digital management platform designed exclusively for the Indian PG accommodation market.",
      features: ["Smart Food Management", "Financials & Automated Billing", "Operations & Maintenance", "Resident Experience & Community"]
    }
  ];

  return (
    <>
      <section className="hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="eyebrow-pill fade-up">Software Services & Products</div>
          <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>
            We build software that<br />
            moves industries forward.
          </h1>
          <p className="fade-up hero-subtext" style={{ transitionDelay: "200ms" }}>
            Orynez delivers custom software solutions and powerful SaaS products - engineered for businesses that demand excellence.
          </p>
          <div className="hero-actions fade-up" style={{ transitionDelay: "300ms" }}>
            <Link href="/services" className="btn btn-primary">
              Explore our services
            </Link>
            <Link href="/products" className="btn btn-ghost">
              See our work &rarr;
            </Link>
          </div>

          {/* <div className="trusted-by fade-up" style={{ transitionDelay: "500ms" }}>
            <p className="caption">Trusted by industry leaders</p>
            <div className="trusted-logos">
              <span className="logo-placeholder">ACME</span>
              <span className="logo-placeholder">GLOBEX</span>
              <span className="logo-placeholder">SOYLENT</span>
              <span className="logo-placeholder">INITECH</span>
              <span className="logo-placeholder">UMBRELLA</span>
            </div>
          </div> */}
        </div>
      </section>

      <section id="services" className="section hero-next">
        <div className="container">
          <span className="eyebrow fade-up">What We Do</span>
          <h2 className="fade-up">Our Services</h2>

          <div className="services-grid" style={{ marginTop: '30px' }}>
            {services.map((service, idx) => (
              <div key={idx} className="service-card fade-up" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="service-icon-box">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={service.icon}></path>
                  </svg>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link href="/services" className="card-link">Learn more &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark industries-section" style={{ backgroundColor: '#1C1917' }}>
        <div className="container">
          <div className="text-center">
            <span className="eyebrow fade-up" style={{ color: '#FECACA' }}>Industries We Serve</span>
            <h2 className="fade-up" style={{ color: '#FFFFFF' }}>One platform. Every industry.</h2>
          </div>

          <div className="industries-cloud fade-up">
            {['Healthcare', 'Finance', 'Education', 'Retail', 'Logistics', 'Manufacturing', 'Legal', 'Real Estate', 'Aviation', 'Energy'].map((ind) => (
              <div key={ind} className="industry-pill">{ind}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-offwhite">
        <div className="container">
          <span className="eyebrow fade-up">Our Products</span>
          <h2 className="fade-up">Software built for the modern world.</h2>

          <div className="products-rows">
            {products.map((product, idx) => (
              <div key={product.name} className={`product-row ${idx % 2 === 1 ? 'reverse' : ''} fade-up`}>
                <div className="product-info">
                  <span className="tag-accent">{product.tag}</span>
                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <ul className="feature-list">
                    {product.features.map(f => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link href={`/products/${product.name.toLowerCase()}`} className="btn btn-secondary">
                    View product &rarr;
                  </Link>
                </div>
                <div className="product-visual">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-row fade-up">
            <div className="stat-item">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Development Hours</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">Features Built</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Commits Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99%</div>
              <div className="stat-label">Uptime Focus</div>
            </div>
          </div>

          <div className="values-row fade-up">
            {[
              { t: 'Speed', d: 'We move fast without breaking things. Agile delivery for critical software.' },
              { t: 'Quality', d: 'Craftsmanship is in our DNA. Clean, maintainable code that scales.' },
              { t: 'Partnership', d: 'We act as an extension of your team, invested in your long-term success.' }
            ].map(v => (
              <div key={v.t} className="value-prop">
                <h4>{v.t}</h4>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-offwhite testimonials-section">
        <div className="container">
          <span className="eyebrow fade-up" style={{ textAlign: 'center' }}>What Clients Say</span>
          <h2 className="fade-up" style={{ textAlign: 'center' }}>Trusted by innovators globally.</h2>

          <div className="testimonials-grid">
            {[
              { n: 'Sarah Jenkins', r: 'Operations Director, FastTrack', t: 'Orynez transformed how we handle logistics. Their custom platform reduced our delivery times by 30%.' },
              { n: 'Marcus Chen', r: 'CTO, DataSphere Inc.', t: 'The level of engineering quality is unmatched. OrynBase has become the central hub for our intelligence.' },
              { n: 'Elena Rostova', r: 'Founder, MediCare Connect', t: 'A true partner in every sense. They understood our complex healthcare compliance requirements and delivered.' }
            ].map((test, idx) => (
              <div key={idx} className="testimonial-card fade-up" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">"{test.t}"</p>
                <div className="testimonial-footer">
                  <div className="avatar">{test.n[0]}</div>
                  <div className="client-meta">
                    <div className="name">{test.n}</div>
                    <div className="role">{test.r}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

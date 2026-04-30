"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';

export default function IndustriesPage() {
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

    return () => observerRef.current?.disconnect();
  }, []);

  const industries = [
    { slug: "healthcare", name: "Healthcare", icon: "M19 14l-7 7m0 0l-7-7m7 7V3", cases: ["EHR integrations", "HIPAA compliance", "Patient portals"] },
    { slug: "finance", name: "Finance", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.407 2.67 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.407-2.67-1M12 16c-1.657 0-3-.895-3-2s1.343-2 3-2 3 .895 3 2-1.343 2-3 2", cases: ["Trading platforms", "KYC/AML tools", "Payment systems"] },
    { slug: "logistics", name: "Logistics", icon: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1", cases: ["Fleet management", "Route optimization", "Tracking"] },
    { slug: "retail", name: "Retail & E-commerce", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z", cases: ["Inventory management", "POS systems", "Loyalty apps"] }
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">Our Reach</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>Industry-specific solutions with precision.</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              We don't believe in one-size-fits-all. Every industry has unique challenges that require dedicated technical strategy.
            </p>
          </div>
        </div>
      </section>

      <section className="section hero-next">
        <div className="container">
          <div className="grid-2">
            {industries.map((ind, idx) => (
              <div key={ind.slug} className="card fade-up" style={{ transitionDelay: `${(idx % 2) * 100}ms` }}>
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ind.icon}></path>
                  </svg>
                </div>
                <h3>{ind.name}</h3>
                <ul className="feature-list" style={{ margin: "24px 0" }}>
                  {ind.cases.map(usecase => (
                    <li key={usecase} style={{ fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="feature-dot"></span>
                      {usecase}
                    </li>
                  ))}
                </ul>
                <Link href={`/industries/${ind.slug}`} className="card-link">Explore {ind.name} &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section section-offwhite" style={{ textAlign: "center" }}>
        <div className="container">
          <span className="eyebrow fade-up">Custom Domain</span>
          <h2 className="fade-up">Don't see your industry?</h2>
          <p className="fade-up" style={{ margin: "16px auto 32px", maxWidth: "600px" }}>
            Our engineering principles apply universally. We quickly adapt to new domains and bring fresh perspectives to traditional problems.
          </p>
          <Link href="/contact" className="btn btn-primary">Let's discuss your domain</Link>
        </div>
      </section> */}
    </>
  );
}

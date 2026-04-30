"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';
import './Products.css';

export default function ProductsPage() {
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

  const products = [
    {
      slug: "orynflow",
      name: "OrynFlow",
      tag: "Productivity",
      headline: "Project automation for modern teams.",
      description: "OrynFlow streamlines task management, automates workflows, and gives teams real-time visibility across projects.",
      features: ["Automated task assignment", "Real-time project dashboards", "Custom workflow templates"]
    },
    {
      slug: "orynbase",
      name: "OrynBase",
      tag: "Data Hub",
      headline: "Your unified data layer.",
      description: "A platform that centralizes data from multiple sources and powers data-driven decisions instantly.",
      features: ["Real-time data synchronization", "Custom BI dashboards", "Automated report generation"]
    },
    {
      slug: "oryndesk",
      name: "OrynDesk",
      tag: "Support",
      headline: "Support software built for scale.",
      description: "Ticket management, live chat, and AI-assisted resolution for support teams that need to move fast.",
      features: ["Omnichannel ticket management", "AI-assisted drafting", "Intelligent ticket routing"]
    }
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">Our Products</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>Software we built. Products you'll love.</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              Beyond client work, Orynez builds its own suite of tools — designed to solve real problems for real teams.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-offwhite hero-next">
        <div className="container">
          <div className="products-list">
            {products.map((product, idx) => (
              <div key={product.slug} className={`product-list-card fade-up ${idx % 2 === 1 ? 'reverse' : ''}`} style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="product-list-content">
                  <span className="tag-accent">{product.tag}</span>
                  <h2>{product.name}</h2>
                  <h3 className="product-headline">{product.headline}</h3>
                  <p className="product-desc">{product.description}</p>

                  <ul className="product-features">
                    {product.features.map((feature, i) => (
                      <li key={i}>
                        <span className="feature-dot"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href={`/products/${product.slug}`} className="btn btn-primary" style={{ marginTop: "32px" }}>
                    See {product.name} &rarr;
                  </Link>
                </div>
                <div className="product-list-image">
                  <div className="artwork-placeholder">
                    <span style={{ fontSize: '32px', opacity: 0.1 }}>{product.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section" style={{ backgroundColor: "var(--dark-bg)", textAlign: "center", position: 'relative', overflow: 'hidden' }}>
        <div className="cta-watermark">ORYNEZ</div>
        <div className="container fade-up" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>Enterprise</span>
          <h2 style={{ color: "#FFFFFF", marginBottom: "32px" }}>Need a custom product for your team?</h2>
          <Link href="/contact" className="btn btn-white">
            Start a consultation &rarr;
          </Link>
        </div>
      </section> */}
    </>
  );
}

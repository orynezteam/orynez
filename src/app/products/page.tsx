'use client';

import React from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';
import './Products.css';

export default function ProductsPage() {
  const products = [
    {
      slug: 'unifloq',
      name: 'Unifloq',
      tag: 'All-in-One Platform',
      headline: 'Consolidate your business operations.',
      description:
        'An internal company application that consolidates all core business operations into a single, unified platform.',
      features: [
        'Employee Management - HR records, onboarding, attendance, leave',
        'Payslip Management - Salary processing, payslips, tax, reports',
        'Project Management - Tasks, timelines, boards, deadlines',
        'Team Chat - Channels, DMs, file sharing (Slack-like experience)',
      ],
      image: '/proj-01.png',
    },
    {
      slug: 'trivon',
      name: 'Trivon',
      tag: 'Smart PG Management',
      headline: 'Digital management for modern living.',
      description:
        'Digital management platform designed exclusively for the Indian PG accommodation market.',
      features: [
        'Smart Food Management',
        'Financials & Automated Billing',
        'Operations & Maintenance',
        'Resident Experience & Community',
      ],
      image: '/proj-02.png',
    },
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow reveal-up">Our Products</span>
            <h1 className="reveal-up stagger-1">
              Software we built. Products you'll love.
            </h1>
            <p
              className="page-hero-subtext reveal-up stagger-2"
              style={{ margin: '0 auto' }}>
              Beyond client work, Orynez builds its own suite of tools-designed
              to solve real problems for real teams.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-offwhite hero-next">
        <div className="container">
          <div className="products-list">
            {products.map((product, idx) => (
              <div
                key={product.slug}
                className={`product-list-card ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} ${idx % 2 === 1 ? 'reverse' : ''}`}>
                <div className="product-list-content">
                  <span className="tag-accent">{product.tag}</span>
                  <h2>{product.name}</h2>
                  <h3 className="product-headline">{product.headline}</h3>
                  <p className="product-desc">{product.description}</p>

                  <ul className="product-features">
                    {product.features.map((feature, i) => (
                      <li key={i} className={`reveal-up stagger-${i + 1}`}>
                        <span className="feature-dot"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact?type=Product Inquiry"
                    className="btn btn-primary reveal-up stagger-5"
                    style={{ marginTop: '32px' }}>
                    Learn More &rarr;
                  </Link>
                </div>
                <div className="product-list-image reveal-scale">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  ) : (
                    <div className="artwork-placeholder">
                      <span style={{ fontSize: '32px', opacity: 0.1 }}>
                        {product.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

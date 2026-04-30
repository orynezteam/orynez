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

  const featuredIndustries = [
    { 
      slug: "healthcare", 
      name: "Healthcare", 
      icon: "M22 12h-4l-3 9L9 3l-3 9H2", 
      desc: "Revolutionizing patient care through secure, scalable digital infrastructure.",
      cases: ["Patient Management Systems", "Telemedicine Platforms", "Health Data Analytics"] 
    },
    { 
      slug: "finance", 
      name: "Finance & Fintech", 
      icon: "M12 1v22m5-18H7a3 3 0 000 6h10a3 3 0 010 6H7", 
      desc: "Building the future of finance with robust security and real-time processing.",
      cases: ["Secure Payment Gateways", "Investment Tracking Tools", "Fraud Detection Systems"] 
    },
    { 
      slug: "logistics", 
      name: "Logistics & Supply Chain", 
      icon: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1", 
      desc: "Optimizing global trade with intelligent tracking and automated workflows.",
      cases: ["Real-time Fleet Tracking", "Warehouse Automation", "Last-mile Delivery Tech"] 
    }
  ];

  const otherSectors = [
    { name: "Retail & E-commerce", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
    { name: "Real Estate", icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10" },
    { name: "Education & EdTech", icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" },
    { name: "Manufacturing", icon: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" },
    { name: "Aviation", icon: "M22 16.242a2.997 2.997 0 000-4.484L12 2.242 2 11.758a2.996 2.996 0 000 4.484L12 21.758l10-9.516z M12 18V6" },
    { name: "Energy & Utilities", icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" },
    { name: "Legal Services", icon: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5" },
    { name: "Smart Agriculture", icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" }
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content" style={{ textAlign: 'left', maxWidth: '1200px' }}>
            <span className="eyebrow fade-up">Industries</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms", fontSize: 'clamp(40px, 5vw, 72px)' }}>
              Software engineered for <br/>
              <span style={{ color: 'var(--primary)' }}>every domain.</span>
            </h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", maxWidth: '600px' }}>
              We combine deep domain expertise with cutting-edge engineering to solve complex challenges across specialized global sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Industries - Premium Section */}
      <section className="section hero-next">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '80px', textAlign: 'left' }}>
            <span className="eyebrow fade-up">Strategic Sectors</span>
            <h2 className="fade-up">Deep expertise in mission-critical industries.</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {featuredIndustries.map((ind, idx) => (
              <div key={ind.slug} className="fade-up" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div 
                  className="industry-featured-card"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: idx % 2 === 0 ? '1.2fr 0.8fr' : '0.8fr 1.2fr',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '32px',
                    overflow: 'hidden',
                    border: '1px solid var(--primary-border)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.03)'
                  }}
                >
                  <div 
                    className="industry-card-content" 
                    style={{ 
                      padding: '80px', 
                      order: idx % 2 === 0 ? 1 : 2,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <div 
                      className="card-icon" 
                      style={{ 
                        width: '64px',
                        height: '64px',
                        backgroundColor: 'var(--primary-surface)', 
                        color: 'var(--primary)', 
                        marginBottom: '32px',
                        borderRadius: '16px'
                      }}
                    >
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={ind.icon}></path>
                      </svg>
                    </div>
                    <h3 style={{ fontSize: '36px', marginBottom: '20px', fontWeight: 800 }}>{ind.name}</h3>
                    <p style={{ fontSize: '18px', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: 1.6 }}>
                      {ind.desc}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      {ind.cases.map(usecase => (
                        <span 
                          key={usecase} 
                          className="tag" 
                          style={{ 
                            backgroundColor: 'var(--primary-surface)', 
                            color: 'var(--primary)',
                            padding: '8px 16px',
                            fontSize: '14px',
                            fontWeight: 600
                          }}
                        >
                          {usecase}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div 
                    className="industry-card-visual" 
                    style={{ 
                      order: idx % 2 === 0 ? 2 : 1,
                      background: 'linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      minHeight: '400px',
                      borderLeft: idx % 2 === 0 ? '1px solid var(--primary-border)' : 'none',
                      borderRight: idx % 2 === 0 ? 'none' : '1px solid var(--primary-border)'
                    }}
                  >
                    <span style={{ fontSize: '120px', opacity: 0.04, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.05em' }}>
                      {ind.name.split(' ')[0]}
                    </span>
                    <div style={{ position: 'absolute', width: '60%', height: '2px', backgroundColor: 'var(--primary)', opacity: 0.1, bottom: '20%' }}></div>
                    <div style={{ position: 'absolute', height: '60%', width: '2px', backgroundColor: 'var(--primary)', opacity: 0.1, right: '20%' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global expertise section - Standard Spacing */}
      <section className="section section-offwhite">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '80px', textAlign: 'center' }}>
            <span className="eyebrow fade-up">Wide Domain Reach</span>
            <h2 className="fade-up">Global expertise across diverse markets.</h2>
          </div>
          
          <div className="grid-4">
            {otherSectors.map((sector, idx) => (
              <div 
                key={sector.name} 
                className="fade-up" 
                style={{ 
                  transitionDelay: `${(idx % 4) * 100}ms`, 
                  padding: '40px', 
                  backgroundColor: '#FFFFFF',
                  borderRadius: '24px',
                  border: '1px solid var(--primary-border)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                  textAlign: 'center'
                }}
              >
                <div style={{ color: 'var(--primary)', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={sector.icon}></path>
                  </svg>
                </div>
                <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1E1B4B' }}>{sector.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section" style={{ textAlign: "center", padding: '120px 0' }}>
        <div className="container">
          <span className="eyebrow fade-up">Partnership</span>
          <h2 className="fade-up">Ready to modernize your industry?</h2>
          <p className="fade-up" style={{ margin: "24px auto 48px", maxWidth: "600px", fontSize: '18px', color: 'var(--text-muted)' }}>
            Our engineering team is ready to bring fresh perspectives to your traditional problems. Let's build the future together.
          </p>
          <Link href="/contact" className="btn btn-primary" style={{ padding: '18px 48px', fontSize: '18px' }}>
            Start a Consultation &rarr;
          </Link>
        </div>
      </section> */}
    </>
  );
}

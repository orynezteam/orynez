"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';

export default function AboutPage() {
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

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">About Orynez</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>We are Orynez.</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              A team of engineers, designers, and strategists on a mission to make exceptional software accessible to every industry.
            </p>
          </div>
        </div>
      </section>

      <section className="section hero-next">
        <div className="container">
          <span className="eyebrow fade-up">Our Story</span>
          <div className="grid-2 fade-up" style={{ transitionDelay: "100ms", marginTop: '20px' }}>
            <div>
              <p style={{ marginBottom: "24px" }}>
                Orynez was founded on a simple premise: building high-quality software shouldn't be a painful process. We saw too many businesses struggling with legacy systems, failed digital transformations, and disconnected tools.
              </p>
              <p>
                We started as a small consulting firm helping local businesses digitize their operations. As we grew, we noticed recurring problems across different industries.
              </p>
            </div>
            <div>
              <p>
                Today, Orynez operates with a dual focus: providing world-class custom software engineering for our clients, and developing powerful SaaS products that solve universal business challenges. This unique structure allows our product teams to learn from complex enterprise problems, while our consulting teams benefit from the rapid innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-offwhite">
        <div className="container">
          <div className="grid-3">
            <div className="fade-up">
              <span className="eyebrow">Our Mission</span>
              <h3>Empowering business speed.</h3>
              <p style={{ fontStyle: "italic", marginTop: '12px' }}>
                "To build software that empowers businesses to move faster and smarter."
              </p>
            </div>
            <div className="fade-up" style={{ transitionDelay: "100ms" }}>
              <span className="eyebrow">Our Vision</span>
              <h3>Accessible excellence.</h3>
              <p style={{ fontStyle: "italic", marginTop: '12px' }}>
                "A world where great software is not a luxury - it's a standard."
              </p>
            </div>
            <div className="fade-up" style={{ transitionDelay: "200ms" }}>
              <span className="eyebrow">Our Values</span>
              <div className="tags" style={{ marginTop: '12px' }}>
                <span className="tag">Integrity</span>
                <span className="tag">Craftsmanship</span>
                <span className="tag">Speed</span>
                <span className="tag">Transparency</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="section">
        <div className="container">
          <span className="eyebrow fade-up" style={{ textAlign: 'center' }}>Team</span>
          <h2 className="fade-up" style={{ textAlign: 'center' }}>The people behind Orynez</h2>

          <div className="grid-4 fade-up" style={{ transitionDelay: "100ms", marginTop: '70px' }}>
            {[
              { name: "Karthik Raja", role: "Founder", image: "/karthik.png" },
              { name: "Joe Lawrance", role: "Co-Founder", image: "/joe.png" },
              { name: "Mythu", role: "Product Lead", image: "/mythu.png" },
              { name: "Madhu Mitha", role: "Operations Lead", image: "/madhu.png" }
            ].map((member, idx) => (
              <div key={idx} className="fade-up" style={{ textAlign: "center", transitionDelay: `${idx * 100}ms` }}>
                <div className="team-avatar">
                  <img src={member.image} alt={member.name} />
                </div>
                <h4 style={{ marginBottom: "4px" }}>{member.name}</h4>
                <p className="caption">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section section-offwhite">
        <div className="container">
          <div className="grid-3">
            <div className="fade-up">
              <div className="artwork-placeholder" style={{ height: "200px", marginBottom: "24px" }}>
                <span>Remote-first</span>
              </div>
              <h4 style={{ marginBottom: "12px" }}>Remote-first</h4>
              <p className="caption" style={{ textTransform: 'none', letterSpacing: 'normal' }}>We hire the best talent globally, trusting our team to deliver excellence from anywhere.</p>
            </div>

            <div className="fade-up" style={{ transitionDelay: "100ms" }}>
              <div className="artwork-placeholder" style={{ height: "200px", marginBottom: "24px" }}>
                <span>Collaboration</span>
              </div>
              <h4 style={{ marginBottom: "12px" }}>Open collaboration</h4>
              <p className="caption" style={{ textTransform: 'none', letterSpacing: 'normal' }}>No silos. We believe the best ideas come from diverse teams working transparently.</p>
            </div>

            <div className="fade-up" style={{ transitionDelay: "200ms" }}>
              <div className="artwork-placeholder" style={{ height: "200px", marginBottom: "24px" }}>
                <span>Trust</span>
              </div>
              <h4 style={{ marginBottom: "12px" }}>Built on trust</h4>
              <p className="caption" style={{ textTransform: 'none', letterSpacing: 'normal' }}>We empower our engineers with autonomy and measure success by outcomes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="section" style={{ textAlign: "center" }}>
        <div className="container fade-up">
          <span className="eyebrow">Work With Us</span>
          <h2>Join us or start a project.</h2>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "40px" }}>
            <Link href="#" className="btn btn-secondary">View open roles</Link>
            <Link href="/contact" className="btn btn-primary">Start a project</Link>
          </div>
        </div>
      </section> */}
    </>
  );
}

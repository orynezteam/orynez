"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../pages.css';
import './Services.css';

export default function ServicesPage() {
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

  const services = [
    { title: "Custom Software Development", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", desc: "End-to-end development of robust, scalable custom applications tailored to your exact business needs.", tags: ["React", "Node.js", "Python"] },
    { title: "Mobile App Development", icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z", desc: "Native and cross-platform mobile applications that deliver intuitive user experiences across all devices.", tags: ["Swift", "Kotlin", "Flutter"] },
    { title: "SaaS Product Engineering", icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z", desc: "Architecting, building, and scaling multi-tenant SaaS products designed for high availability.", tags: ["AWS", "Microservices", "Docker"] },
    { title: "UI/UX Design & Prototyping", icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2 17l.621-1.242A2 2 0 014.414 14.5H5.5a.5.5 0 00.5-.5V9.5a.5.5 0 00-.5-.5h-1.086a2 2 0 01-1.793-1.258L2 6", desc: "User-centric interface design and rapid prototyping that aligns with your brand and delights customers.", tags: ["Figma", "Design Systems", "Prototyping"] }
  ];

  return (
    <>
      <section className="page-hero">
        <HeroBackground />
        <div className="hero-overlay"></div>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="eyebrow fade-up">Our Expertise</span>
            <h1 className="fade-up" style={{ transitionDelay: "100ms" }}>End-to-end software services, tailored to you.</h1>
            <p className="page-hero-subtext fade-up" style={{ transitionDelay: "200ms", margin: '0 auto' }}>
              From ideation to deployment, we partner with businesses to design, build, and scale software that works.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-offwhite hero-next">
        <div className="container">
          <div className="grid-2">
            {services.map((service, idx) => (
              <div key={idx} className="card fade-up" style={{ transitionDelay: `${(idx % 2) * 100}ms` }}>
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={service.icon}></path>
                  </svg>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="tags">
                  {service.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <Link href="/contact" className="card-link" style={{ marginTop: "16px", display: 'block' }}>Enquire &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '80px' }}>
            <span className="eyebrow fade-up">Our Process</span>
            <h2 className="fade-up">How we bring ideas to life.</h2>
          </div>

          <div className="process-timeline fade-up" style={{ transitionDelay: "100ms" }}>
            {['Discovery', 'Design', 'Build', 'Test', 'Deploy', 'Support'].map((step, idx) => (
              <div key={step} className="process-step">
                <div className="process-circle">{idx + 1}</div>
                <div className="process-content">
                  <h4>{step}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-offwhite">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <span className="eyebrow fade-up">Stack</span>
            <h2 className="fade-up">Technologies we use</h2>
          </div>

          <div className="tech-grid fade-up" style={{ transitionDelay: "100ms" }}>
            {['React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'AWS', 'Docker', 'PostgreSQL', 'TypeScript', 'GraphQL'].map(tech => (
              <div key={tech} className="tech-badge">{tech}</div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section" style={{ backgroundColor: "var(--primary)", textAlign: "center", position: 'relative', overflow: 'hidden' }}>
        <div className="cta-watermark">ORYNEZ</div>
        <div className="container fade-up" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ color: "#FFFFFF", marginBottom: "32px" }}>Have a project in mind? Let's talk.</h2>
          <Link href="/contact" className="btn btn-white">
            Start a project &rarr;
          </Link>
        </div>
      </section> */}
    </>
  );
}

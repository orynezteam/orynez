'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import HeroBackground from '../../components/HeroBackground';
import '../Home.css';
import '../pages.css';
import '../services/Services.css';

interface CapabilityCard {
  title: string;
  badge: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function OrynezLearnPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Orynez Learn | Practical Tech Education & Workshops';
  }, []);

  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.add('visible');
        } else {
          entry.target.classList.remove('is-visible');
          entry.target.classList.remove('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    });

    const selector =
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .fade-up';
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const capabilities: CapabilityCard[] = [
    {
      title: 'Full Stack Web Development',
      badge: 'Modern Stack',
      description:
        'Master modern frontend and backend technologies including Next.js, React, TypeScript, Node.js, and PostgreSQL through hands-on coding.',
      features: [
        'React & Next.js Architecture',
        'TypeScript & Modern JS Standards',
        'REST API & Database Integration',
        'Deploying Production Applications',
      ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      title: 'Python & Backend Engineering',
      badge: 'Backend & APIs',
      description:
        'Learn Python fundamentals, object-oriented programming, data structures, and web frameworks like FastAPI and Flask.',
      features: [
        'Python Programming Core',
        'FastAPI & Microservices Architecture',
        'Database ORM & SQL Queries',
        'Authentication & API Security',
      ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      title: 'Project-Based Bootcamps',
      badge: 'Real Products',
      description:
        'Build real-world web applications from scratch with 1-on-1 mentor guidance, peer code reviews, and Git collaboration workflows.',
      features: [
        'Build Portfolio-Ready Projects',
        'Git & GitHub Team Workflows',
        'Code Reviews & Best Practices',
        'Industry Mentor Guidance',
      ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      title: 'Hands-on Workshops & Mentorship',
      badge: 'Skill Up',
      description:
        'Intensive weekend workshops covering specialized topics like performance optimization, AI API integration, and cloud deployment.',
      features: [
        'Live Coding Sessions',
        'Real-World Problem Solving',
        'Career Guidance & Resume Prep',
        'Community Developer Network',
      ],
      icon: (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
  ];

  const processSteps: ProcessStep[] = [
    {
      number: '01',
      title: 'Core Fundamentals',
      description:
        'Grasp essential programming concepts, logical thinking, syntax, and development tooling foundations.',
    },
    {
      number: '02',
      title: 'Guided Project Building',
      description:
        'Follow structured modules building responsive UI components, interactive web apps, and backend APIs.',
    },
    {
      number: '03',
      title: 'Code Review & Refactoring',
      description:
        'Receive personalized code feedback from senior developers to improve performance, security, and cleanliness.',
    },
    {
      number: '04',
      title: 'Capstone Real-World Project',
      description:
        'Design and deploy an end-to-end full-stack application that solves a real business or user problem.',
    },
    {
      number: '05',
      title: 'Portfolio & Career Readiness',
      description:
        'Showcase your live projects, optimize your GitHub profile, and prepare for tech industry opportunities.',
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: 'Who is Orynez Learn designed for?',
      answer:
        'Orynez Learn is built for students, aspiring software engineers, and professionals looking to transition into modern web development with practical, job-ready skills.',
    },
    {
      question: 'Do I need prior coding experience to join?',
      answer:
        'No! We offer beginner-friendly pathways starting from HTML/CSS and JavaScript basics, as well as advanced modules for experienced developers.',
    },
    {
      question: 'What makes Orynez Learn different from video tutorials?',
      answer:
        'Unlike static tutorials, Orynez Learn emphasizes active building. You build actual full-stack applications, get line-by-line code reviews from active engineers, and work in team environments.',
    },
    {
      question: 'How can I enroll in an upcoming workshop or course?',
      answer:
        'You can register interest on our website or contact us directly to get info on the next cohort start dates and curriculum options.',
    },
  ];

  const techStack = [
    { name: 'Next.js', src: '/nextjs.jpg' },
    { name: 'React', src: '/react.png' },
    { name: 'TypeScript', src: '/typeScript.png' },
    { name: 'Python', src: '/python.png' },
    { name: 'FastAPI', src: '/fastapi.png' },
    { name: 'Node.js', src: '/nodejs.png' },
    { name: 'PostgreSQL', src: '/postgre.png' },
  ];

  return (
    <>
      {/* Hero Header */}
      <section className="services-page-header">
        <HeroBackground />
        <div className="services-header-container container">
          <div className="services-header-content reveal-up">
            <span className="services-eyebrow-badge">
              PRACTICAL TECH EDUCATION
            </span>
            <h1 className="services-main-title">Orynez Learn</h1>
            <p className="services-main-desc">
              Learn technology by building real things. Master full-stack web
              development, software engineering, and modern developer tools
              through project-based learning.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Cohorts Notice */}
      <section className="upcoming-workshop-banner-section" style={{ marginTop: '-30px' }}>
        <div className="container">
          <div className="upcoming-workshop-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{
                background: 'rgba(124, 58, 237, 0.2)',
                border: '1px solid rgba(192, 132, 252, 0.4)',
                borderRadius: '16px',
                padding: '12px 18px',
                color: '#C084FC',
                fontWeight: '900',
                fontSize: '14px',
                textAlign: 'center',
                lineHeight: '1.2'
              }}>
                UPCOMING<br /><span style={{ fontSize: '11px', color: '#FFFFFF', opacity: 0.8 }}>COHORTS</span>
              </div>
              <div>
                <span style={{ fontSize: '12px', fontWeight: '800', color: '#C084FC', letterSpacing: '0.12em' }}>
                  ORYNEZ LEARN • COHORTS & WORKSHOPS
                </span>
                <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#FFFFFF', margin: '4px 0 2px' }}>
                  New Engineering Cohorts & Hands-on Sessions
                </h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0 }}>
                  Get notified when new live workshop schedules and cohort admissions open.
                </p>
              </div>
            </div>
            <div>
              <Link href="/contact?type=Consulting&subject=Workshop+Schedule+Inquiry" className="btn-primary" style={{ padding: '12px 24px', fontSize: '14px' }}>
                Enquire for Next Batch →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="services-overview-section">
        <div className="container hero-services-grid">
          <div className="hero-right">
            <span className="hero-category">EDUCATION WITH PURPOSE</span>
            <h2 className="hero-title">
              Bridge the gap between{' '}
              <span className="highlight-purple">theory and building.</span>
            </h2>
            <p className="hero-description">
              The best way to learn software development is by writing code and
              shipping real products. Orynez Learn delivers practical, hands-on
              tech education designed around modern industry standards, giving
              learners confidence to build production-grade web applications.
            </p>
            <div className="hero-action-row">
              <Link href="/contact?type=Consulting&subject=Syllabus+Request" className="btn-primary">
                Ask for Syllabus
              </Link>
            </div>
          </div>
          <div className="hero-services-right">
            <div className="hero-img-box">
              <img
                src="/learn.png"
                alt="Orynez Learn Education Showcase"
                className="services-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="services-4grid-section section">
        <div className="container">
          <div className="services-section-header reveal-up">
            <span className="services-eyebrow">LEARNING PATHWAYS</span>
            <h2 className="services-section-title">Practical Tech Programs</h2>
            <p className="services-section-desc">
              Comprehensive learning tracks designed to take you from
              foundational syntax to building scalable full-stack applications.
            </p>
          </div>

          <div className="services-4grid reveal-up stagger-1">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="core-service-card">
                <div>
                  <div className="service-card-icon">{cap.icon}</div>
                  <span className="service-card-num">{cap.badge}</span>
                  <h3 className="service-card-title">{cap.title}</h3>
                  <p className="service-card-desc">{cap.description}</p>
                  <ul className="service-capabilities-list">
                    {cap.features.map((feat, fIdx) => (
                      <li key={fIdx} className="service-capability-item">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#7C3AED"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/contact?type=Consulting&subject=Enrollment+Inquiry" className="service-card-link">
                  <span>Enquire about Enrolment</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="how-we-work-section">
        <div className="container">
          <div className="services-section-header reveal-up">
            <span className="services-eyebrow">LEARNING JOURNEY</span>
            <h2 className="services-section-title">
              The 5-Step Learning Roadmap
            </h2>
            <p className="services-section-desc">
              A structured, progressive path designed to build confidence and
              real-world coding capability.
            </p>
          </div>

          <div className="connected-process-wrapper reveal-up stagger-1">
            <div className="process-track-line">
              <div className="process-track-glow"></div>
            </div>

            <div className="process-5grid">
              {processSteps.map((step) => (
                <div key={step.number} className="process-step-card">
                  <div className="step-node-header">
                    <div className="process-step-num">
                      <span>{step.number}</span>
                      <div className="node-pulse-ring"></div>
                    </div>
                  </div>
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-text">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Learned */}
      <section className="technology-section">
        <div className="container">
          <div className="services-section-header reveal-up">
            <span className="services-eyebrow">SKILLS & TOOLS</span>
            <h2 className="services-section-title">
              Technologies You Will Master
            </h2>
            <p className="services-section-desc">
              Gain practical proficiency in industry-demanded tools used by
              engineering teams worldwide.
            </p>
          </div>

          <div
            className="tech-logos-grid reveal-up stagger-1"
            style={{
              maxWidth: '850px',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '18px',
            }}>
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="tech-logo-card"
                style={{ padding: '16px 24px', borderRadius: '16px' }}>
                <img
                  src={tech.src}
                  alt={`${tech.name} logo`}
                  style={{
                    width: '36px',
                    height: '36px',
                    objectFit: 'contain',
                  }}
                />
                <span
                  className="tech-logo-name"
                  style={{ fontSize: '15px', fontWeight: '700' }}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq-section-clean">
        <div className="container">
          <div className="services-section-header reveal-up">
            <span className="services-eyebrow">FAQS</span>
            <h2 className="services-section-title">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-accordion-container reveal-up stagger-1">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`faq-card ${openFaqIndex === idx ? 'open' : ''}`}>
                <button
                  className="faq-question-button"
                  onClick={() =>
                    setOpenFaqIndex(openFaqIndex === idx ? null : idx)
                  }>
                  <span>{faq.question}</span>
                  <span className="faq-toggle-plus">
                    {openFaqIndex === idx ? '−' : '+'}
                  </span>
                </button>
                {openFaqIndex === idx && (
                  <div className="faq-answer-body">
                    <p>{faq.answer}</p>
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

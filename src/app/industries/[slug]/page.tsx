import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../../pages.css';

// Mock database for industries
const industriesDb: Record<string, any> = {
  "healthcare": {
    name: "Healthcare",
    problem: "The healthcare industry faces immense pressure to modernize while maintaining strict data privacy and HIPAA compliance.",
    approach: "We build secure, compliant applications that prioritize patient data protection while delivering modern, intuitive experiences.",
    cases: [
      { title: "EHR Integration Platform", desc: "Built a middleware solution connecting legacy EHR systems with modern patient portals, reducing data entry errors by 40%." },
      { title: "Telehealth Application", desc: "Developed a HIPAA-compliant video consultation app handling over 10,000 daily sessions with 99.99% uptime." }
    ],
    tech: ["HL7/FHIR", "AWS Cloud", "WebRTC", "React Native"]
  },
  "finance": {
    name: "Finance",
    problem: "Financial institutions need high-performance, secure software to compete with fintech disruptors without compromising on security.",
    approach: "We architect resilient, scalable systems capable of processing high-volume transactions with enterprise-grade security.",
    cases: [
      { title: "Trading Dashboard", desc: "Real-time data visualization platform processing millions of market events per second with sub-millisecond latency." },
      { title: "Automated KYC System", desc: "AI-powered identity verification flow that reduced onboarding time from days to minutes." }
    ],
    tech: ["Kafka", "PostgreSQL", "Go", "Next.js"]
  }
};

export function generateStaticParams() {
  return Object.keys(industriesDb).map((slug) => ({
    slug: slug,
  }));
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  const industry = industriesDb[resolvedParams.slug] || {
    name: resolvedParams.slug.charAt(0).toUpperCase() + resolvedParams.slug.slice(1).replace("-", " "),
    problem: `The ${resolvedParams.slug} sector requires specialized software solutions to navigate its unique operational challenges.`,
    approach: "We take a deep dive into your specific workflows, leveraging our cross-industry expertise to build solutions that give you a competitive edge.",
    cases: [
      { title: "Core Operational Platform", desc: "A comprehensive solution that modernized legacy processes and increased overall efficiency." },
      { title: "Customer Engagement App", desc: "A modern application that improved customer satisfaction scores by delivering a seamless digital experience." }
    ],
    tech: ["React", "Node.js", "AWS", "Docker"]
  };

  return (
    <>
      <section className="page-hero page-hero-dark">
        <div className="container">
          <Link href="/industries" className="caption" style={{ color: "rgba(255,255,255,0.4)", marginBottom: "32px", display: 'block' }}>
            &larr; Back to Industries
          </Link>
          <span className="eyebrow" style={{ color: '#FECACA' }}>Specialized Solutions</span>
          <h1 className="fade-up" style={{ color: '#FFFFFF' }}>{industry.name}</h1>
          <p className="page-hero-subtext fade-up" style={{ color: "rgba(255,255,255,0.7)", transitionDelay: "100ms" }}>
            {industry.problem}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div className="fade-up">
              <span className="eyebrow">Strategy</span>
              <h2>Our Approach</h2>
              <p style={{ marginTop: '20px' }}>
                {industry.approach}
              </p>
              
              <h4 style={{ margin: "40px 0 20px" }}>Technologies</h4>
              <div className="tags">
                {industry.tech.map((tech: string) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
            </div>
            
            <div className="fade-up" style={{ transitionDelay: "100ms" }}>
              <span className="eyebrow">Proven Impact</span>
              <h2>Case Highlights</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: '20px' }}>
                {industry.cases.map((caseStudy: any, idx: number) => (
                  <div key={idx} className="card">
                    <h4 style={{ color: "#DC2626", marginBottom: "12px" }}>{caseStudy.title}</h4>
                    <p className="caption" style={{ textTransform: 'none', letterSpacing: 'normal' }}>{caseStudy.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-offwhite" style={{ textAlign: "center" }}>
        <div className="container fade-up">
          <span className="eyebrow">Innovation</span>
          <h2>Ready to transform {industry.name}?</h2>
          <p style={{ margin: "24px 0 40px", color: "#6B7280" }}>Let's discuss how custom software can transform your operations.</p>
          <Link href="/contact?type=Custom Software" className="btn btn-primary">
            Start Your Journey &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../../pages.css';
import '../Products.css';

// Mock database for products
const productsDb: Record<string, any> = {
  "orynflow": {
    name: "OrynFlow",
    tagline: "Project automation for modern teams.",
    features: [
      { title: "Workflow Builder", desc: "Drag-and-drop interface to create custom automated workflows without coding." },
      { title: "Real-time Dashboards", desc: "Live views of project progress, bottlenecks, and team capacity." },
      { title: "Smart Assignments", desc: "AI-driven task allocation based on team member skills and availability." }
    ]
  },
  "orynbase": {
    name: "OrynBase",
    tagline: "Your unified data layer.",
    features: [
      { title: "Universal Connectors", desc: "Pre-built integrations for over 200 popular SaaS applications." },
      { title: "Visual BI Builder", desc: "Create interactive reports and dashboards in minutes, not days." },
      { title: "Data Governance", desc: "Enterprise-grade access controls, auditing, and compliance tools." }
    ]
  },
  "oryndesk": {
    name: "OrynDesk",
    tagline: "Support software built for scale.",
    features: [
      { title: "Omnichannel Inbox", desc: "Unify email, chat, social media, and phone support in one view." },
      { title: "AI Draft Assist", desc: "Automatically draft responses based on past successful resolutions." },
      { title: "Self-service Portals", desc: "Deploy intelligent knowledge bases that deflect up to 40% of tickets." }
    ]
  }
};

export function generateStaticParams() {
  return Object.keys(productsDb).map((slug) => ({
    slug: slug,
  }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = productsDb[resolvedParams.slug];

  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="product-hero">
        <div className="container">
          <Link href="/products" className="caption" style={{ color: "rgba(255,255,255,0.5)", marginBottom: "32px", display: 'block' }}>
            &larr; Back to Products
          </Link>
          <span className="eyebrow" style={{ color: '#FECACA', textAlign: 'center' }}>Software Solution</span>
          <h1 className="fade-up" style={{ color: '#FFFFFF' }}>{product.name}</h1>
          <p className="page-hero-subtext fade-up" style={{ color: "rgba(255,255,255,0.7)", margin: "0 auto", transitionDelay: "100ms" }}>
            {product.tagline}
          </p>
          
          <div className="product-hero-mockup fade-up" style={{ transitionDelay: "200ms" }}>
            <span style={{ fontSize: '48px', opacity: 0.05, fontWeight: 800 }}>{product.name}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <span className="eyebrow fade-up">Capabilities</span>
            <h2 className="fade-up">Core Features</h2>
          </div>
          
          <div className="grid-3">
            {product.features.map((feature: any, idx: number) => (
              <div key={idx} className="card fade-up" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="card-icon">✨</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-offwhite">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <span className="eyebrow fade-up">Pricing</span>
            <h2 className="fade-up">Simple, transparent plans</h2>
          </div>
          
          <div className="pricing-grid">
            <div className="pricing-card fade-up">
              <span className="eyebrow">Starter</span>
              <div className="price">$49<span>/mo</span></div>
              <ul className="product-features" style={{ margin: "32px 0", textAlign: "left" }}>
                <li><span className="feature-dot"></span> Up to 5 users</li>
                <li><span className="feature-dot"></span> Basic analytics</li>
                <li><span className="feature-dot"></span> Community support</li>
              </ul>
              <button className="btn btn-secondary" style={{ width: "100%" }}>Start Free Trial</button>
            </div>
            
            <div className="pricing-card popular fade-up" style={{ transitionDelay: '100ms' }}>
              <div className="popular-badge">Most Popular</div>
              <span className="eyebrow">Professional</span>
              <div className="price">$99<span>/mo</span></div>
              <ul className="product-features" style={{ margin: "32px 0", textAlign: "left" }}>
                <li><span className="feature-dot"></span> Up to 20 users</li>
                <li><span className="feature-dot"></span> Advanced integrations</li>
                <li><span className="feature-dot"></span> Priority support</li>
              </ul>
              <button className="btn btn-primary" style={{ width: "100%" }}>Start Free Trial</button>
            </div>
            
            <div className="pricing-card fade-up" style={{ transitionDelay: '200ms' }}>
              <span className="eyebrow">Enterprise</span>
              <div className="price">Custom</div>
              <ul className="product-features" style={{ margin: "32px 0", textAlign: "left" }}>
                <li><span className="feature-dot"></span> Unlimited users</li>
                <li><span className="feature-dot"></span> Custom engineering</li>
                <li><span className="feature-dot"></span> 24/7 dedicated help</li>
              </ul>
              <button className="btn btn-secondary" style={{ width: "100%" }}>Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <span className="eyebrow fade-up">Scale Up</span>
          <h2 className="fade-up">Ready to transform your workflow?</h2>
          <p className="fade-up" style={{ margin: "24px 0 40px", color: "#6B7280" }}>Join thousands of teams already using {product.name}.</p>
          <button className="btn btn-primary">Request a custom demo &rarr;</button>
        </div>
      </section>
    </>
  );
}

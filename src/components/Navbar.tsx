"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Industries', path: '/industries' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container container">
          <Link href="/" className="logo-link">
            <div className="logo">
              <img
                src="/logo-header.png"
                alt="Orynez logo"
                className="logomark"
                style={{
                  width: '52px',
                  height: '50px',
                  filter: 'sepia(1) saturate(5) hue-rotate(-50deg) brightness(0.8) contrast(1.2)' /* Orynez Red #DC2626 */
                }}
              />
              <span className="wordmark" style={{ marginLeft: '-15px' }}>Orynez</span>
            </div>
          </Link>

          <nav className="nav-links-desktop">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`nav-link ${pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href="/contact" className="btn btn-primary nav-cta-desktop">
              Get Started
            </Link>

            <button
              className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`sidebar-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

      <div className={`nav-sidebar ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="sidebar-content">
          <div className="sidebar-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`sidebar-link ${pathname === link.path ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn btn-primary sidebar-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
